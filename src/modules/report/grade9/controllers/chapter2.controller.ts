import { NextFunction, Request, Response } from "express";
import { StatusCodes } from "http-status-codes";

// ============================================================================
// TYPE IMPORTS
// ============================================================================
import { IFinalResponseChapter2 } from "@/modules/report/grade9/types";
import { IReportGenerationSuccess } from "@/modules/report/types";

// ============================================================================
// QUERY IMPORTS
// ============================================================================
import { week5, week6, week8, week9 } from "@/modules/report/grade9/queries";

// ============================================================================
// GENERATOR IMPORTS
// ============================================================================
import { chapterTwoDocumentGenerator } from "@/modules/report/grade9/generators";
import { PdfGeneratorService } from "@/shared/services/pdf-generator.service";

// ============================================================================
// UTILS IMPORTS
// ============================================================================
import { runQuery } from "@/core/database/query";
import { ApiResponseBuilder } from "@/shared/utils/response-builder.util";
import getSchoolName from "@/shared/utils/get_school_name.util";

// ============================================================================
// SERVICE IMPORTS
// ============================================================================
import { s3UploadV3 } from "@/shared/services/aws-s3.service";
import {
  buildFinalResponseObject,
  getTopOptionsWeek6Q1,
  getTopOptionsWeek6Q2,
  getTotalPercentageWeek8Q1,
  getTotalPercentageWeek8Q2,
  getTotalPercentageWeek8Q6,
  totalResponseForWeek5Q1,
  totalResponseForWeek5Q2,
  totalResponseForWeek9Q7,
  Week6Q3Analysis,
  week9Q1Analysis,
  week9Q2Analysis,
  week9Q3Analysis,
} from "@/modules/report/grade9/services/chapter2.service";

// ============================================================================
// SWAGGER IMPORTS
// ============================================================================
import { Swagger } from "@/core/swagger/decorators";
import { SwaggerHelpers } from "@/core/swagger/helpers";

/**
 * Controller for generating comprehensive Chapter 2 survey reports
 *
 * This controller handles the entire process of generating a detailed report
 * for Grade 9 Chapter 2 surveys, including data retrieval, analysis, and PDF generation.
 */
