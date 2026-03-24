import express from "express";

import {
  homeController,
  healthController,
  livenessController,
  metricsController,
  prometheusMetricsController,
  readinessController,
} from "./handlers";

import reportRouter from "@/modules/report/routes";
import accumulateRouter from "@/modules/accumulate/routes";
import nineBoxRouter from "@/modules/ninebox/routes";
import adminRouter from "@/modules/admin/routes";
import gradeRouter from "@/modules/grades/routes";

import { authAndRequireAdmin, authAndRequireTeacher } from "@/core/middleware/jwt.middleware";
import { rateLimiter } from "@/core/middleware";

// ROUTER SETUP
const router = express.Router();

// Public routes (no authentication required)
router.get("/", rateLimiter, homeController);
router.get("/health", rateLimiter, healthController);
router.get("/health/live", livenessController);
router.get("/health/ready", readinessController);
router.get("/metrics", rateLimiter, authAndRequireAdmin, metricsController);
router.get("/metrics/prometheus", rateLimiter, authAndRequireAdmin, prometheusMetricsController);

// Skip auth for Swagger docs (handled separately in app.ts)
router.use("/docs", (req, res, next) => next());

// API ROUTES WITH RATE LIMITING
router.use("/report", rateLimiter, authAndRequireTeacher, reportRouter);
router.use("/accumulate", rateLimiter, authAndRequireTeacher, accumulateRouter);
router.use("/ninebox", rateLimiter, authAndRequireTeacher, nineBoxRouter);
router.use("/grades", rateLimiter, authAndRequireTeacher, gradeRouter);

// Admin-only routes
router.use("/admin", rateLimiter, authAndRequireAdmin, adminRouter);

// EXPORTS
export default router;
