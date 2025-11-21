import { Request, Response, NextFunction } from "express";
import { StatusCodes } from "http-status-codes";

// ============================================================================
// TYPES IMPORTS
// ============================================================================
import { IDashboardQueryParams, IDashboardFilterParams } from "@/modules/accumulate/types";

// ============================================================================
// SERVICE IMPORTS
// ============================================================================
import { DashboardService } from "@/modules/accumulate/services/dashboard-stats.service";

// ============================================================================
// UTILS IMPORTS
// ============================================================================
import { ApiResponseBuilder } from "@/shared/utils/response-builder.util";

// ============================================================================
// SWAGGER IMPORTS
// ============================================================================
import { Swagger } from "@/core/swagger/decorators";
import { SwaggerHelpers } from "@/core/swagger/helpers";

/**
 * Controller for handling dashboard statistics HTTP requests
 */
export class DashboardController {
  /**
   * Controller for handling dashboard statistics queries.
   * This controller processes the request to fetch various statistics such as total logins,
   * total posts, total students, and total sections, with an optional school filter.
   *
   * @param req - Express request object
   * @param res - Express response object
   * @param next - Express next function for error handling
   * @returns {Promise<void>} - Returns a JSON response with the aggregated statistics or an error
   * @description
   * This function extracts an optional school_id from the request query string,
   * validates the parameters, and delegates the business logic to the service layer.
   * If successful, it sends the aggregated data as a JSON response with a 200 status code.
   * In case of an error, it calls the next middleware for proper error handling.
   */
  @Swagger({
    path: "/api/accumulate/dashboard-stats",
    method: "get",
    summary: "Get dashboard statistics",
    description: "Returns overall stats or stats for a specific school if school_id is provided.",
    tags: ["Accumulate"],
    requiresAuth: true,
    parameters: [
      SwaggerHelpers.queryParam("school_id", "string", false, "ID of the school to filter stats", {
        example: "1",
      }),
    ],
    responses: [
      SwaggerHelpers.response(200, "Dashboard statistics retrieved successfully", {
        schema: SwaggerHelpers.objectSchema({
          success: { type: "boolean", example: true },
          message: { type: "string", example: "Dashboard statistics retrieved successfully" },
          data: SwaggerHelpers.objectSchema({
            totalLogins: { type: "integer", example: 33 },
            totalPosts: { type: "integer", example: 45 },
            totalStudents: { type: "integer", example: 128 },
            totalSections: { type: "integer", example: 6 },
          }),
          metadata: SwaggerHelpers.objectSchema({
            processingTime: { type: "number", example: 45.2 },
          }),
        }),
        example: {
          success: true,
          message: "Dashboard statistics retrieved successfully",
          data: {
            totalLogins: 33,
            totalPosts: 45,
            totalStudents: 128,
            totalSections: 6,
          },
          metadata: {
            processingTime: 45.2,
            cached: true,
            cacheAge: "120s",
          },
        },
      }),
      SwaggerHelpers.response(400, "Invalid request or parameters"),
      SwaggerHelpers.response(500, "Internal server error"),
    ],
  })
  static async getDashboardStats(
    req: Request<unknown, unknown, unknown, IDashboardQueryParams>,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    const startTime = Date.now();

    try {
      // Extract optional school filter from the query string
      const filters: IDashboardFilterParams = {
        school_id: req.query.school_id || null,
      };

      // Validate filters
      if (!DashboardService.validateFilters(filters)) {
        throw new Error("Invalid filter parameters");
      }

      // Delegate to service layer
      const dashboardStats = await DashboardService.getDashboardStats(filters);

      const processingTime = Date.now() - startTime;

      const responseData = ApiResponseBuilder.success(
        "Dashboard statistics retrieved successfully",
        dashboardStats,
        { processingTime },
      );

      res.status(StatusCodes.OK).json(responseData);
    } catch (error) {
      next(error);
    }
  }
}

export const dashboardStatsController = DashboardController.getDashboardStats;
