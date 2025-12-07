import { v4 as uuidv4 } from "uuid";
import { PoolConnection } from "mysql2/promise";

// ============================================================================
// QUERY IMPORTS
// ============================================================================
import {
  createPendingRequestQuery,
  approveRequestQuery,
  rejectRequestQuery,
  getPendingRequestByIdQuery,
  countQuery,
  listPendingRequestsQuery,
  requestStatisticsQuery,
  getLastRequestTimeWithLockQuery,
} from "@/modules/admin/queries";

// ============================================================================
// UTILS IMPORTS
// ============================================================================
import { runQuery } from "@/core/database/query";
import { getConnection } from "@/core/database/connection";
import { logger } from "@/core/logger/logger.service";

// ============================================================================
// TYPES IMPORTS
// ============================================================================
import { PendingRequestData } from "@/shared/types/pending.types";

/**
 * Service for managing pending requests in the admin module.
 */
export class PendingRequestService {
  /**
   * Creates a new pending request in the database with transaction safety
   * Prevents race conditions by using row-level locking
   *
   * @param data - The data of the pending request
   * @returns The ID and scheduled date_time of the created pending request
   */
  static async createPendingRequest(
    data: PendingRequestData,
  ): Promise<{ id: string; date_time: string }> {
    const id = uuidv4();
    let connection: PoolConnection | null = null;

    try {
      // Get a connection from the pool
      connection = await getConnection();

      // Start transaction
      await connection.beginTransaction();

      // 1. Get last reserved time WITH ROW LOCK
      // The FOR UPDATE clause locks the row, preventing other transactions
      // from reading it until this transaction completes
      const [lastResult] = await connection.query(getLastRequestTimeWithLockQuery());
      const lastRows = lastResult as any[];

      const now = new Date();
      let nextSlot: Date;

      if (lastRows.length === 0 || !lastRows[0].date_time) {
        // No previous requests → assign now + 15 min
        nextSlot = new Date(now.getTime() + 15 * 60 * 1000);
      } else {
        const lastTime = new Date(lastRows[0].date_time);
        const slotAfterLast = new Date(lastTime.getTime() + 15 * 60 * 1000);

        // Compare if last slot is still in the future or already passed
        if (slotAfterLast < now) {
          // If last slot already expired → assign now + 15 min
          nextSlot = new Date(now.getTime() + 15 * 60 * 1000);
        } else {
          // Else assign 15 minutes after last slot
          nextSlot = slotAfterLast;
        }
      }

      // Format datetime for MySQL
      const formattedDateTime = nextSlot.toISOString().slice(0, 19).replace("T", " ");

      // 2. Insert the new pending request
      const params = [
        id,
        data.method,
        data.path,
        JSON.stringify(data.params || {}),
        JSON.stringify(data.query || {}),
        JSON.stringify(data.body || {}),
        JSON.stringify(data.headers || {}),
        data.ip,
        data.original_url,
        formattedDateTime,
      ];

      await connection.query(createPendingRequestQuery(), params);

      // Commit the transaction
      await connection.commit();

      logger.info(`Pending request created with ID: ${id} for slot: ${formattedDateTime}`);

      return {
        id,
        date_time: formattedDateTime,
      };
    } catch (error) {
      // Rollback the transaction on error
      if (connection) {
        await connection.rollback();
        logger.error("Transaction rolled back due to error:", error);
      }
      throw error;
    } finally {
      // Always release the connection back to the pool
      if (connection) {
        connection.release();
      }
    }
  }

  /**
   * Approve a pending request
   */
  static async approveRequest(requestId: string): Promise<PendingRequestData> {
    const result = await runQuery(approveRequestQuery(), [requestId]);

    if (result.affectedRows === 0) {
      throw new Error("Request not found or already processed");
    }

    return this.getPendingRequestById(requestId);
  }

  /**
   * Reject a pending request
   */
  static async rejectRequest(requestId: string): Promise<PendingRequestData> {
    const result = await runQuery(rejectRequestQuery(), [requestId]);

    if (result.affectedRows === 0) {
      throw new Error("Request not found or already processed");
    }

    return this.getPendingRequestById(requestId);
  }

  /**
   * Retrieve a pending request by ID
   */
  static async getPendingRequestById(requestId: string): Promise<PendingRequestData> {
    const results = await runQuery(getPendingRequestByIdQuery(), [requestId]);

    if (results.length === 0) {
      throw new Error(`Pending request with ID ${requestId} not found`);
    }

    return results[0];
  }

  /**
   * List pending requests with pagination
   */
  static async listPendingRequests(
    status: string = "PENDING",
    page: number = 1,
    limit: number = 10,
  ): Promise<{ requests: PendingRequestData[]; total: number }> {
    const offset = (page - 1) * limit;

    // Count
    const countRes = await runQuery(countQuery(), [status]);
    const total = countRes[0].total;

    // Fetch paginated
    const requests = await runQuery(listPendingRequestsQuery(), [status, limit, offset]);

    return { requests, total };
  }

  /**
   * Get request statistics (last 30 days)
   */
  static async getRequestStatistics(): Promise<any> {
    return runQuery(requestStatisticsQuery(), []);
  }
}
