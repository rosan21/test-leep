// =========================================================
// SWAGGER TYPES
// =========================================================

/**
 * Swagger Parameter and Response Types
 */
export interface ISwaggerParameter {
  name: string;
  type: "string" | "integer" | "number" | "boolean" | "array" | "object";
  format?: "date" | "date-time" | "email" | "uuid" | "float" | "int32" | "int64";
  required: boolean;
  description: string;
  example?: any;
  enum?: string[];
  in?: "query" | "path" | "header" | "body";
  schema?: any; // For complex objects
}

export interface ISwaggerResponse {
  statusCode: number;
  description: string;
  schema?: any;
  example?: any;
}

/**
 * Security requirement object
 */
export interface ISwaggerSecurity {
  [securitySchemeName: string]: string[];
}

export interface ISwaggerEndpointConfig {
  path: string;
  method: "get" | "post" | "put" | "delete" | "patch";
  summary: string;
  description: string;
  tags?: string[];
  parameters?: ISwaggerParameter[];
  responses?: ISwaggerResponse[];
  operationId?: string;
  security?: ISwaggerSecurity[]; // Security requirements for this endpoint
  requiresAuth?: boolean; // Simple flag to indicate if authentication is required
}

export interface ISwaggerDecoratorConfig {
  path: string;
  method: "get" | "post" | "put" | "delete" | "patch";
  summary: string;
  description: string;
  tags?: string[];
  parameters?: ISwaggerParameter[];
  responses?: ISwaggerResponse[];
  operationId?: string;
  security?: ISwaggerSecurity[]; // Security requirements for this endpoint
  requiresAuth?: boolean; // Simple flag to indicate if authentication is required
}
