import { Request, Response, NextFunction } from "express";
import { StatusCodes } from "http-status-codes";

// ============================================================================
// TYPES IMPORTS
// ============================================================================
import { IAssessmentQueryParams, IAssessmentFilterParams } from "@/modules/accumulate/types";

// ============================================================================
// SERVICE IMPORTS
// ============================================================================
import { AssessmentService } from "@/modules/accumulate/services/assessment.service";

// ============================================================================
// UTILS IMPORTS
// ============================================================================
import { ApiResponseBuilder } from "@/shared/utils/response-builder.util";

// ============================================================================
// SWAGGER IMPORTS
// ============================================================================
import { SwaggerHelpers } from "@/core/swagger/helpers";
import { Swagger } from "@/core/swagger/decorators";

/**
 * Controller for handling assessment-related HTTP requests
 */
export class AssessmentController {
  /**
   * Controller for handling assessment queries.
   * This controller processes the request to fetch assessments based on optional filters
   * such as school_id, grade, and section.
   *
   * @param req - Express request object
   * @param res - Express response object
   * @param next - Express next function for error handling
   * @returns {Promise<void>} - Returns a JSON response with the assessment data or an error
   * @description
   * This function extracts optional filter parameters from the request query string,
   * validates the parameters, and delegates the business logic to the service layer.
   * If successful, it sends the assessment data as a JSON response with a 200 status code.
   * In case of an error, it calls the next middleware with the error for proper error handling.
   */
  @Swagger({
    path: "/api/accumulate/assessment",
    method: "get",
    summary: "Get assessment data",
    description: "Retrieves assessment data for a given school and date range.",
    tags: ["Accumulate"],
    requiresAuth: true,
    parameters: [
      SwaggerHelpers.queryParam("school_id", "string", true, "ID of the school to filter data", {
        example: "9",
      }),
      SwaggerHelpers.queryParam("startDate", "string", true, "Start date of the range", {
        format: "date",
        example: "2024-10-01",
      }),
      SwaggerHelpers.queryParam("endDate", "string", true, "End date of the range", {
        format: "date",
        example: "2024-11-01",
      }),
    ],
    responses: [
      SwaggerHelpers.response(200, "Assessment data retrieved successfully", {
        schema: SwaggerHelpers.arraySchema(
          SwaggerHelpers.objectSchema({
            month_key: { type: "string", example: "2024-10" },
            month_label: { type: "string", example: "Oct 2024" },
            user_type: { type: "string", example: "Administrators" },
            total_assessments: { type: "integer", example: 0 },
          }),
        ),
      }),
      SwaggerHelpers.response(400, "Invalid request or parameters"),
      SwaggerHelpers.response(500, "Internal server error"),
    ],
  })
  static async getAssessments(
    req: Request<unknown, unknown, unknown, IAssessmentQueryParams>,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    const startTime = Date.now();

    try {
      // Extract optional filter parameters from the query string
      const filters: IAssessmentFilterParams = {
        school_id: req.query.school_id || null,
        grade: req.query.grade || null,
        section: req.query.section || null,
      };

      // Validate filters
      if (!AssessmentService.validateFilters(filters)) {
        throw new Error("Invalid filter parameters provided");
      }

      const assessmentData = await AssessmentService.getAssessments(filters);
      const processingTime = Date.now() - startTime;

      const responseData = ApiResponseBuilder.success(
        "Assessments fetched successfully",
        assessmentData,
        { processingTime },
      );

      res.status(StatusCodes.OK).json(responseData);
    } catch (error) {
      next(error);
    }
  }

  /**
   * Controller for handling assessment queries with metadata.
   * Similar to getAssessments but returns additional metadata.
   *
   * @param req - Express request object
   * @param res - Express response object
   * @param next - Express next function for error handling
   * @returns {Promise<void>} - Returns a JSON response with the assessment data and metadata
   */
  static async getAssessmentsWithMetadata(
    req: Request<unknown, unknown, unknown, IAssessmentQueryParams>,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    const startTime = Date.now();

    try {
      // Extract optional filter parameters from the query string
      const filters: IAssessmentFilterParams = {
        school_id: req.query.school_id || null,
        grade: req.query.grade || null,
        section: req.query.section || null,
      };

      // Validate filters
      if (!AssessmentService.validateFilters(filters)) {
        throw new Error("Invalid filter parameters provided");
      }

      // Delegate to service layer
      const result = await AssessmentService.getAssessmentsWithMetadata(filters);

      const processingTime = Date.now() - startTime;

      const responseData = ApiResponseBuilder.success(
        "Assessments with metadata fetched successfully",
        result,
        { processingTime },
      );
      res.status(StatusCodes.OK).json(responseData);
    } catch (error) {
      next(error);
    }
  }
}

export const assessmentController = AssessmentController.getAssessments;
