import axios from "axios";

// ==========================================
// SERVICES IMPORTS
// ===========================================
import { PendingRequestService } from "./pending.service";

// ==========================================
// TYPES IMPORTS
// ===========================================
import { ApprovalResult, RejectionResult, PendingRequestsResult } from "@/modules/admin/types";

/**
 * Service for handling admin operations.
 * Contains business logic for approving, rejecting, and listing pending requests.
 */
export class AdminService {
  /**
   * Get a specific request by its ID
   * @param requestId - The ID of the request to retrieve.
   * @returns The request object if found.
   */
  static async getRequestById(requestId: string): Promise<any> {
    const request = await PendingRequestService.getPendingRequestById(requestId);

    if (!request) {
      throw new Error("Request not found");
    }

    return request;
  }

  /**
   * Approve a pending request and execute it transactionally
   *
   * @param requestId - ID of the pending request to approve
   * @param baseUrl - Base URL of the application for constructing full request URLs
   * @returns A result containing the status code and response data from the executed request
   */
  static async approveAndExecuteRequest(
    requestId: string,
    baseUrl: string,
  ): Promise<ApprovalResult> {
    try {
      // 1. Validate and get the pending request
      const pendingRequest = await this.validatePendingRequest(requestId);

      // 2. Execute the original request first
      let result: ApprovalResult;
      try {
        result = await this.executeOriginalRequest(pendingRequest, baseUrl);
      } catch (error: any) {
        // Do not approve if execution fails
        throw error;
      }

      // 3. Approve the request only if execution succeeds
      await PendingRequestService.approveRequest(requestId);

      return result;
    } catch (error: any) {
      throw new Error(`Failed to approve and execute request: ${error.message}`);
    }
  }

  /**
   * Reject a pending request
   *
   * @param requestId - ID of the pending request to reject
   * @returns A result containing the request ID, rejection time, and original request details
   */
  static async rejectRequest(requestId: string): Promise<RejectionResult> {
    // 1. Validate the pending request
    await this.validatePendingRequest(requestId);

    // 2. Reject the request
    const rejectedRequest = await PendingRequestService.rejectRequest(requestId);

    return {
      requestId: rejectedRequest.id ?? requestId,
      rejectedAt: new Date().toISOString(),
    };
  }

  /**
   * List pending requests with pagination
   *
   * @param status - Filter by request status (e.g., "PENDING")
   * @param page - Page number for pagination
   * @param limit - Number of requests per page
   * @returns A paginated result of pending requests
   */
  static async listPendingRequests(
    status: string,
    page: number,
    limit: number,
  ): Promise<PendingRequestsResult> {
    const { requests, total } = await PendingRequestService.listPendingRequests(
      status,
      page,
      limit,
    );

    // Parse JSON fields for each request
    const parsedRequests = requests.map((request) => ({
      ...request,
      params: this.safeJsonParse(request.params),
      query: this.safeJsonParse(request.query),
      body: request.body ? this.safeJsonParse(request.body) : null,
      headers: this.safeJsonParse(request.headers),
    }));

    return {
      requests: parsedRequests,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  /**
   * Validate that a pending request exists and is in PENDING status
   *
   * @param requestId - ID of the pending request to validate
   * @returns The pending request object if valid
   */
  private static async validatePendingRequest(requestId: string): Promise<any> {
    const pendingRequest = await PendingRequestService.getPendingRequestById(requestId);

    if (!pendingRequest) {
      throw new Error("Pending request not found");
    }

    if (pendingRequest.status !== "PENDING") {
      throw new Error(`Request already ${pendingRequest?.status?.toLowerCase()}`);
    }

    return pendingRequest;
  }

  /**
   * Execute the original request that was pending approval
   *
   * @param pendingRequest - The pending request object containing details of the original request
   * @param baseUrl - The base URL of the application to construct the full request URL
   * @returns A result containing the status code and response data from the executed request
   */
  private static async executeOriginalRequest(
    pendingRequest: any,
    baseUrl: string,
  ): Promise<ApprovalResult> {
    const originalUrl: string = pendingRequest.original_url || "";
    const urlWithoutQuery = originalUrl.split("?")[0];
    const fullUrl = `${baseUrl}${urlWithoutQuery}`;
    const parsedQuery = this.safeJsonParse(pendingRequest.query);

    try {
      const axiosResponse = await axios({
        method: pendingRequest.method.toLowerCase(),
        url: fullUrl,
        params: parsedQuery,
        data: this.safeJsonParse(pendingRequest.body),
        headers: {
          ...this.safeJsonParse(pendingRequest.headers),
          "X-Internal-Replay": "true",
        },
        validateStatus: () => true, // Accept all status codes
      });

      return {
        statusCode: axiosResponse.status,
        responseData: axiosResponse.data,
      };
    } catch (error: any) {
      throw new Error("Failed to execute original request");
    }
  }

  /**
   * Safely parse JSON string, returning empty object if parsing fails
   *
   * @param jsonString - JSON string to parse
   * @returns Parsed object or empty object if parsing fails
   */
  private static safeJsonParse(jsonString: string | null | undefined): any {
    if (!jsonString) return {};

    try {
      return JSON.parse(jsonString);
    } catch (error) {
      return {};
    }
  }
}
