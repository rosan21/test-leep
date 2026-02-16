import { NextFunction, Request, Response } from "express";
import { StatusCodes } from "http-status-codes";

// ============================================================================
// TYPE IMPORTS
// ============================================================================
import { IFinalResponseChapter3 } from "@/modules/report/grade9/types";
import { IReportGenerationSuccess } from "@/modules/report/types";

// ============================================================================
// QUERY IMPORTS
// ============================================================================
import { week10and11, week12, week13and14 } from "@/modules/report/grade9/queries";

// ============================================================================
// GENERATOR IMPORTS
// ============================================================================
import { chapterThreeDocumentGenerator } from "@/modules/report/grade9/generators";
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
  buildFinalResponseObjectChapter3,
  totalResponseForWeek10and11Q1,
  totalResponseForWeek10and11Q2,
  totalResponseForWeek10and11Q6,
  totalResponseForWeek12Q1,
  totalResponseForWeek12Q5,
  week13and14Q1Analysis,
  week13and14Q2Analysis,
  week13and14Q3Analysis,
  totalResponseForWeek13and14Q8,
} from "@/modules/report/grade9/services/chapter3.service";

// ============================================================================
// SWAGGER IMPORTS
// ============================================================================
import { Swagger } from "@/core/swagger/decorators";
import { SwaggerHelpers } from "@/core/swagger/helpers";

/**
 * Controller for generating comprehensive Chapter 3 survey reports
 *
 * This controller handles the entire process of generating a detailed report
 * for Grade 9 Chapter 3 surveys, including data retrieval, analysis, and PDF generation.
 */
