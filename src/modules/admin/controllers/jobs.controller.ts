import { NextFunction, Request, Response } from "express";
import { StatusCodes } from "http-status-codes";
import { ApiResponseBuilder } from "@/shared/utils/response-builder.util";
import {
  getJob,
  incrementRetry,
  listFailedJobs,
  listJobsPaginated,
} from "@/modules/admin/services/jobs.service";
import { enqueueReportJob } from "@/core/queue/reportQueue";
import { rabbitmqConfig } from "@/config/rabbitmq";
import { Swagger } from "@/core/swagger/decorators";
import { SwaggerHelpers } from "@/core/swagger/helpers";

const normalizeParam = (value: string | string[] | undefined): string => {
  if (Array.isArray(value)) {
    return value[0] || "";
  }

  return value || "";
};

export class AdminJobsController {
  @Swagger({
    path: "/api/admin/jobs",
    method: "get",
    summary: "List report jobs",
    description: "Returns paginated report and ninebox jobs.",
    tags: ["Admin"],
    requiresAuth: true,
    parameters: [
      SwaggerHelpers.queryParam("page", "integer", false, "Page number", {
        example: 1,
      }),
      SwaggerHelpers.queryParam("limit", "integer", false, "Items per page (max 200)", {
        example: 20,
      }),
    ],
    responses: [
      SwaggerHelpers.response(200, "Jobs fetched successfully"),
      SwaggerHelpers.response(400, "Invalid pagination parameters"),
      ...SwaggerHelpers.authResponses(),
      SwaggerHelpers.response(500, "Internal server error"),
    ],
  })
  static async listJobs(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const page = Number(req.query.page || 1);
      const limit = Number(req.query.limit || 20);

      const { jobs, pagination } = await listJobsPaginated(page, limit);

      res.status(StatusCodes.OK).json(
        ApiResponseBuilder.success("Jobs fetched successfully", {
          jobs: jobs.map((job: any) => ({
            id: job.id,
            status: job.status,
            jobType: job.job_type,
            reportCategory: job.report_category,
            schoolId: job.school_id,
            grade: job.grade,
            section: job.section,
            createdAt: job.created_at,
            completedAt: job.completed_at,
            fileUrl: job.file_url,
            errorMessage: job.error_message,
          })),
          pagination,
        }),
      );
    } catch (error) {
      next(error);
    }
  }

  @Swagger({
    path: "/api/admin/jobs/:jobId",
    method: "get",
    summary: "Get report job status",
    description: "Fetches status and result details for a queued report generation job.",
    tags: ["Admin"],
    requiresAuth: true,
    parameters: [
      SwaggerHelpers.pathParam("jobId", "string", "ID of the report job", {
        example: "4a6f7e99-6f14-4f4f-a7f3-4f5d631a13b2",
      }),
    ],
    responses: [
      SwaggerHelpers.response(200, "Job status fetched successfully"),
      SwaggerHelpers.response(404, "Job not found"),
      ...SwaggerHelpers.authResponses(),
      SwaggerHelpers.response(500, "Internal server error"),
    ],
  })
  static async getJobStatus(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const jobId = normalizeParam(req.params.jobId);
      const job = await getJob(jobId);

      if (!job) {
        res.status(StatusCodes.NOT_FOUND).json(ApiResponseBuilder.error("Job not found"));
        return;
      }

      res.status(StatusCodes.OK).json(
        ApiResponseBuilder.success("Job status fetched successfully", {
          id: job.id,
          status: job.status,
          jobType: job.job_type,
          reportCategory: job.report_category,
          createdAt: job.created_at,
          completedAt: job.completed_at,
          fileUrl: job.file_url,
          errorMessage: job.error_message,
        }),
      );
    } catch (error) {
      next(error);
    }
  }

  @Swagger({
    path: "/api/admin/jobs/failed",
    method: "get",
    summary: "List failed report jobs",
    description: "Returns failed report jobs for administrative retry operations.",
    tags: ["Admin"],
    requiresAuth: true,
    parameters: [
      SwaggerHelpers.queryParam(
        "limit",
        "integer",
        false,
        "Maximum number of failed jobs to return",
        {
          example: 50,
        },
      ),
    ],
    responses: [
      SwaggerHelpers.response(200, "Failed jobs fetched successfully"),
      SwaggerHelpers.response(400, "Invalid limit parameter"),
      ...SwaggerHelpers.authResponses(),
      SwaggerHelpers.response(500, "Internal server error"),
    ],
  })
  static async listFailedJobs(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const limit = Math.min(parseInt((req.query.limit as string) || "50", 10), 200);
      const jobs = await listFailedJobs(limit);
      res
        .status(StatusCodes.OK)
        .json(ApiResponseBuilder.success("Failed jobs fetched successfully", { jobs }));
    } catch (error) {
      next(error);
    }
  }

  @Swagger({
    path: "/api/admin/jobs/:jobId/retry",
    method: "post",
    summary: "Retry failed report job",
    description: "Re-queues a failed report job if retry limit has not been exceeded.",
    tags: ["Admin"],
    requiresAuth: true,
    parameters: [
      SwaggerHelpers.pathParam("jobId", "string", "ID of the failed job to retry", {
        example: "4a6f7e99-6f14-4f4f-a7f3-4f5d631a13b2",
      }),
    ],
    responses: [
      SwaggerHelpers.response(200, "Job re-queued for processing"),
      SwaggerHelpers.response(400, "Invalid retry request"),
      SwaggerHelpers.response(404, "Job not found"),
      ...SwaggerHelpers.authResponses(),
      SwaggerHelpers.response(500, "Internal server error"),
    ],
  })
  static async retryFailedJob(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const jobId = normalizeParam(req.params.jobId);
      const job: any = await getJob(jobId);

      if (!job) {
        res.status(StatusCodes.NOT_FOUND).json(ApiResponseBuilder.error("Job not found"));
        return;
      }

      if (job.status !== "failed") {
        res
          .status(StatusCodes.BAD_REQUEST)
          .json(ApiResponseBuilder.error("Only failed jobs can be retried"));
        return;
      }

      if (job.retry_count >= job.max_retries) {
        res.status(StatusCodes.BAD_REQUEST).json(ApiResponseBuilder.error("Max retries exceeded"));
        return;
      }

      const params = JSON.parse(job.request_params || "{}");
      const reportIdentity = params._reportIdentity;

      if (!reportIdentity) {
        res
          .status(StatusCodes.BAD_REQUEST)
          .json(ApiResponseBuilder.error("Missing report identity for retry"));
        return;
      }

      await incrementRetry(jobId);

      await enqueueReportJob({
        jobId,
        jobType: job.job_type,
        reportIdentity,
        params,
      });

      const queueName =
        job.job_type === "grade_report"
          ? rabbitmqConfig.queues.gradeReport
          : rabbitmqConfig.queues.nineboxReport;

      res.status(StatusCodes.OK).json(
        ApiResponseBuilder.success("Job re-queued for processing", {
          jobId,
          retryCount: job.retry_count + 1,
          queueName,
        }),
      );
    } catch (error) {
      next(error);
    }
  }
}
