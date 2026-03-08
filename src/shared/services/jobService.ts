import { runQuery } from "@/core/database/query";
import { randomUUID } from "crypto";
import {
  buildUpdateJobStatusQuery,
  insertReportJobQuery,
  selectJobByIdQuery,
} from "@/shared/queries/job.query";

export async function createJob(data: {
  jobType: "grade_report" | "ninebox_report" | string;
  schoolId: number;
  grade?: string | null;
  section?: string | null;
  requestParams: any;
  requestedBy: string;
  requesterEmail: string;
  queueName?: string;
}) {
  const id = randomUUID();
  const reportCategory = data.jobType === "ninebox_report" ? "ninebox" : "report";

  await runQuery(insertReportJobQuery, [
    id,
    data.jobType,
    reportCategory,
    data.schoolId,
    data.grade || null,
    data.section || null,
    JSON.stringify(data.requestParams || {}),
    data.requestedBy,
    data.requesterEmail,
    id,
  ]);

  return id;
}

export async function updateJobStatus(jobId: string, status: string, updates: any = {}) {
  const fields = ["status = ?"];
  const values: any[] = [status];

  if (updates.startedAt) fields.push("started_at = NOW()");
  if (updates.completedAt) fields.push("completed_at = NOW()");
  if (updates.fileUrl) {
    fields.push("file_url = ?");
    values.push(updates.fileUrl);
  }
  if (updates.fileName) {
    fields.push("file_name = ?");
    values.push(updates.fileName);
  }
  if (typeof updates.generationTime === "number") {
    fields.push("generation_time_ms = ?");
    values.push(updates.generationTime);
  }
  if (updates.errorMessage) {
    fields.push("error_message = ?");
    values.push(updates.errorMessage);
  }

  values.push(jobId);

  const sql = buildUpdateJobStatusQuery(fields);
  await runQuery(sql, values);
}

export async function getJob(jobId: string) {
  const result = await runQuery(selectJobByIdQuery, [jobId]);
  return result[0];
}
