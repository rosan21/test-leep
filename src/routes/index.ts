import express from "express";

// ============================================================================
// HANDLER IMPORTS
// ============================================================================
import { homeController, healthController } from "./handlers";

// ============================================================================
// ROUTER IMPORTS
// ============================================================================
import reportRouter from "@/modules/report/routes";
import accumulateRouter from "@/modules/accumulate/routes";
import nineBoxRouter from "@/modules/ninebox/routes";
import adminRouter from "@/modules/admin/routes";
import gradeRouter from "@/modules/grades/routes";

// ============================================================================
// MIDDLEWARE IMPORTS
// ============================================================================
import { pendingMiddleware } from "@/core/middleware/pending.middleware";
import { authAndRequireAdmin, authAndRequireTeacher } from "@/core/middleware/jwt.middleware";
import { rateLimiter } from "@/core/middleware";

// ============================================================================
// ROUTER SETUP
// ============================================================================
const router = express.Router();

// Public routes (no authentication required)
router.get("/", rateLimiter, homeController);
router.get("/health", rateLimiter, healthController);

// ============================================================================
// API ROUTES WITH RATE LIMITING
// ============================================================================
// TODO: Uncomment rateLimiter to enable rate limiting on API routes
// This is commented out for now - uncomment when ready to enable rate limiting

// Admin and teacher routes
// router.use("/report", rateLimiter, authAndRequireTeacher, pendingMiddleware, reportRouter);
// router.use("/accumulate", rateLimiter, authAndRequireTeacher, accumulateRouter);
// router.use("/ninebox", rateLimiter, authAndRequireTeacher, pendingMiddleware, nineBoxRouter);
// router.use("/grades", rateLimiter, authAndRequireTeacher, gradeRouter);
// router.use("/admin", rateLimiter, authAndRequireAdmin, adminRouter);

// Current routes without rate limiting (remove these when enabling rate limiting above)
router.use("/report", authAndRequireTeacher, pendingMiddleware, reportRouter);
router.use("/accumulate", authAndRequireTeacher, accumulateRouter);
router.use("/ninebox", authAndRequireTeacher, pendingMiddleware, nineBoxRouter);
router.use("/grades", authAndRequireTeacher, gradeRouter);

// Admin-only routes
router.use("/admin", authAndRequireAdmin, adminRouter);

// ============================================================================
// EXPORTS
// ============================================================================
export default router;
