import { PoolConnection } from "mysql2/promise";
import { pool } from "./pool";

// ============================================================================
// ERROR HANDLER IMPORTS
// ============================================================================
import { DatabaseErrorHandler } from "@/shared/errors/database.error";

/**
 * Executes a SQL query with the provided parameters and context.
 *
 * @param {string} query - The SQL query to execute.
 * @param {any[]} params - The parameters for the SQL query.
 * @param {Object} [context] - Optional context for the query execution.
 * @param {string} [context.requestId] - The request ID for tracing.
 * @param {string} [context.userId] - The user ID for tracing.
 * @param {string} [context.operation] - The operation name for logging.
 * @param {PoolConnection} [context.connection] - Optional existing database connection.
 * @returns {Promise<any>} - A promise that resolves with the query results or rejects with an error.
 */
export const runQuery = async (
  query: string,
  params: any[],
  context?: {
    requestId?: string;
    userId?: string;
    operation?: string;
    connection?: PoolConnection;
  },
): Promise<any> => {
  let connection = context?.connection;
  let shouldRelease = false;

  try {
    // If no connection passed - get one (non-transactional)
    if (!connection) {
      connection = await pool.getConnection();
      shouldRelease = true;
    }

    // const connectionId: number = connection.threadId;

    // Execute query
    const [results] = await connection.query(query, params);

    // Log successful query (only in development)
    // DatabaseErrorHandler.logQuerySuccess({
    //   operation: context?.operation || "query",
    //   query,
    //   connectionId,
    //   requestId: context?.requestId,
    //   userId: context?.userId,
    // });

    return results;
  } catch (err) {
    const error = err instanceof Error ? err : new Error(String(err));
    const connectionId = connection?.threadId;

    // Connection error
    if (!connection) {
      DatabaseErrorHandler.handleConnectionError(error, {
        operation: context?.operation || "getConnection",
        query,
        params,
        requestId: context?.requestId,
        userId: context?.userId,
      });

      throw DatabaseErrorHandler.createConnectionError("Failed to get database connection", error);
    }

    // Query error
    DatabaseErrorHandler.handleQueryError(error, {
      operation: context?.operation || "query",
      query,
      params,
      connectionId,
      requestId: context?.requestId,
      userId: context?.userId,
    });

    throw DatabaseErrorHandler.createQueryError("Database query execution failed", error);
  } finally {
    // Only release if we created the connection
    if (connection && shouldRelease) {
      connection.release();
    }
  }
};
