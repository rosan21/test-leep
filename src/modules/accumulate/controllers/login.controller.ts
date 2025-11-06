import { Request, Response, NextFunction } from "express";
import { StatusCodes } from "http-status-codes";

// ============================================================================
// TYPES IMPORTS
// ============================================================================
import { ILoginQueryParams, ILoginFilterParams } from "@/modules/accumulate/types/login.types";

// ============================================================================
// SERVICE IMPORTS
// ============================================================================
import { LoginService } from "@/modules/accumulate/services/login.service";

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
 * Controller for handling login-related HTTP requests
 */
export class LoginController {
  /**
   * Controller for handling login queries.
   * This controller processes the request to fetch login records based on optional filters
   * such as school_id, grade, and section.
   *
   * @param req - Express request object
   * @param res - Express response object
   * @param next - Express next function for error handling
   * @returns {Promise<void>} - Returns a JSON response with the login data or an error
   * @description
   * This function extracts optional filter parameters from the request query string,
   * validates the parameters, and delegates the business logic to the service layer.
   * If successful, it sends the login data as a JSON response with a 200 status code.
   * In case of an error, it calls the next middleware with the error for proper error handling.
   */
  @Swagger({
    path: "/api/accumulate/login",
    method: "get",
    summary: "Get login records",
    description:
      "Retrieves login records based on optional filters such as school_id, grade, and section.",
    tags: ["Accumulate"],
    requiresAuth: true,
    parameters: [
      SwaggerHelpers.queryParam("school_id", "string", false, "ID of the school to filter logins", {
        example: "1",
      }),
      SwaggerHelpers.queryParam("grade", "string", false, "Grade to filter logins", {
        example: "9",
      }),
      SwaggerHelpers.queryParam("section", "string", false, "Section to filter logins", {
        example: "A",
      }),
    ],
    responses: [
      SwaggerHelpers.response(200, "Login records retrieved successfully", {
        schema: SwaggerHelpers.arraySchema({
          type: "object",
          properties: {
            username: { type: "string", example: "john_doe" },
            userID: { type: "integer", example: 123 },
            login_count: { type: "integer", example: 5 },
          },
        }),
        example: [
          {
            username: "john_doe",
            userID: 123,
            login_count: 5,
          },
          {
            username: "jane_smith",
            userID: 456,
            login_count: 3,
          },
        ],
      }),
      SwaggerHelpers.response(400, "Invalid filter parameters provided"),
      SwaggerHelpers.response(500, "Internal server error"),
    ],
  })
  static async getLogins(
    req: Request<unknown, unknown, unknown, ILoginQueryParams>,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    const startTime = Date.now();

    try {
      // Extract optional filter parameters from the query string
      const filters: ILoginFilterParams = {
        school_id: req.query.school_id || null,
        grade: req.query.grade || null,
        section: req.query.section || null,
      };

      // Validate filters
      if (!LoginService.validateFilters(filters)) {
        throw new Error(
          "Invalid filter parameters provided. Please ensure school_id, grade, and section are valid.",
        );
      }

      const loginData = await LoginService.getLogins(filters);
      const processingTime = Date.now() - startTime;

      const responseData = ApiResponseBuilder.success(
        "Login records retrieved successfully",
        loginData,
        { processingTime },
      );

      res.status(StatusCodes.OK).json(responseData);
    } catch (error) {
      next(error);
    }
  }
}

export const loginController = LoginController.getLogins;
