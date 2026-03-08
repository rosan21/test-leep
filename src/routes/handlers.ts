import { StatusCodes } from "http-status-codes";
import { NextFunction, Request, Response } from "express";

import { CacheService } from "@/core/cache/cache.service";
import { getPool } from "@/core/database/connection";
import { getRabbitMQQueueDepths, isRabbitMQConnected } from "@/core/queue/connection";
import { getQueueMetricsSnapshot } from "@/core/queue/reportQueue";

import { ApiResponseBuilder } from "@/shared/utils/response-builder.util";
import { appConfig } from "@/config";

import { Swagger } from "@/core/swagger/decorators";
import { SwaggerHelpers } from "@/core/swagger/helpers";

/**
 * Controller for handling home and health check endpoints of the LEEP Report Stats API.
 */
class HandlerController {
  /**
   * Home controller for the LEEP Report Stats API.
   *
   * @param req - Express request object
   * @param res - Express response object
   * @param next - Express next function for error handling
   * @returns JSON response with a welcome message and API version
   */
  @Swagger({
    path: "/api",
    method: "get",
    summary: "Home Endpoint",
    description: "Returns a welcome message and API version",
    tags: ["Home"],
    requiresAuth: false,
    responses: [
      SwaggerHelpers.response(200, "Success", {
        schema: SwaggerHelpers.objectSchema({
          message: "string",
          version: "string",
        }),
        example: {
          message: "Welcome to the LEEP Report Stats API",
          version: "1.0.0",
        },
      }),
      SwaggerHelpers.response(500, "Internal Server Error"),
    ],
  })
  /**
   * getHome - Express request handler.
   *
   * Handles the incoming HTTP request and returns a JSON response.
   *
   * @param {Request} req - The Express request object.
   * @param {Response} res - The Express response object.
   * @param {NextFunction} next - The next middleware function.
   * @returns {Promise<void>} A promise that resolves when the response is sent.
   */
  static getHome(req: Request, res: Response, next: NextFunction) {
    const startTime = Date.now();
    try {
      const returnData = {
        message: "Welcome to the LEEP Report Stats API",
        version: "1.0.0",
      };
      const processingTime = Date.now() - startTime;

      const response = ApiResponseBuilder.success(
        "Welcome to the LEEP Report Stats API",
        returnData,
        { processingTime },
      );
      res.status(200).json(response);
    } catch (error) {
      next(error);
    }
  }

