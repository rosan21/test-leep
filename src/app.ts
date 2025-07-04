import express, { Application } from "express";

import cors from "cors";
import helmet from "helmet";
import compression from "compression";

// =================================================
// ROUTES IMPORTS
// =================================================
import router from "./routes";

// =================================================
// SWAGGER IMPORTS
// =================================================
import swaggerJsdoc from "swagger-jsdoc";
import swaggerUi from "swagger-ui-express";
import { swaggerOptions } from "./core/swagger/config";

// =================================================
// MIDDLEWARE IMPORTS
// =================================================
import { errorHandler } from "./core/middleware/error.middleware";
import { notFoundHandler } from "./core/middleware/not-found.middleware";
import { requestLogger } from "./core/middleware/request-logger.middleware";

// =================================================
// CONFIG IMPORTS
// =================================================
import { appConfig } from "./config";

/**
 * Creates and configures the Express application.
 *
 * @returns {Application} The configured Express application instance.
 */
export const createApp = (): Application => {
  const app: Application = express();

  // Security middleware
  app.use(helmet());
  app.use(cors());
  app.use(express.json());
  app.use(compression());

  // View engine setup
  app.set("views", "./templates");
  app.set("view engine", "ejs");

  // Request logging middleware
  app.use(requestLogger);

  // Swagger documentation
  if (appConfig.node_env != "production") {
    const specs = swaggerJsdoc(swaggerOptions);
    app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(specs));
  }

  // API routes
  app.use("/api", router);

  // Error handling
  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
};
