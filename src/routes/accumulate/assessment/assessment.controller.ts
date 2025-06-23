import { Request, Response, NextFunction } from "express";
import { assessment } from "../../../queries/accumulate/assessment.query";
import { runQuery } from "../../../controllers/commonController";

export const assessmentController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    // Extract optional filter parameters from the query string
    const school_id = req.query.school_id || null;
    const grade = req.query.grade || null;
    const section = req.query.section || null;

    // Prepare parameters array for the query
    const params = [
      school_id,
      school_id, // For school filter
      grade,
      grade, // For grades filter
      section,
      section, // For section filter
    ];

    // Execute the query with the parameters
    const [assessmentQuery] = await Promise.all([
      runQuery(assessment(), params),
    ]);

    res.status(200).json(assessmentQuery);
  } catch (error) {
    next(error);
  }
};
