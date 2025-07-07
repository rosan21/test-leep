import express from "express";

// ============================================================================
// CONTROLLER IMPORTS
// ============================================================================
import { nineBoxReportController } from "./controllers/ninebox.report.controller";

// ============================================================================
// ROUTER DEFINITION
// ============================================================================
const router = express.Router();

// ============================================================================
// GENERATE NINE BOX REPORT ROUTES
// ============================================================================
router.get("/chapter-1", nineBoxReportController);

export default router;
