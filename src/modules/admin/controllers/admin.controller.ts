import { Request, Response, NextFunction } from "express";
import { StatusCodes } from "http-status-codes";

// ==========================================
// SERVICES IMPORTS
// ===========================================
import { AdminService } from "../services/admin.service";

// ==========================================
// UTILS IMPORTS
// ===========================================
import { logger } from "../../../core/logger/logger.service";
import { ApiResponseBuilder } from "../../../shared/utils/response-builder.util";

// ==========================================
// SWAGGER IMPORTS
// ===========================================
import { Swagger } from "../../../core/swagger/decorators";
import { SwaggerHelpers } from "../../../core/swagger/helpers";

/**
 * Controller for managing admin operations.
 * Handles HTTP requests and delegates business logic to AdminService.
 */
export class AdminController {
  /**
   * Approve a pending request and execute it
   *
   * @param req - Express request object
   * @param res - Express response object
   * @param next - Express next function for error handling
   * @returns Standardized JSON response with the result of the approval or error details
   */
  @Swagger({
    path: "/api/admin/approve/:requestId",
    method: "post",
    summary: "Approve a pending request",
    description: "Approves a pending request and processes it.",
    tags: ["Admin"],
    requiresAuth: true,
    parameters: [
      SwaggerHelpers.pathParam("requestId", "string", "ID of the request to approve", {
        example: "94428682-fe25-44d3-a500-cacc82903004",
      }),
    ],
  })
  static async approveRequest(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { requestId } = req.params;
      const baseUrl = `${req.protocol}://${req.get("host")}`;

      const result = await AdminService.approveAndExecuteRequest(requestId, baseUrl);

      res.status(result.statusCode).json(
        ApiResponseBuilder.success("Request approved and processed successfully", {
          responseData: result.responseData,
        }),
      );
    } catch (error: any) {
      logger.error("Error approving request:", error);

      if (error.statusCode) {
        res.status(error.statusCode).json(
          ApiResponseBuilder.error("Request approval failed", {
            code: error.statusCode,
            details: error.message,
            requestId: req.params.requestId,
          }),
        );
        return;
      }

      next(error);
    }
  }

  /**
   * Reject a pending request
   *
   * @param req - Express request object
   * @param res - Express response object
   * @param next - Express next function for error handling
   * @returns Standardized JSON response with the result of the rejection or error details
   */
  @Swagger({
    path: "/api/admin/reject/:requestId",
    method: "post",
    summary: "Reject a pending request",
    description: "Rejects a pending request.",
    tags: ["Admin"],
    requiresAuth: true,
    parameters: [
      SwaggerHelpers.pathParam("requestId", "string", "ID of the request to reject", {
        example: "94428682-fe25-44d3-a500-cacc82903004",
      }),
    ],
  })
  static async rejectRequest(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { requestId } = req.params;

      const result = await AdminService.rejectRequest(requestId);

      res
        .status(StatusCodes.OK)
        .json(ApiResponseBuilder.success("Request rejected successfully", result));
    } catch (error: any) {
      logger.error("Error rejecting request:", error);

      if (error.statusCode) {
        res.status(error.statusCode).json(
          ApiResponseBuilder.error("Request rejection failed", {
            code: error.statusCode,
            details: error.message,
            requestId: req.params.requestId,
          }),
        );
        return;
      }

      next(error);
    }
  }

  /**
   * List all pending requests
   *
   * @param req - Express request object
   * @param res - Express response object
   * @param next - Express next function for error handling
   * @returns Standardized JSON response with the list of pending requests or error details
   */
  @Swagger({
    path: "/api/admin/pending-requests",
    method: "get",
    summary: "List all pending requests",
    description: "Retrieves all pending requests with pagination support.",
    tags: ["Admin"],
    requiresAuth: true,
    parameters: [
      SwaggerHelpers.queryParam("page", "integer", false, "Page number for pagination", {
        example: "1",
      }),
      SwaggerHelpers.queryParam("limit", "integer", false, "Number of items per page", {
        example: "10",
      }),
      SwaggerHelpers.queryParam("status", "string", false, "Status of the requests to filter", {
        example: "PENDING",
        enum: ["PENDING", "APPROVED", "REJECTED"],
      }),
    ],
  })
  static async listPendingRequests(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const page = parseInt(req.query.page as string) || 1;
      const limit = parseInt(req.query.limit as string) || 10;
      const status = (req.query.status as string) || "PENDING";

      const result = await AdminService.listPendingRequests(status, page, limit);

      res
        .status(StatusCodes.OK)
        .json(ApiResponseBuilder.success("Pending requests retrieved successfully", result));
    } catch (error) {
      logger.error("Error listing pending requests:", error);
      next(error);
    }
  }
}
