// ==========================================
// UTILS IMPORTS
// ===========================================
import { logger } from "../../core/logger/logger.service";

export interface ErrorContext {
  requestId?: string;
  userId?: string;
  path?: string;
  method?: string;
  code?: string;
  operation?: string;
  metadata?: Record<string, any>;
}

export class CentralizedErrorHandler {
  /**
   * Handle and log errors with context
   */
  static handleError(error: Error, context?: ErrorContext): void {
    const errorData = {
      message: error.message,
      stack: error.stack,
      name: error.name,
      ...context,
      timestamp: new Date().toISOString(),
    };

    logger.error("Application error occurred:", errorData);
  }

  /**
   * Handle database connection errors
   */
  static handleDatabaseError(
    error: Error,
    operation: string,
    context?: Partial<ErrorContext>,
  ): void {
    this.handleError(error, {
      ...context,
      operation,
      code: `DATABASE_${operation.toUpperCase()}_ERROR`,
      metadata: {
        type: "database",
        operation,
      },
    });
  }

  /**
   * Handle process termination errors
   */
  static handleProcessError(error: Error, signal: string, context?: Partial<ErrorContext>): void {
    this.handleError(error, {
      ...context,
      operation: "process_termination",
      code: `PROCESS_${signal}_ERROR`,
      metadata: {
        type: "process",
        signal,
      },
    });
  }

  /**
   * Handle API/Route errors (for Express middleware)
   */
  static handleApiError(error: Error, context?: ErrorContext): void {
    this.handleError(error, {
      ...context,
      code: context?.code || "API_ERROR",
      metadata: {
        type: "api",
        ...context?.metadata,
      },
    });
  }

  /**
   * Log info messages with consistent format
   */
  static logInfo(message: string, context?: Partial<ErrorContext>): void {
    logger.info(message, {
      ...context,
      timestamp: new Date().toISOString(),
    });
  }

  /**
   * Log warning messages with consistent format
   */
  static logWarning(message: string, context?: Partial<ErrorContext>): void {
    logger.warn(message, {
      ...context,
      timestamp: new Date().toISOString(),
    });
  }

  /**
   * Create a custom error with additional context
   */
  static createError(message: string, code: string, statusCode = 500): CustomError {
    const error = new CustomError(message, code, statusCode);
    return error;
  }
}

/**
 * Custom Error class with additional properties
 */
export class CustomError extends Error {
  public readonly code: string;
  public readonly statusCode: number;
  public readonly timestamp: string;

  constructor(message: string, code: string, statusCode = 500) {
    super(message);
    this.name = "CustomError";
    this.code = code;
    this.statusCode = statusCode;
    this.timestamp = new Date().toISOString();

    // Maintain proper stack trace
    Error.captureStackTrace(this, this.constructor);
  }
}
