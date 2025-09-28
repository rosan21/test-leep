import express from "express";

// ============================================================================
// CONTROLLER IMPORTS
// ============================================================================
import { GradesController } from "./controllers/grades.controller";

// ============================================================================
// ROUTER SETUP
// ============================================================================
const router = express.Router();

// ============================================================================
// GRADES ROUTES
// ============================================================================
router.get("/", GradesController.listAllGrades);
router.get("/:grade", GradesController.getGradeDetails);

export default router;
