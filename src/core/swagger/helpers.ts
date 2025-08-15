// ============================================================================
// TYPES IMPORTS
// ============================================================================
import { ISwaggerParameter, ISwaggerResponse, ISwaggerSecurity } from "./types";

/**
 * SwaggerHelpers class for creating common Swagger definitions
 * such as query parameters, path parameters, responses, schemas, and security configurations.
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
   * Create standard authentication responses
   * @returns Array of common authentication-related responses
   */
  static authResponses(): ISwaggerResponse[] {
    return [
      this.response(401, "Unauthorized - Invalid or missing authentication token"),
      this.response(403, "Forbidden - Valid token but insufficient permissions"),
    ];
  }

  /**
   * Create a Bearer token security requirement
   * @returns Security object for Bearer token authentication
   */
  static bearerAuth(): ISwaggerSecurity {
    return { BearerAuth: [] };
  }

  /**
   * Create security array with Bearer token requirement
   * @returns Array containing Bearer token security requirement
   */
  static requiresBearerAuth(): ISwaggerSecurity[] {
    return [this.bearerAuth()];
  }

  /**
   * Create empty security array for public endpoints
   * @returns Empty security array to override global authentication
   */
  static publicEndpoint(): ISwaggerSecurity[] {
    return [];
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

  /**
   * Create common error response schema
   * @return Error response schema
   */
  static errorSchema() {
    return this.objectSchema(
      {
        error: {
          type: "string",
          description: "Error message",
        },
        message: {
          type: "string",
          description: "Detailed error description",
        },
        statusCode: {
          type: "integer",
          description: "HTTP status code",
        },
      },
      ["error", "statusCode"],
    );
  }

  /**
   * Create success response with data
   * @param dataSchema - Schema for the data property
   * @return Success response schema
   */
  static successWithDataSchema(dataSchema: any) {
    return this.objectSchema({
      success: {
        type: "boolean",
        description: "Indicates if the request was successful",
      },
      data: dataSchema,
      message: {
        type: "string",
        description: "Success message",
      },
    });
  }
}
