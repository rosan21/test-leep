import { runQuery } from "@/core/database/query";
import {
  countReportJobsQuery,
  incrementRetryQuery,
  selectJobByIdQuery,
  selectFailedJobsQuery,
  selectJobsPaginatedQuery,
} from "@/modules/admin/queries/jobs.query";

export async function getJob(jobId: string) {
  const result = await runQuery(selectJobByIdQuery, [jobId]);
  return result[0];
}

export async function listJobsPaginated(page = 1, limit = 20) {
  const safePage = Math.max(1, Number(page) || 1);
  const safeLimit = Math.min(200, Math.max(1, Number(limit) || 20));
  const offset = (safePage - 1) * safeLimit;

  const jobs = await runQuery(selectJobsPaginatedQuery, [safeLimit, offset]);

  const countResult = await runQuery(countReportJobsQuery, []);
  const total = Number(countResult?.[0]?.total || 0);

  return {
    jobs,
    pagination: {
      page: safePage,
      limit: safeLimit,
      total,
      totalPages: Math.ceil(total / safeLimit),
    },
  };
}

export async function listFailedJobs(limit = 50) {
  return runQuery(selectFailedJobsQuery, [limit]);
}

export async function incrementRetry(jobId: string) {
  await runQuery(incrementRetryQuery, [jobId]);
}
