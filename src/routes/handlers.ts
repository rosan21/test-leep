import { StatusCodes } from "http-status-codes";
import { NextFunction, Request, Response } from "express";

// ============================================================================
// CACHING IMPORTS
// ============================================================================
import { CacheService } from "../core/cache/cache.service";

// ============================================================================
// UTILS IMPORTS
// ============================================================================
import { ApiResponseBuilder } from "../shared/utils/response-builder.util";

// ============================================================================
// SWAGGER IMPORTS
// ============================================================================
import { Swagger } from "../core/swagger/decorators";
import { SwaggerHelpers } from "../core/swagger/helpers";

/**
 * Controller for handling home and health check endpoints of the LEEP Report Stats API.
 */
class HandlerController {
  /**
   * Home controller for the LEEP Report Stats API.
   *
   * @param req - Express request object
   * @param res - Express response object
   * @param next - Express next function for error handling
   * @returns JSON response with a welcome message and API version
   */
  @Swagger({
    path: "/api",
    method: "get",
    summary: "Home Endpoint",
    description: "Returns a welcome message and API version",
    tags: ["Home"],
    requiresAuth: false,
    responses: [
      SwaggerHelpers.response(200, "Success", {
        schema: SwaggerHelpers.objectSchema({
          message: "string",
          version: "string",
        }),
        example: {
          message: "Welcome to the LEEP Report Stats API",
          version: "1.0.0",
        },
      }),
      SwaggerHelpers.response(500, "Internal Server Error"),
    ],
  })
  static getHome(req: Request, res: Response, next: NextFunction) {
    const startTime = Date.now();
    try {
      const returnData = {
        message: "Welcome to the LEEP Report Stats API",
        version: "1.0.0",
      };
      const processingTime = Date.now() - startTime;

      const response = ApiResponseBuilder.success(
        "Welcome to the LEEP Report Stats API",
        returnData,
        { processingTime },
      );
      res.status(200).json(response);
    } catch (error) {
      next(error);
    }
  }

  /**
   * Health check controller for the LEEP Report Stats API.
   *
   * @param req - Express request object
   * @param res - Express response object
   * @returns JSON response with health status
   */
  @Swagger({
    path: "/api/health",
    method: "get",
    summary: "Health Check Endpoint",
    description: "Returns the health status of the API",
    tags: ["Health"],
    requiresAuth: false,
    responses: [
      SwaggerHelpers.response(200, "API is healthy", {
        schema: SwaggerHelpers.objectSchema({
          status: "string",
        }),
        example: {
          status: "OK",
        },
      }),
      SwaggerHelpers.response(500, "Internal Server Error"),
    ],
  })
  static async getHealth(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const startTime = Date.now();

      // Check Redis health
      const cacheHealth = await CacheService.healthCheck();
      const cacheStats = await CacheService.getStats();

      const response = ApiResponseBuilder.success("API is healthy", {
        message: "LEEP Report Stats API is healthy",
        uptime: process.uptime(),
        memory: process.memoryUsage(),
        cache: {
          connected: cacheHealth,
          stats: cacheStats
            ? {
                keyspace: cacheStats.keyspace?.includes("db0") ? "active" : "empty",
                memory: cacheStats.memory?.includes("used_memory_human") ? "available" : "unknown",
              }
            : null,
        },
        responseTime: Date.now() - startTime,
      });

      res.status(StatusCodes.OK).json(response);
    } catch (error) {
      next(error);
    }
  }
}

// ============================================================================
// EXPORTS
// ============================================================================
export const homeController = HandlerController.getHome;
export const healthController = HandlerController.getHealth;
