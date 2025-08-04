import express, { Router } from "express";

// ============================================================================
// CHAPTER WISE REPORT CONTROLLERS
// ============================================================================
import { chapter1ReportController } from "./controllers/chapter1.controller";

// ============================================================================
// ROUTER SETUP
// ============================================================================
const router: Router = express.Router();

// ============================================================================
// Generate reports per chapter
// ============================================================================
router.get("/chapter-1", chapter1ReportController);

export default router;
