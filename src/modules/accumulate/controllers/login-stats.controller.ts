import { Request, Response, NextFunction } from "express";
import { StatusCodes } from "http-status-codes";

// ============================================================================
// TYPES IMPORTS
// ============================================================================
import { ILoginStatsQueryParams, ILoginStatsFilterParams } from "@/modules/accumulate/types";

// ============================================================================
// SERVICE IMPORTS
// ============================================================================
import { LoginStatsService } from "@/modules/accumulate/services/login-stats.service";

// ============================================================================
// UTILS IMPORTS
// ============================================================================
import getSchoolName from "@/shared/utils/get_school_name.util";
import { ApiResponseBuilder } from "@/shared/utils/response-builder.util";

// ============================================================================
// SWAGGER IMPORTS
// ============================================================================
import { SwaggerHelpers } from "@/core/swagger/helpers";
import { Swagger } from "@/core/swagger/decorators";

/**
 * Controller for handling login statistics HTTP requests
 */
export class LoginStatsController {
  /**
   * Controller for handling login statistics queries.
   * This controller processes the request to fetch login statistics data
   * and transforms it into Chart.js format for visualization.
   *
   * @param req - Express request object
   * @param res - Express response object
   * @param next - Express next function for error handling
   * @returns {Promise<void>} - Returns a JSON response with Chart.js formatted data or an error
   * @description
   * This function extracts optional filter parameters (startDate, endDate, school_id)
   * from the request query string, validates the parameters, and delegates the business
   * logic to the service layer. The response is formatted for Chart.js consumption.
   * Parameters format: ['2024-09-01', '2025-06-01', '9']
   */
  @Swagger({
    path: "/api/accumulate/login-stats",
    method: "get",
    summary: "Get login statistics by user type",
    description:
      "Returns login statistics grouped by month and user type for a given school and date range.",
    tags: ["Accumulate"],
    requiresAuth: true,
    parameters: [
      SwaggerHelpers.queryParam("startDate", "string", false, "Start date in YYYY-MM-DD format", {
        example: "2024-09-01",
      }),
      SwaggerHelpers.queryParam("endDate", "string", false, "End date in YYYY-MM-DD format", {
        example: "2025-06-01",
      }),
      SwaggerHelpers.queryParam("school_id", "string", false, "ID of the school to filter stats", {
        example: "1",
      }),
    ],
    responses: [
      SwaggerHelpers.response(200, "Login statistics retrieved successfully", {
        schema: SwaggerHelpers.objectSchema({
          success: { type: "boolean", example: true },
          message: { type: "string", example: "Login statistics retrieved successfully" },
          data: SwaggerHelpers.arraySchema({
            items: SwaggerHelpers.objectSchema({
              month_key: { type: "string", example: "2024-09" },
              month_label: { type: "string", example: "September 2024" },
              user_type: { type: "string", example: "student" },
              total_logins: { type: "number", example: 100 },
            }),
          }),
          metadata: SwaggerHelpers.objectSchema({
            processingTime: { type: "number", example: 45.2 },
          }),
        }),
        example: {
          success: true,
          message: "Login statistics retrieved successfully",
          data: [
            {
              month_key: "2024-09",
              month_label: "September 2024",
              user_type: "student",
              total_logins: 100,
            },
          ],
          metadata: {
            processingTime: 45.2,
          },
        },
      }),
    ],
  })
  static async getLoginStats(
    req: Request<unknown, unknown, unknown, ILoginStatsQueryParams>,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    const startTime = Date.now();

    try {
      // Extract optional filter parameters from the query string
      const filters: ILoginStatsFilterParams = {
        startDate: req.query.startDate || null,
        endDate: req.query.endDate || null,
        school_id: req.query.school_id || null,
      };

      // Validate filters
      if (!LoginStatsService.validateFilters(filters)) {
        throw new Error(
          "Invalid filter parameters. Please check date format (YYYY-MM-DD) and ensure startDate is before endDate.",
        );
      }

      if (!filters.school_id) {
        throw new Error("Missing required parameter: school_id");
      }
      const schoolId = Number(filters.school_id);
      const schoolName = await getSchoolName(schoolId);

      // Delegate to service layer
      const chartData = await LoginStatsService.getLoginStatsChart(filters, schoolId, schoolName);

      const processingTime = Date.now() - startTime;

      const responseData = ApiResponseBuilder.success(
        "Login statistics retrieved successfully",
        chartData,
        { processingTime },
      );

      res.status(StatusCodes.OK).json(responseData);
    } catch (error) {
      next(error);
    }
  }
}

export const loginStatsController = LoginStatsController.getLoginStats;
