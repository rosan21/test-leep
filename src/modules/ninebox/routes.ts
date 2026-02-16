import express from "express";

// ============================================================================
// GRADE WISE ROUTES
// ============================================================================
import { nineBoxReportController } from "./grade9/controllers/ninebox.report.controller";

// ============================================================================
// ROUTER SETUP
// ============================================================================
const router = express.Router();

// ============================================================================
// GENERATE REPORTS FOR EACH GRADE
// ============================================================================
router.post("/grade-9", nineBoxReportController);

export default router;
