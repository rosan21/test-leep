import express, { Router } from "express";

// ============================================================================
// VALIDATION IMPORTS
// ============================================================================
import { validateReportParams } from "./utils/validation.util";

// ============================================================================
// CHAPTER WISE REPORT CONTROLLERS
// ============================================================================
import { chapter1ReportController } from "./controllers/chapter1.controller";
import { chapter2ReportController } from "./controllers/chapter2.controller";
import { chapter3ReportController } from "./controllers/chapter3.controller";
import { chapter4ReportController } from "./controllers/chapter4.controller";
import { chapter5ReportController } from "./controllers/chapter5.controller";

// ============================================================================
// ROUTER SETUP
// ============================================================================
const router: Router = express.Router();

// ============================================================================
// Generate reports per chapter
// ============================================================================
router.get("/chapter-1", chapter1ReportController);
router.get("/chapter-2", chapter2ReportController);
router.get("/chapter-3", chapter3ReportController);
router.get("/chapter-4", chapter4ReportController);
router.get("/chapter-5", chapter5ReportController);

export default router;
