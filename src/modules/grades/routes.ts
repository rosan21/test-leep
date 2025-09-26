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
router.get("/grades", GradesController.listAllGrades);
router.get("/grades/:grade", GradesController.getGradeDetails);

export default router;
