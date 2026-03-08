import * as queueConnection from "@/core/queue/connection";
import {
  IntegrationServerContext,
  startIntegrationServer,
  stopIntegrationServer,
} from "./helpers/test-utils";

describe("Health Integration", () => {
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

  it("GET /api/health/live returns 200 with alive status", async () => {
    const response = await fetch(`${ctx.baseUrl}/api/health/live`);
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(body.success).toBe(true);
    expect(body.data.status).toBe("alive");
  });

  it("GET /api/health/ready returns 503 when RabbitMQ is not connected", async () => {
    jest.spyOn(queueConnection, "isRabbitMQConnected").mockReturnValue(false);

    const response = await fetch(`${ctx.baseUrl}/api/health/ready`);
    const body = await response.json();

    expect(response.status).toBe(503);
    expect(body.success).toBe(true);
    expect(body.data.status).toBe("not_ready");
  });
});
