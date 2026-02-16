import { PoolConnection } from "mysql2/promise";

// ============================================================================
// DATABASE CONNECTION HANDLER
// ============================================================================
import { pool } from "./pool";

// ============================================================================
// ERROR HANDLER IMPORTS
// ============================================================================
import { DatabaseErrorHandler } from "@/shared/errors/database.error";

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
