import { Request, Response } from "express";
import { livenessController, readinessController } from "@/routes/handlers";
import { CacheService } from "@/core/cache/cache.service";
import * as dbConnection from "@/core/database/connection";
import * as queueConnection from "@/core/queue/connection";

describe("Health Handlers", () => {
  const createMockResponse = () => {
    const res: Partial<Response> = {};
    res.status = jest.fn().mockReturnValue(res);
    res.json = jest.fn().mockReturnValue(res);
    return res as Response;
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("returns 200 for liveness endpoint", () => {
    const req = {} as Request;
    const res = createMockResponse();

    livenessController(req, res);

    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalled();
  });

  it("returns 200 readiness when DB and RabbitMQ are up", async () => {
    const req = {} as Request;
    const res = createMockResponse();
    const next = jest.fn();

    jest.spyOn(dbConnection, "getPool").mockReturnValue({
      query: jest.fn().mockResolvedValue([[{ is_ready: 1 }]]),
    } as any);

    jest.spyOn(queueConnection, "isRabbitMQConnected").mockReturnValue(true);
    jest.spyOn(CacheService, "healthCheck").mockResolvedValue(true);

    await readinessController(req, res, next);

    expect(res.status).toHaveBeenCalledWith(200);
    expect(next).not.toHaveBeenCalled();
  });

  it("returns 503 readiness when DB is down", async () => {
    const req = {} as Request;
    const res = createMockResponse();
    const next = jest.fn();

    jest.spyOn(dbConnection, "getPool").mockReturnValue({
      query: jest.fn().mockRejectedValue(new Error("db down")),
    } as any);

    jest.spyOn(queueConnection, "isRabbitMQConnected").mockReturnValue(true);
    jest.spyOn(CacheService, "healthCheck").mockResolvedValue(false);

    await readinessController(req, res, next);

    expect(res.status).toHaveBeenCalledWith(503);
    expect(next).not.toHaveBeenCalled();
  });

  it("returns 503 readiness when RabbitMQ is down", async () => {
    const req = {} as Request;
    const res = createMockResponse();
    const next = jest.fn();

    jest.spyOn(dbConnection, "getPool").mockReturnValue({
      query: jest.fn().mockResolvedValue([[{ is_ready: 1 }]]),
    } as any);

    jest.spyOn(queueConnection, "isRabbitMQConnected").mockReturnValue(false);
    jest.spyOn(CacheService, "healthCheck").mockResolvedValue(true);

    await readinessController(req, res, next);

    expect(res.status).toHaveBeenCalledWith(503);
    expect(next).not.toHaveBeenCalled();
  });
});
