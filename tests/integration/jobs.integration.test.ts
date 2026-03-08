import * as adminJobsService from "@/modules/admin/services/jobs.service";
import {
  createToken,
  IntegrationServerContext,
  startIntegrationServer,
  stopIntegrationServer,
} from "./helpers/test-utils";

describe("Jobs Integration", () => {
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

  it("GET /api/admin/jobs returns 200 for administrator role", async () => {
    const token = createToken(["administrator"]);

    jest.spyOn(adminJobsService, "listJobsPaginated").mockResolvedValue({
      jobs: [
        {
          id: "job-1",
          status: "completed",
          job_type: "grade_report",
          report_category: "report",
          school_id: 1,
          grade: "9",
          section: "A",
          created_at: new Date().toISOString(),
          completed_at: new Date().toISOString(),
          file_url: "https://example.com/report.pdf",
          error_message: null,
        },
      ],
      pagination: {
        page: 1,
        limit: 20,
        total: 1,
        totalPages: 1,
      },
    });

    const response = await fetch(`${ctx.baseUrl}/api/admin/jobs`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(body.success).toBe(true);
    expect(body.data.jobs).toHaveLength(1);
  });

  it("GET /api/admin/jobs returns 200 with cookie-based auth", async () => {
    const token = createToken(["administrator"]);

    jest.spyOn(adminJobsService, "listJobsPaginated").mockResolvedValue({
      jobs: [
        {
          id: "job-cookie-1",
          status: "completed",
          job_type: "grade_report",
          report_category: "report",
          school_id: 1,
          grade: "9",
          section: "A",
          created_at: new Date().toISOString(),
          completed_at: new Date().toISOString(),
          file_url: "https://example.com/report-cookie.pdf",
          error_message: null,
        },
      ],
      pagination: {
        page: 1,
        limit: 20,
        total: 1,
        totalPages: 1,
      },
    });

    const response = await fetch(`${ctx.baseUrl}/api/admin/jobs`, {
      headers: {
        Cookie: `accessToken=${token}`,
      },
    });
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(body.success).toBe(true);
    expect(body.data.jobs).toHaveLength(1);
  });

  it("GET /api/admin/jobs returns 500 when listing fails (failure injection)", async () => {
    const token = createToken(["administrator"]);

    jest
      .spyOn(adminJobsService, "listJobsPaginated")
      .mockRejectedValue(new Error("database list jobs failed"));

    const response = await fetch(`${ctx.baseUrl}/api/admin/jobs`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    expect(response.status).toBe(500);
  });

  it("GET /api/admin/jobs/:jobId returns 404 when job does not exist", async () => {
    const token = createToken(["administrator"]);
    jest.spyOn(adminJobsService, "getJob").mockResolvedValue(undefined as any);

    const response = await fetch(`${ctx.baseUrl}/api/admin/jobs/non-existent-job`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    expect(response.status).toBe(404);
  });

  it("GET /api/admin/jobs/:jobId returns 200 when job exists", async () => {
    const token = createToken(["administrator"]);
    jest.spyOn(adminJobsService, "getJob").mockResolvedValue({
      id: "job-2",
      status: "processing",
      job_type: "grade_report",
      report_category: "report",
      created_at: new Date().toISOString(),
      completed_at: null,
      file_url: null,
      error_message: null,
    } as any);

    const response = await fetch(`${ctx.baseUrl}/api/admin/jobs/job-2`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(body.success).toBe(true);
    expect(body.data.id).toBe("job-2");
  });

  it("GET /api/admin/jobs/failed returns 200 for administrator", async () => {
    const token = createToken(["administrator"]);
    jest.spyOn(adminJobsService, "listFailedJobs").mockResolvedValue([
      {
        id: "failed-job-1",
        status: "failed",
      },
    ] as any);

    const response = await fetch(`${ctx.baseUrl}/api/admin/jobs/failed`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(body.success).toBe(true);
    expect(body.data.jobs).toHaveLength(1);
  });
});
