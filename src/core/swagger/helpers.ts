// ============================================================================
// TYPES IMPORTS
// ============================================================================
import { ISwaggerParameter, ISwaggerResponse } from "./types";

/**
 * SwaggerHelpers class for creating common Swagger definitions
 * such as query parameters, path parameters, responses, and schemas.
 */
export class SwaggerHelpers {
  /**
   * Create a query parameter
   * @param name - Name of the query parameter
   * @param type - Type of the parameter (e.g., string, integer)
   * @param required - Whether the parameter is required
   * @param description - Description of the parameter
   * @param options - Additional options like format, example, or enum values
   * @return Swagger parameter object
   */
  static queryParam(
    name: string,
    type: ISwaggerParameter["type"],
    required: boolean = false,
    description: string = "",
    options?: {
      format?: ISwaggerParameter["format"];
      example?: any;
      enum?: string[];
    },
  ): ISwaggerParameter {
    return {
      name,
      type,
      required,
      description,
      in: "query",
      ...options,
    };
  }

  /**
   * Create a path parameter
   * @param name - Name of the path parameter
   * @param type - Type of the parameter (e.g., string, integer)
   * @param description - Description of the parameter
   * @param options - Additional options like format or example
   * @returns Swagger parameter object
   */
  static pathParam(
    name: string,
    type: ISwaggerParameter["type"],
    description: string = "",
    options?: {
      format?: ISwaggerParameter["format"];
      example?: any;
      enum?: string[];
    },
  ): ISwaggerParameter {
    return {
      name,
      type,
      required: true, // Path params are always required
      description,
      in: "path",
      ...options,
    };
  }

  /**
   * Create a response
   * @param statusCode - HTTP status code for the response
   * @param description - Description of the response
   * @param options - Additional options like schema or example
   * @returns Swagger response object
   */
  static response(
    statusCode: number,
    description: string,
    options?: {
      schema?: any;
      example?: any;
    },
  ): ISwaggerResponse {
    return {
      statusCode,
      description,
      ...options,
    };
  }

  /**
   * Create an array schema
   * @param itemSchema - Schema for the items in the array
   * @return Array schema definition
   */
  static arraySchema(itemSchema: any) {
    return {
      type: "array",
      items: itemSchema,
    };
  }

  /**
   * Create an object schema
   * @param properties - Object properties with their schemas
   * @param required - List of required properties
   * @return Object schema definition
   */
  static objectSchema(properties: Record<string, any>, required?: string[]) {
    return {
      type: "object",
      properties,
      ...(required && { required }),
    };
  }
}
