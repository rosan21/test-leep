import cluster from "cluster";

import { loadSecretsFromAWS } from "@/core/secrets/aws-secrets-manager";

// Load secrets from AWS BEFORE any config is imported
(async () => {
  await loadSecretsFromAWS();
  start();
})();

import { appConfig, validateEnvOrExit } from "./config";
import { createApp, closeApp } from "./app";

import { logger } from "@/core/logger/logger.service";
import { closePool, connectDB } from "@/core/database/connection";
import { startReportWorker } from "@/core/queue/reportQueue";
import { closeRabbitMQ, connectRabbitMQ } from "@/core/queue/connection";

/**
 * Main entry point for the application.
 * This script initializes the application, sets up clustering if enabled,
 */
function start() {
  if (cluster.isPrimary && appConfig.node_env === "production") {
    logger.info(`Master ${process.pid} is running`);

    // Track worker restarts
    const workerRestarts = new Map<number, number>();
    const MAX_RESTARTS = 5;
    const RESTART_WINDOW_MS = 60000; // 1 minute

    // Fork workers
    for (let i = 0; i < appConfig.cluster.workerCount; i++) {
      cluster.fork();
    }

    cluster.on("exit", (worker, code, signal) => {
      const workerId = worker.id;
      const restartCount = workerRestarts.get(workerId) || 0;

      if (restartCount >= MAX_RESTARTS) {
        logger.error(`Worker ${worker.process.pid} exceeded maximum restarts`);
        return;
      }

      logger.warn(
        `Worker ${worker.process.pid} died (code: ${code}, signal: ${signal}). Restarting...`,
      );
      workerRestarts.set(workerId, restartCount + 1);

      // Reset restart count after window
      setTimeout(() => {
        workerRestarts.delete(workerId);
      }, RESTART_WINDOW_MS);

      cluster.fork();
    });
  } else {
    const startServer = async () => {
      try {
        // Validate environment variables before starting
        validateEnvOrExit();

        // Connect to database first
        await connectDB();
        await connectRabbitMQ();

        // Create app with Redis connection
        const app = await createApp();
        const reportWorker = await startReportWorker();

        const server = app.listen(appConfig.server.port, async () => {
          logger.info(
            `Worker ${process.pid} started in ${appConfig.node_env} mode on port ${appConfig.server.port}`,
          );
        });
        server.keepAliveTimeout = appConfig.server.keepAliveTimeout;
        server.headersTimeout = appConfig.server.headersTimeout;

        // Graceful shutdown
        let shuttingDown = false;
        const shutdown = async () => {
          if (shuttingDown) return;
          shuttingDown = true;

          logger.info(`Worker ${process.pid} shutting down gracefully...`);
          const forceShutdownTimeout = setTimeout(() => {
            logger.error(`Worker ${process.pid} shutdown timeout - forcing exit`);
            process.exit(1);
          }, 15000);

          server.close(async () => {
            try {
              await closePool();
              await reportWorker.close();
              await closeRabbitMQ();
              await closeApp(); // This closes Redis connection
              logger.info(`Worker ${process.pid} terminated`);
              clearTimeout(forceShutdownTimeout);
              process.exit(0);
            } catch (error) {
              logger.error("Error during shutdown:", error);
              clearTimeout(forceShutdownTimeout);
              process.exit(1);
            }
          });
        };

        process.on("SIGTERM", shutdown);
        process.on("SIGINT", shutdown);

        // Error handling
        process.on("unhandledRejection", (err: Error) => {
          logger.error(`Unhandled Rejection in worker ${process.pid}:`, err.stack || err.message);
        });

        process.on("uncaughtException", (err: Error) => {
          logger.error(`Uncaught Exception in worker ${process.pid}:`, err.stack || err.message);
          server.close(async () => {
            await closeApp();
            process.exit(1);
          });
        });
      } catch (err) {
        logger.error(
          `Worker ${process.pid} initialization failed:`,
          err instanceof Error ? err.stack : err,
        );
        process.exit(1);
      }
    };

    startServer();
  }
}
