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
 * Executes a series of database operations within a transaction.
 *
 * @param callback - A function that receives a database connection and performs operations within the transaction.
 * @returns The result of the callback function.
 */
export const withTransaction = async <T>(
  callback: (connection: PoolConnection) => Promise<T>,
): Promise<T> => {
  const connection = await getConnection();

  try {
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
