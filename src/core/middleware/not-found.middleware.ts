import { Request, Response } from "express";
import { StatusCodes } from "http-status-codes";

// ============================================================================
// UTILS IMPORTS
// ============================================================================
import { ApiResponseBuilder } from "../../shared/utils/response-builder.util";

/**
 * Middleware to handle 404 Not Found errors.
 *
 * @param req - The Express request object.
 * @param res - The Express response object.
 * @returns {void} - Sends a 404 Not Found response with an error message.
 */
export const notFoundHandler = (req: Request, res: Response): void => {
  const errorResponse = ApiResponseBuilder.error("Not Found", {
    code: "NOT_FOUND",
    details: "The requested resource could not be found.",
    requestId: req.headers["x-request-id"] as string | undefined,
  });

  res.status(StatusCodes.NOT_FOUND).json(errorResponse);
};
