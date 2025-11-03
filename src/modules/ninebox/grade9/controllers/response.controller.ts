import { StatusCodes } from "http-status-codes";
import { Request, Response, NextFunction } from "express";

// ============================================================================
// TYPES IMPORTS
// ============================================================================
import { UserResponse, CoordinatesMap } from "../../types/ninebox-response.types";

// ============================================================================
// QUERY IMPORTS
// ============================================================================
import { generateNineBoxQuery } from "../queries/ninebox.query";

// ============================================================================
// SERVICE IMPORTS
// ============================================================================
import { NineBoxService } from "../services/ninebox.service";

// ============================================================================
// UTILS IMPORTS
// ============================================================================
import { runQuery } from "../../../../core/database/query";
import { ApiResponseBuilder } from "../../../../shared/utils/response-builder.util";
import getSchoolName from "../../../../shared/utils/get_school_name.util";

// ============================================================================
// SWAGGER IMPORTS
// ============================================================================
import { Swagger } from "../../../../core/swagger/decorators";

/**
 * Controller for processing nine-box survey responses.
 * This controller handles the logic for fetching data, processing it,
 * and returning the processed coordinates for the nine-box analysis.
 */
export class NineBoxResponseController {
  /**
   * Main controller for processing nine-box survey responses.
   *
   * @param req - Express request object
   * @param res - Express response object
   * @param next - Express next function
   * @returns {Promise<void>}
   * @description
   * This controller orchestrates the processing of nine-box survey responses:
   * 1. Extracts request parameters (school_id, section, teacher_name, chapters)
   * 2. Generates the nine-box query for selected chapters
   * 3. Executes the query to fetch data for a specific school
   * 4. Processes the coordinates from the query result
   * 5. Returns the processed coordinates as JSON response
   */
  @Swagger({
    path: "/api/ninebox/grade-9/response",
    method: "get",
    summary: "Process Grade 9 Nine-Box Survey Responses",
    description:
      "Processes nine-box survey responses for Grade 9 based on school data and selected chapters.",
    tags: ["NineBox"],
    requiresAuth: true,
  })
  static async processNineBoxResponse(
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    const startTime = Date.now();
    try {
      // Extract request parameters
      const school_id = Number(req.query.school_id as string) || 1;
      const section = (req.query.section as string) || null;
      const teacher_name = (req.query.teacher_name as string) || "LEEP TEACHER";

      // Parse chapters parameter
      let chapters: number[] = [];
      if (req.query.chapters) {
        if (typeof req.query.chapters === "string") {
          // Handle single chapter or comma-separated: ?chapters=1 or ?chapters=1,2,3
          if (req.query.chapters.includes(",")) {
            // Comma-separated chapters
            chapters = req.query.chapters
              .split(",")
              .map((chapter) => {
                const num = Number(chapter.trim());
                return isNaN(num) ? null : num;
              })
              .filter((num): num is number => num !== null);
          } else {
            // Single chapter
            const num = Number(req.query.chapters);
            if (!isNaN(num)) {
              chapters = [num];
            }
          }
        }
      }

      // Get school name
      const schoolName = (await getSchoolName(school_id)) || "Sunrise High School";

      // Generate and execute the nine-box query
      const nineBoxSql = generateNineBoxQuery(chapters);
      const nineBoxQuery: UserResponse[] = await runQuery(nineBoxSql, [
        schoolName,
        section,
        section,
      ]);

      // Process the coordinates from the query result
      const processedCoordinates: CoordinatesMap =
        await NineBoxService.processCoordinates(nineBoxQuery);

      const processingTime = Date.now() - startTime;

      // Prepare success response data
      const successData = {
        schoolId: school_id,
        schoolName,
        grade: "9",
        section: section,
        teacherName: teacher_name,
        selectedChapters: chapters,
        processedAt: new Date().toISOString(),
        coordinates: processedCoordinates,
        totalStudents: Object.values(processedCoordinates).reduce(
          (total, students) => total + students.length,
          0,
        ),
      };

      const response = ApiResponseBuilder.success(
        "Nine-box survey responses processed successfully",
        successData,
        { processingTime },
      );

      res.status(StatusCodes.OK).json(response);
    } catch (error) {
      next(error);
    }
  }
}

export const nineBoxResponseController = NineBoxResponseController.processNineBoxResponse;
