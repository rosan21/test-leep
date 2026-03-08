import { Request, Response, NextFunction } from "express";
import { StatusCodes } from "http-status-codes";

import { GradesService } from "@/modules/grades/services/grades.service";

import { ApiResponseBuilder } from "@/shared/utils/response-builder.util";

import { Swagger } from "@/core/swagger/decorators";
import { SwaggerHelpers } from "@/core/swagger/helpers";

import { GradeKey } from "@/modules/grades/types";

/**
 * Controller for managing grades operations.
 * Handles HTTP requests and delegates business logic to GradesService.
 */
export class GradesController {
  /**
   * List a specific request by its ID
   * @param req - Express request object
   * @param res - Express response object
   * @param next - Express next function for error handling
   * @returns Standardized JSON response with the request details or error information
   */
  @Swagger({
    path: "/api/grades",
    method: "get",
    summary: "Get all grades",
    description: "Retrieves a list of all grades.",
    tags: ["Grades"],
    requiresAuth: true,
    responses: [
      SwaggerHelpers.response(200, "Grades retrieved successfully"),
      ...SwaggerHelpers.authResponses(),
      SwaggerHelpers.response(500, "Internal server error"),
    ],
  })
  static async listAllGrades(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const result = await GradesService.getAllGrades();
      const responseData = ApiResponseBuilder.success("Grades retrieved successfully", result);
      res.status(StatusCodes.OK).json(responseData);
    } catch (error: any) {
      next(error);
    }
  }

  /**
   * Get details of a specific grade
   * @param req - Express request object
   * @param res - Express response object
   * @param next - Express next function for error handling
   * @returns Standardized JSON response with the grade details or error information
   */
  @Swagger({
    path: "/api/grades/:grade",
    method: "get",
    summary: "Get grade details",
    description: "Retrieves details of a specific grade.",
    tags: ["Grades"],
    requiresAuth: true,
    parameters: [
      SwaggerHelpers.pathParam("grade", "string", "Grade identifier", {
        example: "grade-6",
      }),
    ],
    responses: [
      SwaggerHelpers.response(200, "Grade details retrieved successfully"),
      SwaggerHelpers.response(404, "Grade not found"),
      ...SwaggerHelpers.authResponses(),
      SwaggerHelpers.response(500, "Internal server error"),
    ],
  })
  static async getGradeDetails(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { grade } = req.params;
      const result = await GradesService.getGradeDetails(grade as GradeKey);
      const responseData = ApiResponseBuilder.success(
        "Grade details retrieved successfully",
        result,
      );
      res.status(StatusCodes.OK).json(responseData);
    } catch (error: any) {
      next(error);
    }
  }
}
