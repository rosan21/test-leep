import express from "express";

// ============================================================================
// GRADE WISE ROUTES
// ============================================================================
// import { nineBoxReportController } from "./grade9/controllers/ninebox.report.controller";
import { testController } from "./grade9/controllers/test.controller";
// ============================================================================
// ROUTER SETUP
// ============================================================================
const router = express.Router();

// ============================================================================
// GENERATE REPORTS FOR EACH GRADE
// ============================================================================
// router.get("/grade-9", nineBoxReportController);

router.get("/grade-9", testController);

export default router;
