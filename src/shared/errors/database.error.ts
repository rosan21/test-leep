// ==========================================
// UTILS IMPORTS
// ===========================================
import { logger } from "@/core/logger/logger.service";

// ==========================================
// SERVICES IMPORTS
// ===========================================
import { CustomError } from "@/shared/services/error-handle.service";

export interface DatabaseErrorContext {
  operation?: string;
  query?: string;
  params?: any[];
  connectionId?: number;
  requestId?: string;
  userId?: string;
  metadata?: Record<string, any>;
}

export class DatabaseErrorHandler {
  /**
   * Handle database connection errors
   */
  static handleConnectionError(error: Error, context?: DatabaseErrorContext): void {
    logger.error("Database connection error occurred:", {
      message: error.message,
      stack: error.stack,
      name: error.name,
      code: "DATABASE_CONNECTION_ERROR",
      operation: context?.operation || "connection",
      connectionId: context?.connectionId,
      requestId: context?.requestId,
      userId: context?.userId,
      metadata: {
        type: "database",
        category: "connection",
        ...context?.metadata,
      },
      timestamp: new Date().toISOString(),
    });
  }

  /**
   * Handle database query errors
   */
  static handleQueryError(error: Error, context?: DatabaseErrorContext): void {
    logger.error("Database query error occurred:", {
      message: error.message,
      stack: error.stack,
      name: error.name,
      code: "DATABASE_QUERY_ERROR",
      operation: context?.operation || "query",
      query: context?.query,
      // Don't log sensitive parameters in production
      params: process.env.NODE_ENV !== "production" ? context?.params : "[HIDDEN]",
      connectionId: context?.connectionId,
      requestId: context?.requestId,
      userId: context?.userId,
      metadata: {
        type: "database",
        category: "query",
        ...context?.metadata,
      },
      timestamp: new Date().toISOString(),
    });
  }

  /**
   * Handle database pool errors
   */
  static handlePoolError(error: Error, context?: DatabaseErrorContext): void {
    logger.error("Database pool error occurred:", {
      message: error.message,
      stack: error.stack,
      name: error.name,
      code: "DATABASE_POOL_ERROR",
      operation: context?.operation || "pool",
      connectionId: context?.connectionId,
      metadata: {
        type: "database",
        category: "pool",
        errorCode: (error as any).code, // MySQL specific error codes
        ...context?.metadata,
      },
      timestamp: new Date().toISOString(),
    });
  }

  /**
   * Handle connection establishment
   */
  static logConnectionEstablished(
    connectionId: number,
    context?: Partial<DatabaseErrorContext>,
  ): void {
    logger.info("Database connection established:", {
      code: "DATABASE_CONNECTION_ESTABLISHED",
      connectionId,
      operation: context?.operation || "connection",
      metadata: {
        type: "database",
        category: "connection",
        ...context?.metadata,
      },
      timestamp: new Date().toISOString(),
    });
  }

  /**
   * Handle connection closure
   */
  static logConnectionClosed(context?: DatabaseErrorContext): void {
    logger.info("Database connection closed:", {
      code: "DATABASE_CONNECTION_CLOSED",
      operation: context?.operation || "close",
      connectionId: context?.connectionId,
      metadata: {
        type: "database",
        category: "connection",
        ...context?.metadata,
      },
      timestamp: new Date().toISOString(),
    });
  }

  /**
   * Handle successful queries (optional, for debugging)
   */
  // static logQuerySuccess(context?: DatabaseErrorContext): void {
  //   if (process.env.NODE_ENV === "development") {
  //     logger.info("Database query executed successfully:", {
  //       code: "DATABASE_QUERY_SUCCESS",
  //       operation: context?.operation || "query",
  //       query: context?.query,
  //       connectionId: context?.connectionId,
  //       requestId: context?.requestId,
  //       userId: context?.userId,
  //       metadata: {
  //         type: 'database',
  //         category: 'query',
  //         ...context?.metadata,
  //       },
  //       timestamp: new Date().toISOString(),
  //     });
  //   }
  // }

  /**
   * Handle connection reconnection attempts
   */
  static logReconnectionAttempt(error: Error, context?: DatabaseErrorContext): void {
    logger.warn("Database reconnection attempt:", {
      message: error.message,
      code: "DATABASE_RECONNECTION_ATTEMPT",
      operation: context?.operation || "reconnect",
      connectionId: context?.connectionId,
      metadata: {
        type: "database",
        category: "reconnection",
        originalError: error.name,
        ...context?.metadata,
      },
      timestamp: new Date().toISOString(),
    });
  }

  /**
   * Handle graceful shutdown
   */
  static logGracefulShutdown(context?: DatabaseErrorContext): void {
    logger.info("Database pool shutting down gracefully:", {
      code: "DATABASE_GRACEFUL_SHUTDOWN",
      operation: context?.operation || "shutdown",
      metadata: {
        type: "database",
        category: "shutdown",
        ...context?.metadata,
      },
      timestamp: new Date().toISOString(),
    });
  }

  // ============================================
  // CUSTOM ERROR CREATORS
  // ============================================

  /**
   * Create a database connection error
   */
  static createConnectionError(message: string, originalError?: Error): CustomError {
    const error = new CustomError(
      message || "Database connection failed",
      "DATABASE_CONNECTION_ERROR",
      500,
    );

    if (originalError) {
      error.stack = originalError.stack;
    }

    return error;
  }

  /**
   * Create a database query error
   */
  static createQueryError(message: string, originalError?: Error): CustomError {
    const error = new CustomError(message || "Database query failed", "DATABASE_QUERY_ERROR", 500);

    if (originalError) {
      error.stack = originalError.stack;
    }

    return error;
  }

  /**
   * Create a database pool error
   */
  static createPoolError(message: string, originalError?: Error): CustomError {
    const error = new CustomError(message || "Database pool error", "DATABASE_POOL_ERROR", 500);

    if (originalError) {
      error.stack = originalError.stack;
    }

    return error;
  }

  /**
   * Create a database timeout error
   */
  static createTimeoutError(operation: string): CustomError {
    return new CustomError(
      `Database operation '${operation}' timed out`,
      "DATABASE_TIMEOUT_ERROR",
      408,
    );
  }

  /**
   * Create a database validation error
   */
  static createValidationError(message: string): CustomError {
    return new CustomError(message, "DATABASE_VALIDATION_ERROR", 400);
  }

  /**
   * Create a record not found error
   */
  static createNotFoundError(resource: string, identifier?: string): CustomError {
    const message = identifier
      ? `${resource} with identifier '${identifier}' not found`
      : `${resource} not found`;

    return new CustomError(message, "DATABASE_RECORD_NOT_FOUND", 404);
  }

  /**
   * Create a duplicate entry error
   */
  static createDuplicateError(field: string, value: string): CustomError {
    return new CustomError(
      `Duplicate entry: ${field} '${value}' already exists`,
      "DATABASE_DUPLICATE_ENTRY",
      409,
    );
  }
}
