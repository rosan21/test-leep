// ============================================================================
// DATABASE CONNECTION HANDLER
// ============================================================================
import { pool } from "./pool";

// ============================================================================
// ERROR HANDLER IMPORTS
// ============================================================================
import { DatabaseErrorHandler } from "../../shared/errors/database.error";
import { CentralizedErrorHandler } from "../../shared/services/error-handle.service";

/**
 * Establishes a connection to the database using the connection pool.
 * @returns {Promise<void>} Resolves when the connection is successfully established.
 */
export const connectDB = (): Promise<void> => {
  return new Promise((resolve, reject) => {
    pool.getConnection((err, connection) => {
      if (err) {
        DatabaseErrorHandler.handleConnectionError(err, {
          operation: "database_connection_test",
        });
        reject(err);
        return;
      }

      DatabaseErrorHandler.logConnectionEstablished(
        connection.threadId !== null ? connection.threadId : -1,
        {
          operation: "database_connection_test",
        },
      );

      connection.release();
      resolve();
    });
  });
};

/**
 * Closes the database connection pool gracefully.
 * @returns {Promise<void>} Resolves when the pool is successfully closed.
 */
export const closePool = (): Promise<void> => {
  return new Promise((resolve, reject) => {
    DatabaseErrorHandler.logGracefulShutdown({
      operation: "pool_shutdown",
    });

    const timeout = setTimeout(() => {
      DatabaseErrorHandler.logConnectionClosed({
        operation: "force_close_timeout",
      });
      resolve();
    }, 10000);

    pool.end((err) => {
      clearTimeout(timeout);
      if (err) {
        DatabaseErrorHandler.handlePoolError(err, {
          operation: "pool_end",
        });
        reject(err);
        return;
      }

      DatabaseErrorHandler.logConnectionClosed({
        operation: "graceful_shutdown",
      });
      resolve();
    });
  });
};

// Handle process termination
process.on("SIGINT", async () => {
  CentralizedErrorHandler.logInfo("Received SIGINT. Closing database pool...", {
    code: "PROCESS_SIGINT",
    metadata: { signal: "SIGINT" },
  });

  try {
    await closePool();
    process.exit(0);
  } catch (error) {
    CentralizedErrorHandler.handleProcessError(
      error instanceof Error ? error : new Error(String(error)),
      "SIGINT",
    );
    process.exit(1);
  }
});

process.on("SIGTERM", async () => {
  CentralizedErrorHandler.logInfo("Received SIGTERM. Closing database pool...", {
    code: "PROCESS_SIGTERM",
    metadata: { signal: "SIGTERM" },
  });

  try {
    await closePool();
    process.exit(0);
  } catch (error) {
    CentralizedErrorHandler.handleProcessError(
      error instanceof Error ? error : new Error(String(error)),
      "SIGTERM",
    );
    process.exit(1);
  }
});

// Global error handlers
process.on("uncaughtException", (error) => {
  CentralizedErrorHandler.handleError(error, {
    code: "UNCAUGHT_EXCEPTION",
    operation: "global_exception_handler",
    metadata: { type: "uncaughtException" },
  });

  closePool()
    .then(() => process.exit(1))
    .catch(() => process.exit(1));
});

process.on("unhandledRejection", (reason, promise) => {
  const error = reason instanceof Error ? reason : new Error(String(reason));
  CentralizedErrorHandler.handleError(error, {
    code: "UNHANDLED_REJECTION",
    operation: "global_rejection_handler",
    metadata: {
      type: "unhandledRejection",
      promise: promise.toString(),
    },
  });

  closePool()
    .then(() => process.exit(1))
    .catch(() => process.exit(1));
});
