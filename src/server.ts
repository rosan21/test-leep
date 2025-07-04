import cluster from "cluster";

// ==========================================
// Application configuration imports
// ===========================================
import { appConfig } from "./config";
import { createApp } from "./app";

// ==========================================
// UTILS IMPORTS
// ===========================================
import { logger } from "./core/logger/logger.service";
import { closePool, connectDB } from "./core/database/connection";

/**
 * Main entry point for the application.
 * This script initializes the application, sets up clustering if enabled,
 */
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
      await connectDB();
      const app = createApp();

      const server = app.listen(appConfig.server.port, () => {
        logger.info(
          `Worker ${process.pid} started in ${appConfig.node_env} mode on port ${appConfig.server.port}`,
        );
      });

      // Graceful shutdown
      const shutdown = async () => {
        logger.info(`Worker ${process.pid} shutting down gracefully...`);
        server.close(async () => {
          await closePool();
          logger.info(`Worker ${process.pid} terminated`);
          process.exit(0);
        });

        // Force shutdown after timeout
        setTimeout(() => {
          logger.error(`Worker ${process.pid} shutdown timeout - forcing exit`);
          process.exit(1);
        }, 10000);
      };

      process.on("SIGTERM", shutdown);
      process.on("SIGINT", shutdown);

      // Error handling
      process.on("unhandledRejection", (err: Error) => {
        logger.error(`Unhandled Rejection in worker ${process.pid}:`, err.stack || err.message);
      });

      process.on("uncaughtException", (err: Error) => {
        logger.error(`Uncaught Exception in worker ${process.pid}:`, err.stack || err.message);
        server.close(() => process.exit(1));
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
