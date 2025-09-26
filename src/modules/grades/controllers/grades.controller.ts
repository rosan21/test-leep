import { Request, Response, NextFunction } from "express";
import { StatusCodes } from "http-status-codes";

// ==========================================
// SERVICES IMPORTS
// ==========================================
import { GradesService } from "../services/grades.service";

// ==========================================
// UTILS IMPORTS
// ==========================================
import { ApiResponseBuilder } from "../../../shared/utils/response-builder.util";

// ==========================================
// SWAGGER IMPORTS
// ==========================================
import { Swagger } from "../../../core/swagger/decorators";
import { SwaggerHelpers } from "../../../core/swagger/helpers";

// ==========================================
// TYPES IMPORTS
// ==========================================
import { GradeKey } from "../types";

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
  })
  static async listAllGrades(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const result = await GradesService.getAllGrades();
      res.status(StatusCodes.OK).json(
        ApiResponseBuilder.success("Grades retrieved successfully", {
          responseData: result,
        }),
      );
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
  })
  static async getGradeDetails(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { grade } = req.params;
      const result = await GradesService.getGradeDetails(grade as GradeKey);
      res.status(StatusCodes.OK).json(
        ApiResponseBuilder.success("Grade details retrieved successfully", {
          responseData: result,
        }),
      );
    } catch (error: any) {
      next(error);
    }
  }
}
