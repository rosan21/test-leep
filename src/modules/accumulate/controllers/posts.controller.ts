import { Request, Response, NextFunction } from "express";
import { StatusCodes } from "http-status-codes";

// ============================================================================
// TYPES IMPORTS
// ============================================================================
import { IPostQueryParams, IPostFilterParams } from "@/modules/accumulate/types";

// ============================================================================
// SERVICE IMPORTS
// ============================================================================
import { PostService } from "@/modules/accumulate/services/posts.service";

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
 * Controller for handling post-related HTTP requests
 */
export class PostController {
  /**
   * Controller for handling post queries.
   * This controller processes the request to fetch posts based on optional filters
   * such as school_id, grade, and section.
   *
   * @param req - Express request object
   * @param res - Express response object
   * @param next - Express next function for error handling
   * @returns {Promise<void>} - Returns a JSON response with the post data or an error
   * @description
   * This function extracts optional filter parameters from the request query string,
   * validates the parameters, and delegates the business logic to the service layer.
   * If successful, it sends the post data as a JSON response with a 200 status code.
   * In case of an error, it calls the next middleware with the error for proper error handling.
   */
  @Swagger({
    path: "/api/accumulate/posts",
    method: "get",
    summary: "Get accumulated posts data",
    description: "Retrieves posts data for a given school and date range.",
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
      SwaggerHelpers.response(200, "Posts data retrieved successfully", {
        schema: SwaggerHelpers.arraySchema(
          SwaggerHelpers.objectSchema({
            month_key: { type: "string", example: "2024-10" },
            month_label: { type: "string", example: "Oct 2024" },
            user_type: { type: "string", example: "Administrators" },
            total_posts: { type: "integer", example: 0 },
          }),
        ),
      }),
      SwaggerHelpers.response(400, "Invalid request or parameters"),
      SwaggerHelpers.response(500, "Internal server error"),
    ],
  })
  static async getPosts(
    req: Request<unknown, unknown, unknown, IPostQueryParams>,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    const startTime = Date.now();

    try {
      // Extract optional filter parameters from the query string
      const filters: IPostFilterParams = {
        school_id: req.query.school_id || null,
        grade: req.query.grade || null,
        section: req.query.section || null,
      };

      // Validate filters
      if (!PostService.validateFilters(filters)) {
        throw new Error("Invalid filter parameters provided");
      }

      // Delegate to service layer
      const postData = await PostService.getPosts(filters);

      const processingTime = Date.now() - startTime;

      const responseData = ApiResponseBuilder.success("Posts fetched successfully", postData, {
        processingTime,
      });

      res.status(StatusCodes.OK).json(responseData);
    } catch (error) {
      next(error);
    }
  }

  /**
   * Controller for handling post queries with metadata.
   * Similar to getPosts but returns additional metadata.
   *
   * @param req - Express request object
   * @param res - Express response object
   * @param next - Express next function for error handling
   * @returns {Promise<void>} - Returns a JSON response with the post data and metadata
   */
  static async getPostsWithMetadata(
    req: Request<unknown, unknown, unknown, IPostQueryParams>,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    const startTime = Date.now();

    try {
      // Extract optional filter parameters from the query string
      const filters: IPostFilterParams = {
        school_id: req.query.school_id || null,
        grade: req.query.grade || null,
        section: req.query.section || null,
      };

      // Validate filters
      if (!PostService.validateFilters(filters)) {
        throw new Error("Invalid filter parameters provided");
      }

      const result = await PostService.getPostsWithMetadata(filters);
      const processingTime = Date.now() - startTime;

      const responseData = ApiResponseBuilder.success(
        "Posts with metadata fetched successfully",
        result,
        { processingTime },
      );
      res.status(StatusCodes.OK).json(responseData);
    } catch (error) {
      next(error);
    }
  }
}

export const postsController = PostController.getPosts;
