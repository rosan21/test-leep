import express from "express";

import { AdminJobsController } from "./controllers/jobs.controller";

// ROUTER SETUP
const router = express.Router();

// ADMIN ROUTES
router.get("/jobs/failed", AdminJobsController.listFailedJobs);
router.post("/jobs/:jobId/retry", AdminJobsController.retryFailedJob);
router.get("/jobs", AdminJobsController.listJobs);
router.get("/jobs/:jobId", AdminJobsController.getJobStatus);

export default router;
