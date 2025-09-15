import express from "express";

// ============================================================================
// GRADE WISE ROUTES
// ============================================================================
import grade6Router from "./grade6/routes";
import grade9Router from "./grade9/routes";
import grade10Router from "./grade10/routes";

// ============================================================================
// ROUTER SETUP
// ============================================================================
const router = express.Router();

// ============================================================================
// GENERATE REPORTS FOR EACH GRADE
// ============================================================================
router.use("/grade-6", grade6Router);
router.use("/grade-9", grade9Router);
router.use("/grade-10", grade10Router);

export default router;
