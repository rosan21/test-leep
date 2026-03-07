import * as jobService from "@/shared/services/jobService";
import * as adminJobsService from "@/modules/admin/services/jobs.service";
import * as reportQueue from "@/core/queue/reportQueue";
import {
  createToken,
  IntegrationServerContext,
  startIntegrationServer,
  stopIntegrationServer,
} from "./helpers/test-utils";

describe("Report Queue Integration", () => {
  let ctx: IntegrationServerContext;

  beforeAll(async () => {
    ctx = await startIntegrationServer();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  afterAll(async () => {
    await stopIntegrationServer(ctx);
  });

  it("POST /api/admin/jobs/:jobId/retry returns 400 on retry exhaustion", async () => {
    const token = createToken(["administrator"]);
    jest.spyOn(adminJobsService, "getJob").mockResolvedValue({
      id: "failed-job-2",
      status: "failed",
      retry_count: 3,
      max_retries: 3,
      request_params: JSON.stringify({ _reportIdentity: "grade9.chapter1" }),
      job_type: "grade_report",
    } as any);

    const response = await fetch(`${ctx.baseUrl}/api/admin/jobs/failed-job-2/retry`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    expect(response.status).toBe(400);
  });

  it("POST /api/admin/jobs/:jobId/retry returns 500 when queue publish fails (failure injection)", async () => {
    const token = createToken(["administrator"]);

    jest.spyOn(adminJobsService, "getJob").mockResolvedValue({
      id: "failed-job-3",
      status: "failed",
      retry_count: 0,
      max_retries: 3,
      request_params: JSON.stringify({ _reportIdentity: "grade9.chapter1", school_id: 1 }),
      job_type: "grade_report",
    } as any);
    jest.spyOn(adminJobsService, "incrementRetry").mockResolvedValue(undefined);
    jest.spyOn(reportQueue, "enqueueReportJob").mockRejectedValue(new Error("publish failed"));

    const response = await fetch(`${ctx.baseUrl}/api/admin/jobs/failed-job-3/retry`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    expect(response.status).toBe(500);
  });

  it("POST /api/admin/jobs/:jobId/retry returns 200 on successful retry", async () => {
    const token = createToken(["administrator"]);

    jest.spyOn(adminJobsService, "getJob").mockResolvedValue({
      id: "failed-job-4",
      status: "failed",
      retry_count: 1,
      max_retries: 3,
      request_params: JSON.stringify({ _reportIdentity: "ninebox.grade9", school_id: 1 }),
      job_type: "ninebox_report",
    } as any);
    jest.spyOn(adminJobsService, "incrementRetry").mockResolvedValue(undefined);
    jest.spyOn(reportQueue, "enqueueReportJob").mockResolvedValue(true);

    const response = await fetch(`${ctx.baseUrl}/api/admin/jobs/failed-job-4/retry`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(body.success).toBe(true);
    expect(body.data.queueName).toBe("report.ninebox");
  });

  it("GET /api/report/grade-9/chapter-1 returns 500 when queue publish fails (failure injection)", async () => {
    const token = createToken(["teacher"]);

    jest
      .spyOn(jobService, "createJob")
      .mockResolvedValue("11111111-1111-1111-1111-111111111111" as any);
    jest
      .spyOn(reportQueue, "enqueueReportJob")
      .mockRejectedValue(new Error("queue publish failed"));
    jest.spyOn(jobService, "updateJobStatus").mockResolvedValue(undefined);

    const response = await fetch(`${ctx.baseUrl}/api/report/grade-9/chapter-1?school_id=1`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    expect(response.status).toBe(500);
  });
});
