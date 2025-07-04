// =========================================================
// CONFIG IMPORTS
// =========================================================
import { appConfig } from "../../config";

// =========================================================
// SWAGGER IMPORTS
// =========================================================
import { SwaggerGenerator } from "./generator";

/**
 * Enhanced swagger options with auto-generated documentation
 * This configuration includes the OpenAPI version, API title, version, description,
 * and server URL. It also merges auto-generated documentation from SwaggerGenerator.
 */
export const swaggerOptions = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "OMN Data Report and Data Analysis API",
      version: "1.0.0",
      description: "API docs for OMN Data Report and Data Analysis",
    },
    servers: [
      {
        url: `http://localhost:${appConfig.server.port}`,
      },
    ],
    // Merge auto-generated docs
    ...SwaggerGenerator.generateDocs(),
  },
  apis: [],
};
