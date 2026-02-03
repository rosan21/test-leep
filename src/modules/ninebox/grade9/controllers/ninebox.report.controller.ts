import { StatusCodes } from "http-status-codes";
import { Request, Response, NextFunction } from "express";

// ============================================================================
// TYPES IMPORTS
// ============================================================================
import {
  INineboxGenerationSuccess,
  UserResponse,
  CoordinatesMap,
  IFinalResponseNinebox,
} from "@/modules/ninebox/types";

// ============================================================================
// QUERY IMPORTS
// ============================================================================
import { generateNineBoxQuery } from "@/modules/ninebox/grade9/queries/ninebox.query";

// ============================================================================
// GENERATOR IMPORTS
// ============================================================================
import { nineBoxGenerator } from "@/modules/ninebox/grade9/generators/ninebox-generator";
import { PdfGeneratorService } from "@/shared/services/pdf-generator.service";

// ============================================================================
// SERVICE IMPORTS
// ============================================================================
import { s3UploadV3 } from "@/shared/services/aws-s3.service";
import {
  processCoordinates,
  buildNineboxFinalResponseObject,
  fetchPastCoordinates,
  saveCurrentCoordinates,
} from "@/modules/ninebox/grade9/services/ninebox.service";

// ============================================================================
// UTILS IMPORTS
// ============================================================================
import { runQuery } from "@/core/database/query";
import { ApiResponseBuilder } from "@/shared/utils/response-builder.util";
import getSchoolName from "@/shared/utils/get_school_name.util";

import getSectionName from "@/shared/utils/get_section_name.util";
// ============================================================================
// SWAGGER IMPORTS
// ============================================================================
import { Swagger } from "@/core/swagger/decorators";
import { insertReportGenerationQuery } from "@/shared/queries/report-generation.query";

/**
 * Controller for generating the nine-box report.
 * This controller handles the logic for fetching data, processing it,
 * and generating a PDF report for the nine-box analysis.
 */
export class NineBoxReportController {
  /**
   * Main controller for generating the nine-box report.
   *
   * @param req - Express request object
   * @param res - Express response object
   * @param next - Express next function
   * @returns {Promise<void>}
   * @description
   * This controller orchestrates the generation of the nine-box report:
   * 1. Executes the nine-box query to fetch data for a specific school.
   * 2. Processes the coordinates from the query result.
   * 3. Generates a PDF report using the processed data.
   * 4. Sends the generated PDF as a response to the client.
   */
  @Swagger({
    path: "/api/ninebox/grade-9",
    method: "post",
    summary: "Generate Grade 9 Nine-Box Report",
    description: "Generates a nine-box report for Grade 9 based on school data.",
    tags: ["NineBox"],
    requiresAuth: true,
  })
  static async createNineBoxReport(req: Request, res: Response, next: NextFunction): Promise<void> {
    const startTime = Date.now();
    try {
      const school_id = Number(req.query.school_id as string) || 1;
      const section = (req.query.section as string) || null;
      const teacher_name = (req.query.teacher_name as string) || "LEEP TEACHER";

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
      const schoolName = await getSchoolName(school_id);
      const grade = "9";
      const sectionName = section ? await getSectionName(Number(section)) : null;

      // Generate and run nine-box query
      const nineBoxSql = generateNineBoxQuery(chapters);
      const nineBoxQuery: UserResponse[] = await runQuery(nineBoxSql, [
        school_id,
        section,
        section,
      ]);

      // Fetch past coordinates for comparison
      const sectionId = section ? Number(section) : null;
      const pastCoordinates = await fetchPastCoordinates(school_id, grade, sectionId);

      // Process the coordinates from the query result, including past coordinates
      const processedCoordinates: CoordinatesMap = await processCoordinates(
        nineBoxQuery,
        pastCoordinates,
      );

      // Save current coordinates to database for future reference
      await saveCurrentCoordinates(nineBoxQuery, school_id, grade, sectionId);

      const finalResponseData: IFinalResponseNinebox = buildNineboxFinalResponseObject(
        schoolName,
        sectionName,
        chapters,
        grade,
        teacher_name,
        processedCoordinates,
      );

      const processingTime = Date.now() - startTime;

      const sectionPart = section ? `section_${section}_` : "";
      const chapterPart = chapters.length > 0 ? `chapters_${chapters.join("_")}_` : "";
      const baseFileName = `grade_9_${sectionPart}${chapterPart}${schoolName.replace(/\s+/g, "_")}_${Date.now()}`;

      const { buffer, fileSize, generationTime } = await PdfGeneratorService.generatePdf({
        htmlContent: nineBoxGenerator(finalResponseData),
        fileName: baseFileName,
        saveToFile: false,
      });

      const folderName = `ninebox/school=${school_id}/grade=9`;
      const uploadResponse = await s3UploadV3(baseFileName, folderName, buffer);

      await runQuery(insertReportGenerationQuery, [
        "NineBox",
        school_id,
        "9",
        sectionName,
        uploadResponse.fileUrl,
        uploadResponse.fileName,
        fileSize,
        processingTime,
      ]);

      const successData: INineboxGenerationSuccess = {
        fileUrl: uploadResponse.fileUrl,
        fileName: uploadResponse.fileName,
        schoolId: school_id,
        schoolName,
        grade: "9",
        section: sectionName,
        selectedChapters: chapters,
        teacherName: teacher_name,
        generatedAt: new Date().toISOString(),
        reportType: "NineBox",
        fileSize: fileSize,
      };

      const response = ApiResponseBuilder.success(
        "Nine-box report generated successfully",
        successData,
        {
          processingTime,
          pdfGenerationTime: generationTime,
        },
      );

      res.status(StatusCodes.OK).json(response);
    } catch (error) {
      next(error);
    }
  }
}

export const nineBoxReportController = NineBoxReportController.createNineBoxReport;
