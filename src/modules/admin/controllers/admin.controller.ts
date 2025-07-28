import axios from "axios";
import { Request, Response, NextFunction } from "express";
import { StatusCodes } from "http-status-codes";

// ==========================================
// SERVICES IMPORTS
// ===========================================
import { PendingRequestService } from "../services/pending.service";

// ==========================================
// UTILS IMPORTS
// ===========================================
import { logger } from "../../../core/logger/logger.service";
import { ApiResponseBuilder } from "../../../shared/utils/response-builder.util";

// ==========================================
// SWAGGER IMPORTS
// ===========================================
import { Swagger } from "../../../core/swagger/decorators";

/**
 * Controller for managing admin operations.
 * Handles approval and rejection of pending requests,
 * as well as listing all pending requests.
 */
export class AdminController {
  /**
   * Approve a pending request and execute it
   */
  @Swagger({
    path: "/api/admin/approve/:requestId",
    method: "post",
    summary: "Approve a pending request",
    description: "Approves a pending request and processes it.",
    tags: ["Admin", "Pending Requests"],
  })
  static async approveRequest(req: Request, res: Response, next: NextFunction) {
    try {
      const { requestId } = req.params;

      // 1. Get and approve the pending request
      const pendingRequest = await PendingRequestService.getPendingRequestById(requestId);
      if (!pendingRequest) {
        res.status(StatusCodes.NOT_FOUND).json(
          ApiResponseBuilder.error("Pending request not found", {
            code: StatusCodes.NOT_FOUND,
            requestId: requestId,
          }),
        );
      }

      if (pendingRequest.status !== "PENDING") {
        res.status(StatusCodes.BAD_REQUEST).json(
          ApiResponseBuilder.error(`Request already ${pendingRequest?.status?.toLowerCase()}`, {
            code: StatusCodes.BAD_REQUEST,
            requestId: requestId,
          }),
        );
      }

      await PendingRequestService.approveRequest(requestId);

      // 2. Create a mock request object
      const baseUrl = `${req.protocol}://${req.get("host")}`;
      const fullUrl = `${baseUrl}${pendingRequest.original_url}`;

      const axiosRes = await axios({
        method: pendingRequest.method.toLowerCase(),
        url: fullUrl,
        params: JSON.parse(pendingRequest.query || "{}"),
        data: JSON.parse(pendingRequest.body || "{}"),
        headers: {
          ...JSON.parse(pendingRequest.headers || "{}"),
          "X-Internal-Replay": "true",
        },
        validateStatus: () => true,
      });

      res.status(axiosRes.status).json(
        ApiResponseBuilder.success("Request approved and processed successfully", {
          responseData: axiosRes.data,
        }),
      );
    } catch (error) {
      logger.error("Error approving request:", error);
      next(error);
    }
  }

  /**
   * Reject a pending request
   */
  @Swagger({
    path: "/api/admin/reject/:requestId",
    method: "post",
    summary: "Reject a pending request",
    description: "Rejects a pending request.",
    tags: ["Admin", "Pending Requests"],
  })
  static async rejectRequest(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { requestId } = req.params;

      const pendingRequest = await PendingRequestService.getPendingRequestById(requestId);

      if (!pendingRequest) {
        const errorResponse = ApiResponseBuilder.error("Pending request not found", {
          code: StatusCodes.NOT_FOUND,
          details: `Request ID ${requestId} not found in pending requests`,
          requestId: requestId,
        });
        res.status(StatusCodes.NOT_FOUND).json(errorResponse);
      }

      if (pendingRequest.status !== "PENDING") {
        const errorResponse = ApiResponseBuilder.error(
          `Request already ${(pendingRequest.status ?? "UNKNOWN").toLowerCase()}`,
          {
            code: StatusCodes.BAD_REQUEST,
            details: `Cannot reject request with status ${pendingRequest.status}`,
            requestId: requestId,
          },
        );
        res.status(StatusCodes.BAD_REQUEST).json(errorResponse);
      }

      const rejectedRequest = await PendingRequestService.rejectRequest(requestId);

      const response = ApiResponseBuilder.success("Request rejected successfully", {
        requestId: rejectedRequest.id,
        rejectedAt: new Date().toISOString(),
        originalRequest: {
          method: pendingRequest.method,
          path: pendingRequest.path,
          original_url: pendingRequest.original_url,
        },
      });

      res.status(StatusCodes.OK).json(response);
    } catch (error) {
      logger.error("Error rejecting request:", error);
      next(error);
    }
  }

  /**
   * List all pending requests
   */
  @Swagger({
    path: "/api/admin/pending-requests",
    method: "get",
    summary: "List all pending requests",
    description: "Retrieves all pending requests with pagination support.",
    tags: ["Admin", "Pending Requests"],
  })
  static async listPendingRequests(req: Request, res: Response, next: NextFunction) {
    try {
      const page = parseInt(req.query.page as string) || 1;
      const limit = parseInt(req.query.limit as string) || 10;
      const status = (req.query.status as string) || "PENDING";

      const { requests, total } = await PendingRequestService.listPendingRequests(
        status,
        page,
        limit,
      );

      const response = ApiResponseBuilder.success("Pending requests retrieved successfully", {
        requests: requests.map((request) => ({
          ...request,
          params: JSON.parse(request.params || "{}"),
          query: JSON.parse(request.query || "{}"),
          body: request.body ? JSON.parse(request.body) : null,
          headers: JSON.parse(request.headers || "{}"),
        })),
        pagination: {
          page,
          limit,
          total,
          totalPages: Math.ceil(total / limit),
        },
      });

      res.status(StatusCodes.OK).json(response);
    } catch (error) {
      logger.error("Error listing pending requests:", error);
      next(error);
    }
  }
}
