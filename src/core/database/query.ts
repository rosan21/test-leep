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
 * @returns {Promise<any>} - A promise that resolves with the query results or rejects with an error.
 */
export const runQuery = (
  query: string,
  params: any[],
  context?: { requestId?: string; userId?: string; operation?: string },
): Promise<any> => {
  return new Promise((resolve, reject) => {
    pool.getConnection((err, connection) => {
      if (err) {
        DatabaseErrorHandler.handleConnectionError(err, {
          operation: context?.operation || "getConnection",
          query,
          params,
          requestId: context?.requestId,
          userId: context?.userId,
        });

        // Create and reject with CustomError
        const customError = DatabaseErrorHandler.createConnectionError(
          "Failed to get database connection",
          err,
        );
        return reject(customError);
      }

      const connectionId: number | undefined =
        typeof connection.threadId === "number" ? connection.threadId : undefined;

      connection.query(query, params, (error, results) => {
        // Always release the connection back to the pool
        connection.release();

        if (error) {
          DatabaseErrorHandler.handleQueryError(error, {
            operation: context?.operation || "query",
            query,
            params,
            connectionId,
            requestId: context?.requestId,
            userId: context?.userId,
          });

          // Create and reject with CustomError
          const customError = DatabaseErrorHandler.createQueryError(
            "Database query execution failed",
            error,
          );
          return reject(customError);
        }

        // // Log successful query (only in development)
        // DatabaseErrorHandler.logQuerySuccess({
        //   operation: context?.operation || "query",
        //   query,
        //   connectionId,
        //   requestId: context?.requestId,
        //   userId: context?.userId,
        // });

        resolve(results);
      });
    });
  });
};
