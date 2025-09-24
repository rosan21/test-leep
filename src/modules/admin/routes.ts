import express from "express";

// ============================================================================
// CONTROLLER IMPORTS
// ============================================================================
import { AdminController } from "./controllers/admin.controller";

// ============================================================================
// ROUTER SETUP
// ============================================================================
const router = express.Router();

// ============================================================================
// ADMIN ROUTES
// ============================================================================
router.get("/request/:requestId", AdminController.listRequestById);
router.get("/pending-requests", AdminController.listPendingRequests);
router.post("/approve/:requestId", AdminController.approveRequest);
router.post("/reject/:requestId", AdminController.rejectRequest);

export default router;
