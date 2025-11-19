import { Request, Response, NextFunction } from "express";
import { StatusCodes } from "http-status-codes";

// ==========================================
// SERVICES IMPORTS
// ===========================================
import { PendingRequestService } from "@/modules/admin/services/pending.service";

// ==========================================
// UTILS IMPORTS
// ===========================================
import { logger } from "@/core/logger/logger.service";
import { ApiResponseBuilder } from "@/shared/utils/response-builder.util";

/**
 * Middleware to handle pending requests.
 *
 * @param req - The request object
 * @param res - The response object
 * @param next - The next middleware function
 * @returns
 */
export const pendingMiddleware = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    // Skip middleware if internal replay
    if (req.headers["x-internal-replay"] == "true") {
      return next();
    }

    // Mark request as pending
    req.pending = true;

    // Prepare request data for storage
    const requestData = {
      method: req.method,
      path: req.path,
      params: req.params,
      query: req.query,
      body: req.body,
      headers: req.headers,
      ip: req.ip || req.socket?.remoteAddress || "unknown",
      original_url: req.originalUrl,
    };

    // Store the pending request in database
    const { id: pendingRequestId, date_time } =
      await PendingRequestService.createPendingRequest(requestData);

    // Build response indicating request is pending approval
    const response = ApiResponseBuilder.success(
      `Your request has been submitted successfully. You will receive an email on ${date_time.toString()} once it is processed.`,
      {
        requestId: pendingRequestId,
      },
      { status: "pending" },
    );

    res.status(StatusCodes.ACCEPTED).json(response);
  } catch (error) {
    logger.error("Error in pending middleware:", error);
    next(error);
  }
};
