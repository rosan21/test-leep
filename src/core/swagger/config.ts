// =========================================================
// CONFIG IMPORTS
// =========================================================
import { appConfig } from "../../config";

// =========================================================
// SWAGGER IMPORTS
// =========================================================
import { SwaggerGenerator } from "./generator";

/**
 * Enhanced swagger options with auto-generated documentation and Bearer token authentication
 * This configuration includes the OpenAPI version, API title, version, description,
 * server URL, and security schemes for Bearer token authentication.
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
    // Security schemes definition
    components: {
      securitySchemes: {
        BearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
          description: "Enter your bearer token in the format: Bearer <token>",
        },
      },
    },
    // Global security requirement (applies to all endpoints by default)
    security: [
      {
        BearerAuth: [],
      },
    ],
    // Merge auto-generated docs
    ...SwaggerGenerator.generateDocs(),
  },
  apis: [],
};
