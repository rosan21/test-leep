import * as queueConnection from "@/core/queue/connection";
import * as reportQueue from "@/core/queue/reportQueue";
import {
  createToken,
  IntegrationServerContext,
  startIntegrationServer,
  stopIntegrationServer,
} from "./helpers/test-utils";

describe("Metrics Integration", () => {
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

  it("GET /api/metrics returns 401 without auth", async () => {
    const response = await fetch(`${ctx.baseUrl}/api/metrics`);
    expect(response.status).toBe(401);
  });

  it("GET /api/metrics returns 403 for teacher role", async () => {
    const token = createToken(["teacher"]);

    const response = await fetch(`${ctx.baseUrl}/api/metrics`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    expect(response.status).toBe(403);
  });

  it("GET /api/metrics returns 200 for administrator role", async () => {
    jest.spyOn(queueConnection, "isRabbitMQConnected").mockReturnValue(true);
    jest.spyOn(queueConnection, "getRabbitMQQueueDepths").mockResolvedValue({
      "report.grade": 2,
      "report.ninebox": 1,
      "report.grade.retry": 0,
      "report.ninebox.retry": 0,
      "report.grade.dead": 0,
      "report.ninebox.dead": 0,
    });
    jest.spyOn(reportQueue, "getQueueMetricsSnapshot").mockReturnValue({
      processed: 10,
      succeeded: 9,
      failed: 1,
      retried: 1,
      deadLettered: 0,
    });

    const token = createToken(["administrator"]);

    const response = await fetch(`${ctx.baseUrl}/api/metrics`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(body.success).toBe(true);
    expect(body.data.queue.worker.processed).toBe(10);
  });

  it("GET /api/metrics/prometheus returns text format for administrator", async () => {
    jest.spyOn(queueConnection, "isRabbitMQConnected").mockReturnValue(true);
    jest.spyOn(queueConnection, "getRabbitMQQueueDepths").mockResolvedValue({
      "report.grade": 5,
      "report.ninebox": 3,
    });
    jest.spyOn(reportQueue, "getQueueMetricsSnapshot").mockReturnValue({
      processed: 4,
      succeeded: 3,
      failed: 1,
      retried: 0,
      deadLettered: 0,
    });

    const token = createToken(["administrator"]);

    const response = await fetch(`${ctx.baseUrl}/api/metrics/prometheus`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    const text = await response.text();

    expect(response.status).toBe(200);
    expect(response.headers.get("content-type")).toContain("text/plain");
    expect(text).toContain("leep_queue_processed_total 4");
    expect(text).toContain('leep_queue_depth{queue="report.grade"} 5');
  });
});
