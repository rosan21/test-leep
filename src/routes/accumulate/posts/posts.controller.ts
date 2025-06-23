import { Request, Response, NextFunction } from "express";
import { post } from "../../../queries/accumulate/post.query";
import { runQuery } from "../../../controllers/commonController";

export const postsController = async (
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
    const [postQuery] = await Promise.all([runQuery(post(), params)]);

    res.status(200).json(postQuery);
  } catch (error) {
    next(error);
  }
};
