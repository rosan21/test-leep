// ============================================================================
// TYPES IMPORTS
// ============================================================================
import { ISwaggerEndpointConfig, ISwaggerParameter, ISwaggerResponse } from "./types";

/**
 * SwaggerGenerator Class
 * This class is responsible for generating Swagger documentation based on registered routes.
 */
export class SwaggerGenerator {
  private static routes: ISwaggerEndpointConfig[] = [];

  /**
   * Register a route with swagger documentation
   * @param {ISwaggerEndpointConfig} config - The configuration object for the endpoint
   * @return {void}
   */
  static registerRoute(config: ISwaggerEndpointConfig): void {
    this.routes.push(config);
  }

  /**
   * Generate swagger documentation object
   * @return {object} - The complete Swagger documentation object
   */
  static generateDocs(): any {
    const paths: any = {};

    this.routes.forEach((route) => {
      if (!paths[route.path]) {
        paths[route.path] = {};
      }

      paths[route.path][route.method] = this.generateEndpointDoc(route);
    });

    return { paths };
  }

  /**
   * Generate endpoint documentation
   * @param {ISwaggerEndpointConfig} config - The endpoint configuration
   * @return {object} - The documentation object for the endpoint
   */
  private static generateEndpointDoc(config: ISwaggerEndpointConfig): any {
    const doc: any = {
      summary: config.summary,
      description: config.description,
      tags: config.tags || ["API"],
      operationId: config.operationId,
    };

    // Add security requirements
    if (config.security) {
      doc.security = config.security;
    } else if (config.requiresAuth === true) {
      // Use default BearerAuth if requiresAuth is true but no specific security is defined
      doc.security = [{ BearerAuth: [] }];
    } else if (config.requiresAuth === false) {
      // Override global security with empty array for public endpoints
      doc.security = [];
    }
    // If neither is specified, inherit from global security

    // Add parameters
    if (config.parameters && config.parameters.length > 0) {
      doc.parameters = config.parameters.map((param) => this.generateParameterDoc(param));
    }

    // Add responses
    if (config.responses && config.responses.length > 0) {
      doc.responses = {};
      config.responses.forEach((response) => {
        doc.responses[response.statusCode] = this.generateResponseDoc(response);
      });
    } else {
      // Enhanced default responses including auth-related responses
      doc.responses = {
        200: { description: "Success" },
        400: { description: "Bad Request" },
        401: { description: "Unauthorized - Invalid or missing authentication token" },
        403: { description: "Forbidden - Valid token but insufficient permissions" },
        500: { description: "Internal Server Error" },
      };
    }

    return doc;
  }

  /**
   * Generate parameter documentation
   * @param {ISwaggerParameter} param - The parameter object to document
   * @return {object} - The documentation object for the parameter
   */
  private static generateParameterDoc(param: ISwaggerParameter): any {
    const doc: any = {
      name: param.name,
      in: param.in || "query",
      required: param.required,
      description: param.description,
      schema: param.schema || {
        type: param.type,
      },
    };

    // Only add format if specified
    if (param.format && !param.schema) {
      doc.schema.format = param.format;
    }

    // Only add example if specified
    if (param.example !== undefined) {
      doc.schema.example = param.example;
    }

    // Only add enum if specified
    if (param.enum && param.enum.length > 0) {
      doc.schema.enum = param.enum;
    }

    return doc;
  }

  /**
   * Generate response documentation
   * @param {ISwaggerResponse} response - The response object to document
   * @return {object} - The documentation object for the response
   */
  private static generateResponseDoc(response: ISwaggerResponse): any {
    const doc: any = {
      description: response.description,
    };

    if (response.schema || response.example) {
      doc.content = {
        "application/json": {},
      };

      if (response.schema) {
        doc.content["application/json"].schema = response.schema;
      }

      if (response.example) {
        doc.content["application/json"].example = response.example;
      }
    }

    return doc;
  }

  /**
   * Clear all registered routes (useful for testing)
   * @return {void}
   */
  static clearRoutes(): void {
    this.routes = [];
  }
}
