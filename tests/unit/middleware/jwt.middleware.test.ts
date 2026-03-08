import jwt from "jsonwebtoken";
import { NextFunction, Request, Response } from "express";

describe("JWT Middleware Auth Source Policy", () => {
  const originalEnv = process.env;

  const createMockResponse = () => {
    const res: Partial<Response> = {};
    res.status = jest.fn().mockReturnValue(res);
    res.json = jest.fn().mockReturnValue(res);
    return res as Response;
  };

  const createTeacherToken = () => {
    return jwt.sign(
      {
        id: "user-1",
        email: "teacher@example.com",
        role: ["teacher"],
      },
      "test-jwt-secret",
      { algorithm: "HS256", expiresIn: "1h" },
    );
  };

  const loadRequireTeacher = async (nodeEnv: "production" | "test") => {
    jest.resetModules();
    jest.doMock("@/shared/services/user-authorization.service", () => ({
      getUserRoles: jest.fn().mockResolvedValue([]),
    }));

    process.env = {
      ...originalEnv,
      NODE_ENV: nodeEnv,
      JWT_ALGORITHM: "HS256",
      JWT_PUBLIC_KEY: "test-jwt-secret",
    } as NodeJS.ProcessEnv;

    const module = await import("@/core/middleware/jwt.middleware");
    return module.requireTeacher;
  };

  afterEach(() => {
    process.env = { ...originalEnv };
    jest.restoreAllMocks();
  });

  it("rejects Bearer token in production (cookie-only)", async () => {
    const requireTeacher = await loadRequireTeacher("production");
    const token = createTeacherToken();
    const req = {
      headers: { authorization: `Bearer ${token}` },
      cookies: {},
    } as unknown as Request;
    const res = createMockResponse();
    const next = jest.fn() as NextFunction;

    await requireTeacher(req, res, next);

    expect(next).not.toHaveBeenCalled();
    expect(res.status).toHaveBeenCalledWith(401);
  });

  it("accepts cookie token in production", async () => {
    const requireTeacher = await loadRequireTeacher("production");
    const token = createTeacherToken();
    const req = {
      headers: {},
      cookies: { accessToken: token },
    } as unknown as Request;
    const res = createMockResponse();
    const next = jest.fn() as NextFunction;

    await requireTeacher(req, res, next);

    expect(next).toHaveBeenCalled();
    expect(res.status).not.toHaveBeenCalledWith(401);
  });

  it("accepts Bearer token in test environment", async () => {
    const requireTeacher = await loadRequireTeacher("test");
    const token = createTeacherToken();
    const req = {
      headers: { authorization: `Bearer ${token}` },
      cookies: {},
    } as unknown as Request;
    const res = createMockResponse();
    const next = jest.fn() as NextFunction;

    await requireTeacher(req, res, next);

    expect(next).toHaveBeenCalled();
  });
});
