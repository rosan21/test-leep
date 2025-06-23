import express from "express";
import generateChapter1ReportController from "./chapter1/report.controller";
import generateChapter2ReportController from "./chapter2/report.controller";
import generateChapter3ReportController from "./chapter3/report.controller";
import generateChapter4ReportController from "./chapter4/report.controller";

const router = express.Router();

//generate reports chapter 1
router.get("/chapter-1", generateChapter1ReportController);

//generate reports chapter 2
router.get("/chapter-2", generateChapter2ReportController);

//generate reports chapter 3
router.get("/chapter-3", generateChapter3ReportController);

//generate reports chapter 4
router.get("/chapter-4", generateChapter4ReportController);

export default router;
