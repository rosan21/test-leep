import { NextFunction, Request, Response } from "express";
import { StatusCodes } from "http-status-codes";
import { ApiResponseBuilder } from "@/shared/utils/response-builder.util";
import { createJob, updateJobStatus } from "@/shared/services/jobService";
import { enqueueReportJob } from "@/core/queue/reportQueue";

interface QueueReportOptions {
  jobType: "grade_report" | "ninebox_report";
  reportIdentity: string;
  grade?: string;
  successMessage: string;
}

/**

 * queueReportRequest - Express request handler.

 *

 * Handles the incoming HTTP request and returns a JSON response.

 *

 * @param {Request} req - The Express request object.

 * @param {Response} res - The Express response object.

 * @param {NextFunction} next - The next middleware function.

 * @returns {Promise<void>} A promise that resolves when the response is sent.

 */

export async function queueReportRequest(
  req: Request,
  res: Response,
  next: NextFunction,
  options: QueueReportOptions,
): Promise<void> {
  try {
    const school_id = Number(req.query.school_id as string) || 1;
    const section = (req.query.section as string) || null;
    const grade = options.grade || (req.query.grade as string) || null;
    const user = (req as any).user || {};
    const requesterEmail = user?.email;
    const requestedBy = user?.id || requesterEmail;

    if (!requesterEmail) {
      res
        .status(StatusCodes.UNAUTHORIZED)
        .json(ApiResponseBuilder.error("User email not found in token"));
      return;
    }

    const jobId = await createJob({
      jobType: options.jobType,
      schoolId: school_id,
      grade,
      section,
      requestParams: { ...req.query, grade, _reportIdentity: options.reportIdentity },
      requestedBy,
      requesterEmail,
    });

    try {
      await enqueueReportJob({
        jobId,
        jobType: options.jobType,
        reportIdentity: options.reportIdentity,
        params: { school_id, section, grade, requesterEmail, requestedBy, ...req.query },
      });
    } catch (queueError) {
      await updateJobStatus(jobId, "failed", {
        errorMessage:
          queueError instanceof Error ? queueError.message : "Failed to publish queue job",
      });
      throw queueError;
    }

    const message =
      "Your request has been accepted. You will receive the report link by email within 24 hours.";

    const response = ApiResponseBuilder.success(
      message,
      { jobId },
      { estimatedTime: "within 24 hours" },
    );

    res.status(StatusCodes.ACCEPTED).json(response);
  } catch (error) {
    next(error);
  }
}
