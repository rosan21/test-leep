import { Request, Response } from "express";
import { StatusCodes } from "http-status-codes";

import { ApiResponseBuilder } from "@/shared/utils/response-builder.util";
import { appConfig } from "@/config";

import { CentralizedErrorHandler, CustomError } from "@/shared/services/error-handle.service";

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

  const isProduction = appConfig.isProduction;
  const isInternalError = statusCode >= StatusCodes.INTERNAL_SERVER_ERROR;
  const clientMessage =
    isProduction && isInternalError ? "An unexpected error occurred." : err.message;

  // Build error response
  const errorResponse = ApiResponseBuilder.error(clientMessage, {
    code: err instanceof CustomError ? err.code : "INTERNAL_SERVER_ERROR",
    details: !isProduction ? err.stack : undefined,
    requestId: req.headers["x-request-id"] as string | undefined,
  });

  res.status(statusCode).json(errorResponse);
};