export class Chapter2ReportController {
  /**
   * Main controller for generating comprehensive Chapter 2 survey reports
   *
   * @param req - Express request object
   * @param res - Express response object
   * @param next - Express next function for error handling
   * @returns Standardized JSON response with generated PDF URL or error details
   *
   * @description
   * This controller orchestrates the complete report generation pipeline:
   * 1. Executes all required database queries in parallel for optimal performance
   * 2. Processes survey data through specialized analysis functions for each week
   * 3. Consolidates results into a comprehensive data structure
   * 4. Generates PDF report using processed data
   */
  @Swagger({
    path: "/api/report/grade-9/chapter-2",
    method: "get",
    summary: "Generate Grade 9 Chapter 2 Report",
    description: "Generates a comprehensive report for Grade 9 Chapter 2 survey data",
    tags: ["Grade 9"],
    requiresAuth: true,
    parameters: [
      SwaggerHelpers.queryParam("school_id", "number", true, "ID of the school to filter data", {
        example: 1,
      }),
      SwaggerHelpers.queryParam("section", "string", false, "Section to filter data", {
        example: "A",
      }),
      SwaggerHelpers.queryParam(
        "teacher_name",
        "string",
        false,
        "Name of the teacher to filter data",
        {
          example: "John Doe",
        },
      ),
    ],
  })
  static async generateChapter2ReportController(
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    const startTime = Date.now();

    try {
      const school_id = Number(req.query.school_id as string) || 1;
      const section = (req.query.section as string) || null;
      const teacher_name = (req.query.teacher_name as string) || "LEEP TEACHER";

      // Execute all queries in parallel
      const [week5Query, week6Query, week8Query, week9Query] = await Promise.all([
        runQuery(week5, [school_id, section, section]),
        runQuery(week6, [school_id, section, section]),
        runQuery(week8, [school_id, section, section]),
        runQuery(week9, [school_id, section, section]),
      ]);

      const schoolName = await getSchoolName(school_id);

      // Process Week 5 Analysis
      const {
        weekFiveQ1OptionOne,
        weekFiveQ1OptionTwo,
        weekFiveQ1OptionThree,
        weekFiveQ1OptionFour,
        weekFiveQ1OptionFive,
      } = totalResponseForWeek5Q1(week5Query);
      const {
        weekFiveQ2OptionOne,
        weekFiveQ2OptionTwo,
        weekFiveQ2OptionThree,
        weekFiveQ2OptionFour,
        weekFiveQ2OptionFive,
      } = totalResponseForWeek5Q2(week5Query);

      // Process Week 6 Analysis
      const { weekSixQ1MostResponse, weekSixQ1MostResponsePercentage } =
        getTopOptionsWeek6Q1(week6Query);
      const { weekSixQ2MostResponse, weekSixQ2MostResponsePercentage } =
        getTopOptionsWeek6Q2(week6Query);
      const { uncommitted, notSure, committed } = Week6Q3Analysis(week6Query);

      // Process Week 8 Analysis
      const { weekEightQ1TotalPercentage } = getTotalPercentageWeek8Q1(week8Query);
      const { weekEightQ2TotalPercentage } = getTotalPercentageWeek8Q2(week8Query);
      const { weekEightQ6TotalPercentage } = getTotalPercentageWeek8Q6(week8Query);

      // Process Week 9 Analysis
      const { recommendationOne } = week9Q1Analysis(week9Query);
      const {
        weekNineQ2OptionOne,
        weekNineQ2OptionTwo,
        weekNineQ2OptionThree,
        weekNineQ2OptionFour,
        weekNineQ2OptionFive,
        recommendationTwo,
      } = week9Q2Analysis(week9Query);
      const { recommendationThree } = week9Q3Analysis(week9Query);
      const {
        weekNineQ7OptionOne,
        weekNineQ7OptionTwo,
        weekNineQ7OptionThree,
        weekNineQ7OptionFour,
        weekNineQ7OptionFive,
      } = totalResponseForWeek9Q7(week9Query);

      // Consolidate all analysis into a single object
      const consolidatedAnalysis = {
        week5: {
          weekFiveQ1OptionOne,
          weekFiveQ1OptionTwo,
          weekFiveQ1OptionThree,
          weekFiveQ1OptionFour,
          weekFiveQ1OptionFive,
          weekFiveQ2OptionOne,
          weekFiveQ2OptionTwo,
          weekFiveQ2OptionThree,
          weekFiveQ2OptionFour,
          weekFiveQ2OptionFive,
        },
        week6: {
          weekSixQ1MostResponse,
          weekSixQ1MostResponsePercentage,
          weekSixQ2MostResponse,
          weekSixQ2MostResponsePercentage,
          uncommitted,
          notSure,
          committed,
        },
        week8: {
          weekEightQ1TotalPercentage,
          weekEightQ2TotalPercentage,
          weekEightQ6TotalPercentage,
        },
        week9: {
          weekNineQ2OptionOne,
          weekNineQ2OptionTwo,
          weekNineQ2OptionThree,
          weekNineQ2OptionFour,
          weekNineQ2OptionFive,
          weekNineQ7OptionOne,
          weekNineQ7OptionTwo,
          weekNineQ7OptionThree,
          weekNineQ7OptionFour,
          weekNineQ7OptionFive,
          recommendationOne,
          recommendationTwo,
          recommendationThree,
        },
      };

      // Build final response
      const finalResponseData: IFinalResponseChapter2 = buildFinalResponseObject(
        consolidatedAnalysis,
        schoolName,
        section,
        teacher_name,
      );

      // Generate PDF report from processed data
      const sectionPart = section ? `section_${section}_` : "";
      const baseFileName = `grade_9_${sectionPart}chapter_2_${schoolName.replace(/\s+/g, "_")}_${Date.now()}`;

      const { buffer, fileSize, generationTime } = await PdfGeneratorService.generatePdf({
        htmlContent: chapterTwoDocumentGenerator(finalResponseData),
        fileName: baseFileName,
        saveToFile: false,
      });

      const folderName = `reports/school=${school_id}/grade=9${section ? `/section=${section}` : ""}/chapter=2`;
      const uploadResponse = await s3UploadV3(baseFileName, folderName, buffer);

      // Calculate processing time for performance monitoring
      const processingTime = Date.now() - startTime;

      // Prepare success response with generated file URL and metadata
      const successData: IReportGenerationSuccess = {
        fileUrl: uploadResponse.fileUrl,
        fileName: uploadResponse.fileName,
        schoolId: school_id,
        schoolName,
        grade: "9",
        section: section,
        chapter: "2",
        teacherName: teacher_name,
        generatedAt: new Date().toISOString(),
        reportType: "pdf",
        fileSize,
      };

      // Create dynamic success message based on whether section is provided
      const sectionMessage = section ? ` Section ${section}` : "";
      const successMessage = `Grade 9 Chapter 2${sectionMessage} report for ${schoolName} generated successfully`;

      const response = ApiResponseBuilder.success(successMessage, successData, {
        processingTime,
        pdfGenerationTime: generationTime,
        queryExecutionTime: processingTime - generationTime,
      });

      res.status(StatusCodes.OK).json(response);
    } catch (error) {
      next(error);
    }
  }
}

export const chapter2ReportController = Chapter2ReportController.generateChapter2ReportController;
