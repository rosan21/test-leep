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

// ============================================================================
// MIDDLEWARE IMPORTS
// ============================================================================
import { pendingMiddleware } from "../core/middleware/pending.middleware";
import { jwtAuthMiddleware } from "../core/middleware/jwt.middleware";

// ============================================================================
// ROUTER SETUP
// ============================================================================
const router = express.Router();

// Apply JWT authentication middleware to all routes
// This will ensure that all routes are protected unless specified otherwise
router.use(jwtAuthMiddleware);

// Basic routes
router.get("/", homeController);
router.get("/health", healthController);

// Registering sub-routers
router.use("/report", pendingMiddleware, reportRouter);
router.use("/accumulate", accumulateRouter);
router.use("/nine-box", nineBoxRouter);
router.use("/admin", adminRouter);

// ============================================================================
// EXPORTS
// ============================================================================
export default router;
