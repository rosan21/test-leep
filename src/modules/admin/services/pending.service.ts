import { v4 as uuidv4 } from "uuid";

// ==========================================
// UTILS IMPORTS
// ===========================================
import { runQuery } from "../../../core/database/query";
import { logger } from "../../../core/logger/logger.service";

// ==========================================
// TYPES IMPORTS
// ===========================================
import { PendingRequestData } from "../../../shared/types/pending.types";

/**
 * Service for managing pending requests in the admin module.
 * Provides methods to create, approve, reject and list pending requests.
 */
export class PendingRequestService {
  /**
   * Creates a new pending request in the database
   *
   * @param data - The request data to store.
   * @return {Promise<string>} - Returns the ID of the created pending request.
   */
  static async createPendingRequest(data: PendingRequestData): Promise<string> {
    const id = uuidv4();

    const query = `
      INSERT INTO pending_requests 
        (id, method, path, params, query, body, headers, ip, original_url, status)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'PENDING')
    `;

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
    ];

    await runQuery(query, params);
    return id;
  }

  /**
   * Notify admin about new pending request
   */
  static async notifyAdmin(requestId: string): Promise<void> {
    try {
      logger.info(`📋 ADMIN NOTIFICATION: New pending request ${requestId} requires approval`);

      // TODO: Implement actual notification logic here
      // - Send email to admin
      // - Send Slack notification
      // - Push notification to admin dashboard
      // - SMS notification for urgent requests

      // For now, just log it prominently
      logger.info(`
      🚨 NEW PENDING REQUEST ALERT 🚨
      Request ID: ${requestId}
      Time: ${new Date().toISOString()}
      Action Required: Admin approval needed
      Dashboard: /api/admin/pending-requests
      `);
    } catch (error) {
      logger.error(`Failed to notify admin about request ${requestId}:`, error);
    }
  }

  /**
   * Approve a pending request and execute it
   * This method updates the request status to 'APPROVED' and returns the updated request data.
   *
   * @param requestId - The ID of the pending request to approve.
   * @returns {Promise<PendingRequestData>} - Returns the approved request data.
   */
  static async approveRequest(requestId: string): Promise<PendingRequestData> {
    const query = `
      UPDATE pending_requests 
      SET status = 'APPROVED', updated_at = CURRENT_TIMESTAMP 
      WHERE id = ? AND status = 'PENDING'
    `;

    const result = await runQuery(query, [requestId]);

    if (result.affectedRows === 0) {
      throw new Error("Request not found or already processed");
    }

    logger.info(`✅ Request ${requestId} approved successfully`);
    return this.getPendingRequestById(requestId);
  }

  /**
   * Reject a pending request and update its status
   * This method updates the request status to 'REJECTED' and returns the updated request data.
   *
   * @param requestId - The ID of the pending request to reject.
   * @returns {Promise<PendingRequestData>} - Returns the rejected request data.
   */
  static async rejectRequest(requestId: string): Promise<PendingRequestData> {
    const query = `
      UPDATE pending_requests 
      SET status = 'REJECTED', updated_at = CURRENT_TIMESTAMP
      WHERE id = ? AND status = 'PENDING'
    `;

    const result = await runQuery(query, [requestId]);

    if (result.affectedRows === 0) {
      throw new Error("Request not found or already processed");
    }

    logger.info(`❌ Request ${requestId} rejected`);
    return this.getPendingRequestById(requestId);
  }

  /**
   * Get pending request by ID
   *
   * @param requestId - The ID of the pending request to retrieve.
   * @returns {Promise<PendingRequestData>} - Returns the pending request data.
   */
  static async getPendingRequestById(requestId: string): Promise<PendingRequestData> {
    const query = `SELECT * FROM pending_requests WHERE id = ?`;
    const results = await runQuery(query, [requestId]);

    if (results.length === 0) {
      throw new Error(`Pending request with ID ${requestId} not found`);
    }

    return results[0];
  }

  /**
   * List pending requests with pagination and filtering
   * This method retrieves pending requests based on status, with optional pagination.
   *
   * @param status - The status of requests to filter by (default is 'PENDING').
   * @param page - The page number for pagination (default is 1).
   * @param limit - The number of requests per page (default is 10).
   * @returns {Promise<{ requests: PendingRequestData[]; total: number }>}
   */
  static async listPendingRequests(
    status: string = "PENDING",
    page: number = 1,
    limit: number = 10,
  ): Promise<{ requests: PendingRequestData[]; total: number }> {
    const offset = (page - 1) * limit;

    // Get total count
    const countQuery = `
      SELECT COUNT(*) as total 
      FROM pending_requests 
      WHERE status = ?
    `;
    const countResult = await runQuery(countQuery, [status]);
    const total = countResult[0].total;

    // Get paginated results
    const query = `
      SELECT * FROM pending_requests 
      WHERE status = ?
      ORDER BY created_at DESC
      LIMIT ? OFFSET ?
    `;

    const requests = await runQuery(query, [status, limit, offset]);

    return { requests, total };
  }

  /**
   * Get request statistics for admin dashboard
   * This method retrieves statistics about pending requests over the last 30 days.
   *
   * @returns {Promise<any>} - Returns an object containing request statistics.
   */
  static async getRequestStatistics(): Promise<any> {
    const query = `
      SELECT 
        status,
        COUNT(*) as count,
        DATE(created_at) as date
      FROM pending_requests 
      WHERE created_at >= DATE_SUB(NOW(), INTERVAL 30 DAY)
      GROUP BY status, DATE(created_at)
      ORDER BY date DESC
    `;

    return await runQuery(query, []);
  }
}
