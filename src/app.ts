import express, { Application } from "express";

import cors from "cors";
import helmet from "helmet";
import compression from "compression";
import cookieParser from "cookie-parser";

import router from "@/routes";

import swaggerJsdoc from "swagger-jsdoc";
import swaggerUi from "swagger-ui-express";
import { swaggerOptions } from "@/core/swagger/config";

import {
  errorHandler,
  notFoundHandler,
  requestLogger,
  requestTimeout,
  basicAuth,
} from "@/core/middleware";

import { redisConnection, redisDisconnection } from "@/core/cache/redis.connection";

import { logger } from "@/core/logger/logger.service";
import { appConfig } from "@/config";
import { loadSecretsFromAWS } from "@/core/secrets/aws-secrets-manager";

/**
 * Creates and configures the Express application.
 *
 * @returns {Application} The configured Express application instance.
 */
export const createApp = async (): Promise<Application> => {
  const app: Application = express();

  // Load environment variables from AWS Secrets Manager in production
  await loadSecretsFromAWS();

  if (appConfig.security.trustProxy) {
    app.set("trust proxy", 1);
  }

  // Initialize Redis connection
  try {
    await redisConnection();
    logger.info("Redis connection established successfully");
  } catch (error) {
    logger.error("Failed to connect to Redis:", error);
    logger.warn("Application will continue without caching functionality");
  }

  // Security middleware
  app.use(helmet());
  app.use(
    cors({
      credentials: true,
      origin: appConfig.security.corsOrigins,
    }),
  );
  app.use(express.json({ limit: appConfig.server.requestLimit }));
  app.use(cookieParser());
  app.use(compression());

  // View engine setup
  app.set("views", "./templates");
  app.set("view engine", "ejs");

  // Request logging middleware
  app.use(requestLogger);

  // Request timeout middleware
  app.use(requestTimeout);

  // Swagger documentation
  if (appConfig.security.enableSwagger) {
    const specs = swaggerJsdoc(swaggerOptions);
    // Apply basic auth in production if credentials are configured
    if (appConfig.isProduction && process.env.SWAGGER_USERNAME && process.env.SWAGGER_PASSWORD) {
      app.use("/api/docs", basicAuth, swaggerUi.serve, swaggerUi.setup(specs));
    } else {
      app.use("/api/docs", swaggerUi.serve, swaggerUi.setup(specs));
    }
  }

  // API routes
  app.use("/api", router);

  // Error handling
  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
};

/**
 * Gracefully closes the application
 */
export const closeApp = async (): Promise<void> => {
  try {
    await redisDisconnection();
    logger.info("Application closed gracefully");
  } catch (error) {
    logger.error("Error during application shutdown:", error);
  }
};
