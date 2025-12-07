import { PoolConnection } from "mysql2/promise";

// ============================================================================
// DATABASE CONNECTION HANDLER
// ============================================================================
import { pool } from "./pool";

// ============================================================================
// ERROR HANDLER IMPORTS
// ============================================================================
import { DatabaseErrorHandler } from "@/shared/errors/database.error";
import { CentralizedErrorHandler } from "@/shared/services/error-handle.service";

/**
 * Establishes a connection to the database using the connection pool.
 * @returns {Promise<void>} Resolves when the connection is successfully established.
 */
export const connectDB = async (): Promise<void> => {
  try {
    const connection = await pool.getConnection();

    DatabaseErrorHandler.logConnectionEstablished(
      connection.threadId !== null ? connection.threadId : -1,
      {
        operation: "database_connection_test",
      },
    );

    connection.release();
  } catch (err) {
    DatabaseErrorHandler.handleConnectionError(err as Error, {
      operation: "database_connection_test",
    });
    throw err;
  }
};

/**
 * Get a connection from the pool for transactions
 * @returns {Promise<PoolConnection>} A connection from the pool
 */
export const getConnection = async (): Promise<PoolConnection> => {
  try {
    return await pool.getConnection();
  } catch (err) {
    DatabaseErrorHandler.handleConnectionError(err as Error, {
      operation: "getConnection",
    });
    throw err;
  }
};

/**
 * Get the pool instance
 */
export const getPool = () => pool;

/**
 * Closes the database connection pool gracefully.
 * @returns {Promise<void>} Resolves when the pool is successfully closed.
 */
export const closePool = async (): Promise<void> => {
  try {
    DatabaseErrorHandler.logGracefulShutdown({
      operation: "pool_shutdown",
    });

    // Set a timeout for force close
    const timeoutPromise = new Promise<void>((resolve) => {
      setTimeout(() => {
        DatabaseErrorHandler.logConnectionClosed({
          operation: "force_close_timeout",
        });
        resolve();
      }, 10000);
    });

    // Race between pool.end() and timeout
    await Promise.race([
      pool.end().then(() => {
        DatabaseErrorHandler.logConnectionClosed({
          operation: "graceful_shutdown",
        });
      }),
      timeoutPromise,
    ]);
  } catch (err) {
    DatabaseErrorHandler.handlePoolError(err as Error, {
      operation: "pool_end",
    });
    throw err;
  }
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
