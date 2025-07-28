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

// ============================================================================
// ROUTER SETUP
// ============================================================================
const router = express.Router();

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