export class Chapter3ReportController {
  /**
   * Main controller for generating comprehensive Chapter 3 survey reports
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
    path: "/api/report/grade-9/chapter-3",
    method: "get",
    summary: "Generate Grade 9 Chapter 3 Report",
    description: "Generates a comprehensive report for Grade 9 Chapter 3 survey data",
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
  static async generateChapter3ReportController(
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
      const [week10and11Query, week12Query, week13and14Query] = await Promise.all([
        runQuery(week10and11, [school_id, section, section]),
        runQuery(week12, [school_id, section, section]),
        runQuery(week13and14, [school_id, section, section]),
      ]);

      const schoolName = await getSchoolName(school_id);

      // Process Week 10&11 Analysis
      const {
        weekTenAndElevenQ1OptionOne,
        weekTenAndElevenQ1OptionTwo,
        weekTenAndElevenQ1OptionThree,
        weekTenAndElevenQ1OptionFour,
        weekTenAndElevenQ1OptionFive,
      } = totalResponseForWeek10and11Q1(week10and11Query);

      const {
        weekTenAndElevenQ2OptionOne,
        weekTenAndElevenQ2OptionTwo,
        weekTenAndElevenQ2OptionThree,
        weekTenAndElevenQ2OptionFour,
        weekTenAndElevenQ2OptionFive,
      } = totalResponseForWeek10and11Q2(week10and11Query);

      const {
        weekTenAndElevenQ6OptionOne,
        weekTenAndElevenQ6OptionTwo,
        weekTenAndElevenQ6OptionThree,
        weekTenAndElevenQ6OptionFour,
        weekTenAndElevenQ6OptionFive,
      } = totalResponseForWeek10and11Q6(week10and11Query);

      // Process Week 12 Analysis
      const {
        weekTwelveQ1OptionOne,
        weekTwelveQ1OptionTwo,
        weekTwelveQ1OptionThree,
        weekTwelveQ1OptionFour,
        weekTwelveQ1OptionFive,
      } = totalResponseForWeek12Q1(week12Query);

      const {
        weekTwelveQ5OptionOne,
        weekTwelveQ5OptionTwo,
        weekTwelveQ5OptionThree,
        weekTwelveQ5OptionFour,
        weekTwelveQ5OptionFive,
      } = totalResponseForWeek12Q5(week12Query);

      // Process Week 13&14 Analysis
      const {
        weekThirteenAndFourteenQ1OptionOne,
        weekThirteenAndFourteenQ1OptionTwo,
        weekThirteenAndFourteenQ1OptionThree,
        weekThirteenAndFourteenQ1OptionFour,
        weekThirteenAndFourteenQ1OptionFive,
        recommendationOne,
      } = week13and14Q1Analysis(week13and14Query);

      const {
        weekThirteenAndFourteenQ2OptionOne,
        weekThirteenAndFourteenQ2OptionTwo,
        weekThirteenAndFourteenQ2OptionThree,
        weekThirteenAndFourteenQ2OptionFour,
        weekThirteenAndFourteenQ2OptionFive,
        recommendationTwo,
      } = week13and14Q2Analysis(week13and14Query);

      const {
        weekThirteenAndFourteenQ3OptionOne,
        weekThirteenAndFourteenQ3OptionTwo,
        weekThirteenAndFourteenQ3OptionThree,
        weekThirteenAndFourteenQ3OptionFour,
        weekThirteenAndFourteenQ3OptionFive,
        recommendationThree,
      } = week13and14Q3Analysis(week13and14Query);

      const {
        weekThirteenAndFourteenQ8OptionOne,
        weekThirteenAndFourteenQ8OptionTwo,
        weekThirteenAndFourteenQ8OptionThree,
        weekThirteenAndFourteenQ8OptionFour,
        weekThirteenAndFourteenQ8OptionFive,
      } = totalResponseForWeek13and14Q8(week13and14Query);

      // Consolidate all analysis into a single object
      const consolidatedAnalysis = {
        week10and11: {
          weekTenAndElevenQ1OptionOne,
          weekTenAndElevenQ1OptionTwo,
          weekTenAndElevenQ1OptionThree,
          weekTenAndElevenQ1OptionFour,
          weekTenAndElevenQ1OptionFive,
          weekTenAndElevenQ2OptionOne,
          weekTenAndElevenQ2OptionTwo,
          weekTenAndElevenQ2OptionThree,
          weekTenAndElevenQ2OptionFour,
          weekTenAndElevenQ2OptionFive,
          weekTenAndElevenQ6OptionOne,
          weekTenAndElevenQ6OptionTwo,
          weekTenAndElevenQ6OptionThree,
          weekTenAndElevenQ6OptionFour,
          weekTenAndElevenQ6OptionFive,
        },
        week12: {
          weekTwelveQ1OptionOne,
          weekTwelveQ1OptionTwo,
          weekTwelveQ1OptionThree,
          weekTwelveQ1OptionFour,
          weekTwelveQ1OptionFive,
          weekTwelveQ5OptionOne,
          weekTwelveQ5OptionTwo,
          weekTwelveQ5OptionThree,
          weekTwelveQ5OptionFour,
          weekTwelveQ5OptionFive,
        },
        week13and14: {
          weekThirteenAndFourteenQ1OptionOne,
          weekThirteenAndFourteenQ1OptionTwo,
          weekThirteenAndFourteenQ1OptionThree,
          weekThirteenAndFourteenQ1OptionFour,
          weekThirteenAndFourteenQ1OptionFive,
          weekThirteenAndFourteenQ2OptionOne,
          weekThirteenAndFourteenQ2OptionTwo,
          weekThirteenAndFourteenQ2OptionThree,
          weekThirteenAndFourteenQ2OptionFour,
          weekThirteenAndFourteenQ2OptionFive,
          weekThirteenAndFourteenQ3OptionOne,
          weekThirteenAndFourteenQ3OptionTwo,
          weekThirteenAndFourteenQ3OptionThree,
          weekThirteenAndFourteenQ3OptionFour,
          weekThirteenAndFourteenQ3OptionFive,
          weekThirteenAndFourteenQ8OptionOne,
          weekThirteenAndFourteenQ8OptionTwo,
          weekThirteenAndFourteenQ8OptionThree,
          weekThirteenAndFourteenQ8OptionFour,
          weekThirteenAndFourteenQ8OptionFive,
          recommendationOne,
          recommendationTwo,
          recommendationThree,
        },
      };

      // Build final response
      const finalResponseData: IFinalResponseChapter3 = buildFinalResponseObjectChapter3(
        consolidatedAnalysis,
        schoolName,
        section,
        teacher_name,
      );

      // Generate PDF report from processed data
      const sectionPart = section ? `section_${section}_` : "";
      const baseFileName = `grade_9_${sectionPart}chapter_3_${schoolName.replace(/\s+/g, "_")}_${Date.now()}`;

      const { buffer, fileSize, generationTime } = await PdfGeneratorService.generatePdf({
        htmlContent: chapterThreeDocumentGenerator(finalResponseData),
        fileName: baseFileName,
        saveToFile: false,
      });

      const folderName = `reports/school=${school_id}/grade=9${section ? `/section=${section}` : ""}/chapter=3`;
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
        chapter: "3",
        teacherName: teacher_name,
        generatedAt: new Date().toISOString(),
        reportType: "pdf",
        fileSize,
      };

      // Create dynamic success message based on whether section is provided
      const sectionMessage = section ? ` Section ${section}` : "";
      const successMessage = `Grade 9 Chapter 3${sectionMessage} report for ${schoolName} generated successfully`;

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

export const chapter3ReportController = Chapter3ReportController.generateChapter3ReportController;
