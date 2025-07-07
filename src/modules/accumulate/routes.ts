import express from "express";

// ============================================================================
// CONTROLLER IMPORTS
// ============================================================================
import { assessmentController } from "./controllers/assessment.controller";
import { postsController } from "./controllers/posts.controller";
import { postStatsController } from "./controllers/posts-stats.controller";
import { loginController } from "./controllers/login.controller";
import { loginStatsController } from "./controllers/login-stats.controller";
import { surveyController } from "./controllers/survey.controller";
import { dashboardStatsController } from "./controllers/dashboard-stats.controller";

// ============================================================================
// ROUTER DEFINITION
// ============================================================================
const router = express.Router();

// ============================================================================
// ROUTES DEFINITION
// ============================================================================
router.get("/assessment", assessmentController);
router.get("/posts", postsController);
router.get("/post-stats", postStatsController);
router.get("/login", loginController);
router.get("/login-stats", loginStatsController);
router.get("/survey", surveyController);
router.get("/dashboard-stats", dashboardStatsController);

export default router;
