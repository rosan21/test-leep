import { Request, Response, NextFunction } from "express";
import { login } from "../../../queries/accumulate/login.query";
import { runQuery } from "../../../controllers/commonController";

export const loginController = async (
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
    const [loginQuery] = await Promise.all([runQuery(login(), params)]);
    console.log();
    // Send the response with the query result
    res.status(200).json(loginQuery);
  } catch (error) {
    next(error);
  }
};
