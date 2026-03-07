export const selectJobsPaginatedQuery = `
  SELECT *
  FROM report_jobs
  ORDER BY created_at DESC
  LIMIT ? OFFSET ?
`;

export const selectJobByIdQuery = "SELECT * FROM report_jobs WHERE id = ?";

export const countReportJobsQuery = "SELECT COUNT(*) as total FROM report_jobs";

export const selectFailedJobsQuery =
  'SELECT * FROM report_jobs WHERE status = "failed" ORDER BY created_at DESC LIMIT ?';

export const incrementRetryQuery = `
  UPDATE report_jobs
  SET retry_count = retry_count + 1,
      last_retry_at = NOW(),
      status = 'retrying'
  WHERE id = ?
`;
