import express from "express";

// ============================================================================
// GRADE WISE ROUTES
// ============================================================================
import grade9Router from "./grade9/routes";
import grade10Router from "./grade10/routes";

// ============================================================================
// ROUTER SETUP
// ============================================================================
const router = express.Router();

// ============================================================================
// GENERATE REPORTS FOR EACH GRADE
// ============================================================================
router.use("/grade-9", grade9Router);
router.use("/grade-10", grade10Router);

export default router;
