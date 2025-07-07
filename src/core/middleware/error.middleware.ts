import { Request, Response } from "express";
import { StatusCodes } from "http-status-codes";

// ============================================
// UTILS IMPORTS
// ============================================
import { ApiResponseBuilder } from "../../shared/utils/response-builder.util";

// ============================================
// ERROR HANDLER IMPORTS
// ============================================
import { CentralizedErrorHandler, CustomError } from "../../shared/services/error-handle.service";

/**
 * Error handling middleware for Express applications.
 * Uses centralized error handler for consistent logging and response formatting.
 */
export const errorHandler = (err: Error, req: Request, res: Response): void => {
  // Use centralized error handler
  CentralizedErrorHandler.handleApiError(err, {
    requestId: req.headers["x-request-id"] as string,
    path: req.originalUrl,
    method: req.method,
    code: err instanceof CustomError ? err.code : "INTERNAL_SERVER_ERROR",
    metadata: {
      userAgent: req.headers["user-agent"],
      ip: req.ip,
    },
  });

  // Determine status code
  let statusCode = StatusCodes.INTERNAL_SERVER_ERROR;
  if (err instanceof CustomError) {
    statusCode = err.statusCode;
  }

  // Build error response
  const errorResponse = ApiResponseBuilder.error(err.message, {
    code: err instanceof CustomError ? err.code : "INTERNAL_SERVER_ERROR",
    details: process.env.NODE_ENV !== "production" ? err.stack : undefined,
    requestId: req.headers["x-request-id"] as string | undefined,
  });

  res.status(statusCode).json(errorResponse);
};
