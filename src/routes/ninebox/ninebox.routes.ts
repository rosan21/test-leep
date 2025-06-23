import express from "express";
import { nineBoxReportController } from "./ninebox.report.controller";
const router = express.Router();

//generate nine box for chapter 1
router.get("/chapter-1", nineBoxReportController);

export default router;
