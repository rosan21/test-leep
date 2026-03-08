export const insertReportJobQuery = `
  INSERT INTO report_jobs
      (id, job_type, report_category, school_id, grade, section, request_params, requested_by, requester_email, rabbitmq_message_id, status)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'queued')
`;

export const selectJobByIdQuery = "SELECT * FROM report_jobs WHERE id = ?";

export const buildUpdateJobStatusQuery = (fields: string[]): string =>
  `UPDATE report_jobs SET ${fields.join(", ")} WHERE id = ?`;
