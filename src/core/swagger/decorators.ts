// ============================================================================
// TYPES IMPORTS
// ============================================================================
import { ISwaggerDecoratorConfig } from "./types";

// ============================================================================
// GENERATOR IMPORTS
// ============================================================================
import { SwaggerGenerator } from "./generator";

/**
 * Main Swagger decorator for controller functions
 * @param {ISwaggerDecoratorConfig} config - Configuration for the Swagger endpoint
 * @returns {Function} - Decorator function
 */
export function Swagger(config: ISwaggerDecoratorConfig) {
  return function (target: any, propertyKey: string, descriptor: PropertyDescriptor) {
    // Register the route with swagger generator
    SwaggerGenerator.registerRoute({
      ...config,
      operationId: config.operationId || `${target.constructor.name}_${propertyKey}`,
    });

    // Return the original descriptor
    return descriptor;
  };
}
