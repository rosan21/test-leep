import { Request, Response, NextFunction } from "express";
import { runQuery } from "../../../controllers/commonController";
import { dashboardStats } from "../../../queries/accumulate/dashboardStats.query";

export const dashboardStatsController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    // Extract optional school filter from the query string
    const school_id = req.query.school_id || null;

    // Prepare parameters array for all queries
    const params = [school_id, school_id];

    // Execute all queries in parallel
    const [
      totalLoginsResult,
      totalPostsResult,
      totalStudentsResult,
      totalSectionsResult
    ] = await Promise.all([
      runQuery(dashboardStats.totalLogins(), params),
      runQuery(dashboardStats.totalPosts(), params),
      runQuery(dashboardStats.totalStudents(), params),
      runQuery(dashboardStats.totalSections(), params)
    ]);

    // Extract counts from the results
    const totalLogins = totalLoginsResult[0]?.total_logins || 0;
    const totalPosts = totalPostsResult[0]?.total_posts || 0;
    const totalStudents = totalStudentsResult[0]?.total_students || 0;
    const totalSections = totalSectionsResult[0]?.total_sections || 0;

    // Send the response with the aggregated data
    res.status(200).json({
      totalLogins,
      totalPosts,
      totalStudents,
      totalSections
    });
  } catch (error) {
    next(error);
  }
};