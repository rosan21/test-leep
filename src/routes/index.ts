import express, { Request, Response, NextFunction } from "express";
import reportRouter from "./report/report.routes";
import accumulateRouter from "./accumulate/accumulate.routes";
import nineBoxRouter from "./ninebox/ninebox.routes";

const router = express.Router();

router.use("/report", reportRouter);

router.use("/accumulate", accumulateRouter);

router.use("/nine-box", nineBoxRouter);

export default router;
