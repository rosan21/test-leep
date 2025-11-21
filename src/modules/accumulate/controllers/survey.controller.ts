import { Request, Response, NextFunction } from "express";
import { StatusCodes } from "http-status-codes";

// ============================================================================
// TYPES IMPORTS
// ============================================================================
import { ISurveyQueryParams, ISurveyFilterParams } from "@/modules/accumulate/types";

// ============================================================================
// SERVICE IMPORTS
// ============================================================================
import { SurveyService } from "@/modules/accumulate/services/survey.service";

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
 * Controller for handling survey-related HTTP requests
 */
export class SurveyController {
  /**
   * Controller for handling survey data queries with transformation.
   * This controller processes the request to fetch survey data based on required filters
   * such as form_id, school_id, and grade, then transforms the data for chart rendering.
   *
   * @param req - Express request object
   * @param res - Express response object
   * @param next - Express next function for error handling
   * @returns {Promise<void>} - Returns a JSON response with the transformed survey data or an error
   * @description
   * This function extracts required filter parameters from the request query string,
   * validates the parameters, delegates the business logic to the service layer,
   * and returns the transformed data ready for chart rendering.
   * If successful, it sends the transformed survey data as a JSON response with a 200 status code.
   * In case of an error, it calls the next middleware with the error for proper error handling.
   */
  @Swagger({
    path: "/api/accumulate/survey",
    method: "get",
    summary: "Get accumulated survey data",
    description: "Retrieves survey data based on school ID, grade, and form ID.",
    tags: ["Accumulate"],
    requiresAuth: true,
    parameters: [
      SwaggerHelpers.queryParam("school_id", "string", true, "ID of the school to filter data", {
        example: "1",
      }),
      SwaggerHelpers.queryParam("grade", "string", true, "Grade level", {
        example: "grade-9",
      }),
      SwaggerHelpers.queryParam("form_id", "string", true, "ID of the form", {
        example: "4",
      }),
    ],
    responses: [
      SwaggerHelpers.response(200, "Survey data retrieved successfully", {
        schema: SwaggerHelpers.arraySchema(
          SwaggerHelpers.objectSchema({
            form_id: { type: "string" },
            survey_name: { type: "string" },
            school_id: { type: "string" },
            grade: { type: "string" },
            section: { type: "string" },
            total_students: { type: "integer" },
            submitters: { type: "integer" },
            submission_percentage: { type: "number", format: "float" },
          }),
        ),
        example: [
          {
            form_id: "4",
            survey_name: "Week 1 - Workshop - Introduction (Questions)",
            school_id: "9",
            grade: "grade-9",
            section: "901",
            total_students: 27,
            submitters: 0,
            submission_percentage: 0,
          },
          {
            form_id: "4",
            survey_name: "Week 1 - Workshop - Introduction (Questions)",
            school_id: "9",
            grade: "grade-9",
            section: "902",
            total_students: 33,
            submitters: 13,
            submission_percentage: 39.39,
          },
        ],
      }),
      SwaggerHelpers.response(400, "Invalid request or parameters"),
      SwaggerHelpers.response(500, "Internal server error"),
    ],
  })
  static async getSurveyData(
    req: Request<unknown, unknown, unknown, ISurveyQueryParams>,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    const startTime = Date.now();

    try {
      // Extract required filter parameters from the query string
      const filters: ISurveyFilterParams = {
        form_id: req.query.form_id,
        school_id: req.query.school_id,
        grade: req.query.grade,
      };

      // Validate filters
      if (!SurveyService.validateFilters(filters)) {
        throw new Error("Invalid or missing required filter parameters provided");
      }

      // Get chart type from query params (optional)
      const chartType = (req.query.chart_type as string) || "surveysChart";

      // Delegate to service layer
      const surveyData = await SurveyService.getSurveyData(filters);
      const transformedData = SurveyService.transformSurveyData(surveyData, chartType);

      const processingTime = Date.now() - startTime;

      const hasSubmissions = surveyData.length > 0;
      const message = hasSubmissions
        ? "Survey data fetched and transformed successfully"
        : "No submissions found for the selected school and grade for this survey.";

      const responseData = ApiResponseBuilder.success(message, transformedData, {
        processingTime,
        totalRecords: surveyData.length,
        filters: {
          school_id: filters.school_id,
          grade: filters.grade,
          form_id: filters.form_id,
        },
        hasSubmissions,
      });

      res.status(StatusCodes.OK).json(responseData);
    } catch (error) {
      next(error);
    }
  }

  /**
   * Controller for handling survey data queries with metadata.
   * Similar to getSurveyData but returns additional metadata and raw data.
   *
   * @param req - Express request object
   * @param res - Express response object
   * @param next - Express next function for error handling
   * @returns {Promise<void>} - Returns a JSON response with survey data, transformation, and metadata
   */
  static async getSurveyDataWithMetadata(
    req: Request<unknown, unknown, unknown, ISurveyQueryParams>,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    const startTime = Date.now();

    try {
      // Extract required filter parameters from the query string
      const filters: ISurveyFilterParams = {
        form_id: req.query.form_id,
        school_id: req.query.school_id,
        grade: req.query.grade,
      };

      // Validate filters
      if (!SurveyService.validateFilters(filters)) {
        throw new Error("Invalid or missing required filter parameters provided");
      }

      // Get chart type from query params (optional)
      const chartType = (req.query.chart_type as string) || "surveysChart";

      // Delegate to service layer
      const result = await SurveyService.getSurveyDataWithTransformation(filters, chartType);

      const processingTime = Date.now() - startTime;

      const hasSubmissions = result.data.length > 0;
      const message = hasSubmissions
        ? "Survey data with metadata fetched successfully"
        : "No submissions found for the selected school and grade for this survey. Returning empty result set.";

      const responseData = ApiResponseBuilder.success(message, result, {
        processingTime,
        filters: {
          school_id: filters.school_id,
          grade: filters.grade,
          form_id: filters.form_id,
        },
        hasSubmissions,
      });

      res.status(StatusCodes.OK).json(responseData);
    } catch (error) {
      next(error);
    }
  }
}

export const surveyController = SurveyController.getSurveyData;
