import { Request, Response, NextFunction } from "express";
import { StatusCodes } from "http-status-codes";

// ==========================================
// SERVICES IMPORTS
// ==========================================
import { AdminService } from "@/modules/admin/services/admin.service";

// ==========================================
// UTILS IMPORTS
// ==========================================
import { ApiResponseBuilder } from "@/shared/utils/response-builder.util";

// ==========================================
// SWAGGER IMPORTS
// ==========================================
import { Swagger } from "@/core/swagger/decorators";
import { SwaggerHelpers } from "@/core/swagger/helpers";

/**
 * Controller for managing admin operations.
 * Handles HTTP requests and delegates business logic to AdminService.
 */
export class AdminController {
  /**
   * List a specific request by its ID
   * @param req - Express request object
   * @param res - Express response object
   * @param next - Express next function for error handling
   * @returns Standardized JSON response with the request details or error information
   */
  @Swagger({
    path: "/api/admin/request/:requestId",
    method: "get",
    summary: "Get request by ID",
    description: "Retrieves a specific request by its ID.",
    tags: ["Admin"],
    requiresAuth: true,
    parameters: [
      SwaggerHelpers.pathParam("requestId", "string", "ID of the request to retrieve", {
        example: "cd82114d-6153-4ec8-ba8c-14d1c59a279c",
      }),
    ],
  })
  static async listRequestById(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const startTime = Date.now();
      const { requestId } = req.params;
      const result = await AdminService.getRequestById(requestId as string);
      const processingTime = Date.now() - startTime;
      const responseData = ApiResponseBuilder.success("Request retrieved successfully", result, {
        processingTime,
      });
      res.status(StatusCodes.OK).json(responseData);
    } catch (error: any) {
      next(error);
    }
  }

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

      const result = await AdminService.approveAndExecuteRequest(requestId as string, baseUrl);

      const successMessage = result.responseData.message;
      const successData = result.responseData.data;

      const response = ApiResponseBuilder.success(successMessage, successData, {
        ...result.responseData.meta,
      });

      res.status(StatusCodes.OK).json(response);
    } catch (error: any) {
      next(error);
    }
  }

  /**
   * Reject a pending request
   *
   * @param req - Express request object
   * @param res - Express response object
    } catch (error: any) {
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

      const result = await AdminService.rejectRequest(requestId as string);

      res
        .status(StatusCodes.OK)
        .json(ApiResponseBuilder.success("Request rejected successfully", result));
    } catch (error: any) {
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
      next(error);
    }
  }
}