  /**
   * Health check controller for the LEEP Report Stats API.
   *
   * @param req - Express request object
   * @param res - Express response object
   * @returns JSON response with health status
   */
  @Swagger({
    path: "/api/health",
    method: "get",
    summary: "Health Check Endpoint",
    description: "Returns the health status of the API",
    tags: ["Health"],
    requiresAuth: false,
    responses: [
      SwaggerHelpers.response(200, "API is healthy", {
        schema: SwaggerHelpers.objectSchema({
          status: "string",
        }),
        example: {
          status: "OK",
        },
      }),
      SwaggerHelpers.response(500, "Internal Server Error"),
    ],
  })
  static async getHealth(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const startTime = Date.now();
      const isProduction = appConfig.isProduction;

      // Check Redis health
      const cacheHealth = await CacheService.healthCheck();
      const cacheStats = await CacheService.getStats();

      const responseData: Record<string, unknown> = {
        message: "LEEP Report Stats API is healthy",
        uptime: process.uptime(),
        cache: {
          connected: cacheHealth,
        },
        responseTime: Date.now() - startTime,
      };

      if (!isProduction) {
        responseData.memory = process.memoryUsage();
        responseData.cache = {
          connected: cacheHealth,
          stats: cacheStats
            ? {
                keyspace: cacheStats.keyspace?.includes("db0") ? "active" : "empty",
                memory: cacheStats.memory?.includes("used_memory_human") ? "available" : "unknown",
              }
            : null,
        };
      }

      const response = ApiResponseBuilder.success("API is healthy", responseData);

      res.status(StatusCodes.OK).json(response);
    } catch (error) {
      next(error);
    }
  }

  @Swagger({
    path: "/api/health/live",
    method: "get",
    summary: "Liveness Endpoint",
    description: "Returns whether the API process is alive.",
    tags: ["Health"],
    requiresAuth: false,
    responses: [SwaggerHelpers.response(200, "API process is alive")],
  })
  static getLiveness(req: Request, res: Response): void {
    const response = ApiResponseBuilder.success("API process is alive", {
      status: "alive",
      uptime: process.uptime(),
    });
    res.status(StatusCodes.OK).json(response);
  }

  @Swagger({
    path: "/api/health/ready",
    method: "get",
    summary: "Readiness Endpoint",
    description: "Returns whether critical dependencies are ready to serve traffic.",
    tags: ["Health"],
    requiresAuth: false,
    responses: [
      SwaggerHelpers.response(200, "Service is ready"),
      SwaggerHelpers.response(503, "Service is not ready"),
      SwaggerHelpers.response(500, "Internal server error"),
    ],
  })
  static async getReadiness(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      let databaseReady = false;
      let redisReady = false;

      try {
        await getPool().query("SELECT 1 AS is_ready");
        databaseReady = true;
      } catch {
        databaseReady = false;
      }

      try {
        redisReady = await CacheService.healthCheck();
      } catch {
        redisReady = false;
      }

      const rabbitmqReady = isRabbitMQConnected();
      const requiredReady = databaseReady && rabbitmqReady;
      const overallStatus = requiredReady ? "ready" : "not_ready";

      const response = ApiResponseBuilder.success("Readiness check completed", {
        status: overallStatus,
        components: {
          database: databaseReady ? "up" : "down",
          rabbitmq: rabbitmqReady ? "up" : "down",
          redis: redisReady ? "up" : "down",
        },
      });

      res.status(requiredReady ? StatusCodes.OK : StatusCodes.SERVICE_UNAVAILABLE).json(response);
    } catch (error) {
      next(error);
    }
  }

  @Swagger({
    path: "/api/metrics",
    method: "get",
    summary: "Runtime Metrics Endpoint",
    description: "Returns runtime metrics for queue and process health.",
    tags: ["Health"],
    requiresAuth: true,
    responses: [
      SwaggerHelpers.response(200, "Metrics fetched"),
      ...SwaggerHelpers.authResponses(),
      SwaggerHelpers.response(500, "Internal server error"),
    ],
  })
  static async getMetrics(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const queueDepths = await getRabbitMQQueueDepths();
      const response = ApiResponseBuilder.success("Runtime metrics fetched", {
        uptime: process.uptime(),
        memory: process.memoryUsage(),
        rabbitmqConnected: isRabbitMQConnected(),
        queue: {
          worker: getQueueMetricsSnapshot(),
          depths: queueDepths,
        },
      });

      res.status(StatusCodes.OK).json(response);
    } catch (error) {
      next(error);
    }
  }

  @Swagger({
    path: "/api/metrics/prometheus",
    method: "get",
    summary: "Prometheus Metrics Endpoint",
    description: "Returns runtime metrics in Prometheus text exposition format.",
    tags: ["Health"],
    requiresAuth: true,
    responses: [
      SwaggerHelpers.response(200, "Prometheus metrics fetched"),
      ...SwaggerHelpers.authResponses(),
      SwaggerHelpers.response(500, "Internal server error"),
    ],
  })
  static async getPrometheusMetrics(
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    try {
      const queueMetrics = getQueueMetricsSnapshot();
      const queueDepths = await getRabbitMQQueueDepths();
      const rabbitConnected = isRabbitMQConnected() ? 1 : 0;

      const prometheusLines: string[] = [
        "# HELP leep_process_uptime_seconds Node.js process uptime in seconds",
        "# TYPE leep_process_uptime_seconds gauge",
        `leep_process_uptime_seconds ${process.uptime()}`,
        "# HELP leep_rabbitmq_connected RabbitMQ connection status (1=up, 0=down)",
        "# TYPE leep_rabbitmq_connected gauge",
        `leep_rabbitmq_connected ${rabbitConnected}`,
        "# HELP leep_queue_processed_total Total processed queue jobs",
        "# TYPE leep_queue_processed_total counter",
        `leep_queue_processed_total ${queueMetrics.processed}`,
        "# HELP leep_queue_succeeded_total Total successful queue jobs",
        "# TYPE leep_queue_succeeded_total counter",
        `leep_queue_succeeded_total ${queueMetrics.succeeded}`,
        "# HELP leep_queue_failed_total Total failed queue jobs",
        "# TYPE leep_queue_failed_total counter",
        `leep_queue_failed_total ${queueMetrics.failed}`,
        "# HELP leep_queue_retried_total Total retried queue jobs",
        "# TYPE leep_queue_retried_total counter",
        `leep_queue_retried_total ${queueMetrics.retried}`,
        "# HELP leep_queue_dead_lettered_total Total dead-lettered queue jobs",
        "# TYPE leep_queue_dead_lettered_total counter",
        `leep_queue_dead_lettered_total ${queueMetrics.deadLettered}`,
      ];

      Object.entries(queueDepths).forEach(([queueName, messageCount]) => {
        prometheusLines.push(`leep_queue_depth{queue="${queueName}"} ${messageCount}`);
      });

      res.setHeader("Content-Type", "text/plain; version=0.0.4; charset=utf-8");
      res.status(StatusCodes.OK).send(`${prometheusLines.join("\n")}\n`);
    } catch (error) {
      next(error);
    }
  }
}

// EXPORTS
export const homeController = HandlerController.getHome;
export const healthController = HandlerController.getHealth;
export const livenessController = HandlerController.getLiveness;
export const readinessController = HandlerController.getReadiness;
export const metricsController = HandlerController.getMetrics;
export const prometheusMetricsController = HandlerController.getPrometheusMetrics;
