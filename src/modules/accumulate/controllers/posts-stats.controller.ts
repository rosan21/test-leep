import { Request, Response, NextFunction } from "express";
import { StatusCodes } from "http-status-codes";

// ============================================================================
// TYPES IMPORTS
// ============================================================================
import { IPostStatsQueryParams, IPostStatsFilterParams } from "@/modules/accumulate/types";

// ============================================================================
// SERVICE IMPORTS
// ============================================================================
import { PostStatsService } from "@/modules/accumulate/services/posts-stats.service";

// ============================================================================
// UTILS IMPORTS
// ============================================================================
import { ApiResponseBuilder } from "@/shared/utils/response-builder.util";
import getSchoolName from "@/shared/utils/get_school_name.util";

// ============================================================================
// SWAGGER IMPORTS
// ============================================================================
import { SwaggerHelpers } from "@/core/swagger/helpers";
import { Swagger } from "@/core/swagger/decorators";

/**
 * Controller for handling post statistics HTTP requests
 */
export class PostStatsController {
  /**
   * Controller for handling post statistics queries.
   * This controller processes the request to fetch forum post statistics data
   * and transforms it into Chart.js format for visualization.
   *
   * @param req - Express request object
   * @param res - Express response object
   * @param next - Express next function for error handling
   * @returns {Promise<void>} - Returns a JSON response with Chart.js formatted data or an error
   * @description
   * This function extracts optional filter parameters (startDate, endDate, school_id)
   * from the request query string, validates the parameters, and delegates the business
   * logic to the service layer. The response is formatted for Chart.js consumption with
   * forum post statistics.
   * Parameters format: ['2024-09-01', '2025-06-01', '9']
   */
  @Swagger({
    path: "/api/accumulate/post-stats",
    method: "get",
    summary: "Get monthly post statistics by user type",
    description:
      "Returns post statistics grouped by month and user type for a given school and date range.",
    tags: ["Accumulate"],
    requiresAuth: true,
    parameters: [
      SwaggerHelpers.queryParam("school_id", "string", true, "ID of the school to filter stats", {
        example: "9",
      }),
      SwaggerHelpers.queryParam("startDate", "string", true, "Start date for the range", {
        format: "date",
        example: "2024-10-01",
      }),
      SwaggerHelpers.queryParam("endDate", "string", true, "End date for the range", {
        format: "date",
        example: "2025-04-01",
      }),
    ],
    responses: [
      SwaggerHelpers.response(200, "Monthly post statistics retrieved successfully", {
        schema: SwaggerHelpers.arraySchema(
          SwaggerHelpers.objectSchema({
            month_key: { type: "string", example: "2024-10" },
            month_label: { type: "string", example: "Oct 2024" },
            user_type: { type: "string", example: "Students" },
            total_posts: { type: "integer", example: 20 },
          }),
        ),
        example: {
          success: true,
          message: "Post statistics retrieved successfully",
          data: [
            {
              month_key: "2024-10",
              month_label: "Oct 2024",
              user_type: "Administrators",
              total_posts: 0,
            },
            {
              month_key: "2024-10",
              month_label: "Oct 2024",
              user_type: "Teachers",
              total_posts: 0,
            },
            {
              month_key: "2024-10",
              month_label: "Oct 2024",
              user_type: "Students",
              total_posts: 0,
            },
          ],
          metadata: {
            processingTime: 45.2,
          },
        },
      }),
      SwaggerHelpers.response(400, "Invalid request or parameters"),
      SwaggerHelpers.response(500, "Internal server error"),
    ],
  })
  static async getPostStats(
    req: Request<unknown, unknown, unknown, IPostStatsQueryParams>,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    const startTime = Date.now();
    try {
      // Extract optional filter parameters from the query string
      const filters: IPostStatsFilterParams = {
        startDate: req.query.startDate || null,
        endDate: req.query.endDate || null,
        school_id: req.query.school_id || null,
      };

      // Validate filters
      if (!PostStatsService.validateFilters(filters)) {
        throw new Error(
          "Invalid filter parameters provided. Please check date format (YYYY-MM-DD) and ensure startDate is before endDate.",
        );
      }

      if (!filters.school_id) {
        throw new Error("Missing required parameter: school_id");
      }
      const schoolId = Number(filters.school_id);
      const schoolName = await getSchoolName(schoolId);

      const chartData = await PostStatsService.getPostStatsChart(filters, schoolId, schoolName);
      const processingTime = Date.now() - startTime;

      const responseData = ApiResponseBuilder.success(
        "Post statistics retrieved successfully",
        chartData,
        { processingTime },
      );

      res.status(StatusCodes.OK).json(responseData);
    } catch (error) {
      next(error);
    }
  }
}

export const postStatsController = PostStatsController.getPostStats;
