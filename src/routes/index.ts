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

// ============================================================================
// ROUTER SETUP
// ============================================================================
const router = express.Router();

// Basic routes
router.get("/", homeController);
router.get("/health", healthController);

// Registering sub-routers
router.use("/report", reportRouter);
router.use("/accumulate", accumulateRouter);
router.use("/nine-box", nineBoxRouter);

// ============================================================================
// EXPORTS
// ============================================================================
export default router;
