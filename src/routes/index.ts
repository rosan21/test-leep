import express from "express";

// ============================================================================
// HANDLER IMPORTS
// ============================================================================
import { homeController, healthController } from "./handlers";

// ============================================================================
// ROUTER IMPORTS
// ============================================================================
import reportRouter from "../modules/report/routes";
import accumulateRouter from "../modules/accumulate/routes";
import nineBoxRouter from "../modules/ninebox/routes";
import adminRouter from "../modules/admin/routes";
import gradeRouter from "../modules/grades/routes";

// ============================================================================
// MIDDLEWARE IMPORTS
// ============================================================================
import { pendingMiddleware } from "../core/middleware/pending.middleware";
import { authAndRequireAdmin, authAndRequireTeacher } from "../core/middleware/jwt.middleware";
import { rateLimiter } from "../core/middleware";

// ============================================================================
// ROUTER SETUP
// ============================================================================
const router = express.Router();

// Public routes (no authentication required)
router.get("/", rateLimiter, homeController);
router.get("/health", rateLimiter, healthController);

// Admin and teacher routes
router.use("/report", authAndRequireTeacher, pendingMiddleware, reportRouter);
router.use("/accumulate", authAndRequireTeacher, accumulateRouter);
router.use("/nine-box", authAndRequireTeacher, nineBoxRouter);
router.use("/grades", authAndRequireTeacher, gradeRouter);

// Admin-only routes
router.use("/admin", authAndRequireAdmin, adminRouter);

// Admin and teacher routes
// router.use("/report", reportRouter);
// router.use("/accumulate", accumulateRouter);
// router.use("/nine-box", nineBoxRouter);

// // Admin-only routes
// router.use("/admin", adminRouter);

// ============================================================================
// EXPORTS
// ============================================================================
export default router;
