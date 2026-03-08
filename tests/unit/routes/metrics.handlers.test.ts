import { Request, Response } from "express";
import { metricsController, prometheusMetricsController } from "@/routes/handlers";
import * as queueConnection from "@/core/queue/connection";
import * as reportQueue from "@/core/queue/reportQueue";

describe("Metrics Handler", () => {
  const createMockResponse = () => {
    const res: Partial<Response> = {};
    res.status = jest.fn().mockReturnValue(res);
    res.json = jest.fn().mockReturnValue(res);
    res.send = jest.fn().mockReturnValue(res);
    res.setHeader = jest.fn();
    return res as Response;
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("returns runtime metrics payload", async () => {
    const req = {} as Request;
    const res = createMockResponse();
    const next = jest.fn();

    jest.spyOn(queueConnection, "isRabbitMQConnected").mockReturnValue(true);
    jest.spyOn(queueConnection, "getRabbitMQQueueDepths").mockResolvedValue({
      "report.grade": 3,
      "report.ninebox": 1,
    });
    jest.spyOn(reportQueue, "getQueueMetricsSnapshot").mockReturnValue({
      processed: 7,
      succeeded: 6,
      failed: 1,
      retried: 2,
      deadLettered: 1,
    });

    await metricsController(req, res, next);

    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalled();
    expect(next).not.toHaveBeenCalled();
  });

  it("returns prometheus metrics payload", async () => {
    const req = {} as Request;
    const res = createMockResponse();
    const next = jest.fn();

    jest.spyOn(queueConnection, "isRabbitMQConnected").mockReturnValue(true);
    jest.spyOn(queueConnection, "getRabbitMQQueueDepths").mockResolvedValue({
      "report.grade": 3,
      "report.ninebox": 1,
    });
    jest.spyOn(reportQueue, "getQueueMetricsSnapshot").mockReturnValue({
      processed: 5,
      succeeded: 4,
      failed: 1,
      retried: 1,
      deadLettered: 0,
    });

    await prometheusMetricsController(req, res, next);

    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.setHeader).toHaveBeenCalledWith(
      "Content-Type",
      "text/plain; version=0.0.4; charset=utf-8",
    );
    expect(res.send).toHaveBeenCalled();
    expect(next).not.toHaveBeenCalled();
  });
});
