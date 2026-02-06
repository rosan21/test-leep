import { PoolConnection } from "mysql2/promise";

// ============================================================================
// DATABASE CONNECTION HANDLER
// ============================================================================
import { getConnection } from "./connection";

// ============================================================================
// ERROR HANDLER IMPORTS
// ============================================================================
import { DatabaseErrorHandler } from "@/shared/errors/database.error";

/**
 * MySQL transaction isolation levels
 *
 * - READ UNCOMMITTED: Lowest isolation, allows dirty reads
 * - READ COMMITTED: Prevents dirty reads (default for most databases)
 * - REPEATABLE READ: Prevents dirty and non-repeatable reads (MySQL default)
 * - SERIALIZABLE: Highest isolation, prevents all phenomena but lowest concurrency
 */
export type IsolationLevel =
  | "READ UNCOMMITTED"
  | "READ COMMITTED"
  | "REPEATABLE READ"
  | "SERIALIZABLE";

/**
 * Transaction options
 */
export interface TransactionOptions {
  /**
   * Transaction isolation level
   * @default Uses MySQL session default (REPEATABLE READ)
   */
  isolationLevel?: IsolationLevel;
}

/**
 * Executes a series of database operations within a transaction.
 *
 * @param callback - A function that receives a database connection and performs operations within the transaction.
 * @param options - Optional transaction configuration including isolation level.
 * @returns The result of the callback function.
 *
 * @example
 * // Basic transaction
 * const result = await withTransaction(async (connection) => {
 *   await runQuery(query1, params1, { connection });
 *   await runQuery(query2, params2, { connection });
 *   return { success: true };
 * });
 *
 * @example
 * // Transaction with isolation level
 * const result = await withTransaction(
 *   async (connection) => {
 *     await runQuery(updateQuery, params, { connection });
 *     return { updated: true };
 *   },
 *   { isolationLevel: 'SERIALIZABLE' }
 * );
 */
export const withTransaction = async <T>(
  callback: (connection: PoolConnection) => Promise<T>,
  options?: TransactionOptions,
): Promise<T> => {
  const connection = await getConnection();

  try {
    // Set isolation level if specified
    if (options?.isolationLevel) {
      await connection.query(`SET TRANSACTION ISOLATION LEVEL ${options.isolationLevel}`);
    }

    await connection.beginTransaction();

    const result = await callback(connection);

    await connection.commit();
    return result;
  } catch (error) {
    await connection.rollback();

    DatabaseErrorHandler.handleQueryError(error as Error, {
      operation: "transaction",
    });

    throw error;
  } finally {
    connection.release();
  }
};

/**
 * Executes operations within a SERIALIZABLE transaction.
 * Use this for operations requiring the highest isolation level.
 *
 * @param callback - A function that receives a database connection
 * @returns The result of the callback function
 */
export const withSerializableTransaction = async <T>(
  callback: (connection: PoolConnection) => Promise<T>,
): Promise<T> => {
  return withTransaction(callback, { isolationLevel: "SERIALIZABLE" });
};

/**
 * Executes operations within a READ COMMITTED transaction.
 * Use this when you need to prevent dirty reads but allow non-repeatable reads.
 *
 * @param callback - A function that receives a database connection
 * @returns The result of the callback function
 */
export const withReadCommittedTransaction = async <T>(
  callback: (connection: PoolConnection) => Promise<T>,
): Promise<T> => {
  return withTransaction(callback, { isolationLevel: "READ COMMITTED" });
};
