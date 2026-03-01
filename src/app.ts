import express, { Application } from "express";

import cors from "cors";
import helmet from "helmet";
import compression from "compression";
import cookieParser from "cookie-parser";

// =================================================
// ROUTES IMPORTS
// =================================================
import router from "@/routes";

// =================================================
// SWAGGER IMPORTS
// =================================================
import swaggerJsdoc from "swagger-jsdoc";
import swaggerUi from "swagger-ui-express";
import { swaggerOptions } from "@/core/swagger/config";

// =================================================
// MIDDLEWARE IMPORTS
// =================================================
import { errorHandler, notFoundHandler, requestLogger, requestTimeout } from "@/core/middleware";

// =================================================
// CACHE IMPORTS
// =================================================
import { redisConnection, redisDisconnection } from "@/core/cache/redis.connection";

// ==========================================
// UTILS IMPORTS
// ===========================================
import { logger } from "@/core/logger/logger.service";

/**
 * Creates and configures the Express application.
 *
 * @returns {Application} The configured Express application instance.
 */
export const createApp = async (): Promise<Application> => {
  const app: Application = express();

  // Initialize Redis connection
  try {
    await redisConnection();
    logger.info("Redis connection established successfully");
  } catch (error) {
    logger.error("Failed to connect to Redis:", error);
    logger.warn("Application will continue without caching functionality");
  }

  // Parse CORS origins from environment variable (comma-separated)
  const corsOrigins = process.env.CORS_ORIGIN
    ? process.env.CORS_ORIGIN.split(",").map((origin) => origin.trim())
    : ["http://localhost:3000"];

  // Security middleware
  app.use(helmet());
  app.use(
    cors({
      credentials: true,
      origin: corsOrigins,
    }),
  );
  app.use(express.json());
  app.use(cookieParser());
  app.use(compression());

  // View engine setup
  app.set("views", "./templates");
  app.set("view engine", "ejs");

  // Request logging middleware
  app.use(requestLogger);

  // Request timeout middleware
  // app.use(requestTimeout);

  // Swagger documentation
  const specs = swaggerJsdoc(swaggerOptions);
  app.use("/api/docs", swaggerUi.serve, swaggerUi.setup(specs));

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
