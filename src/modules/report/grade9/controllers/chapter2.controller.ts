import { NextFunction, Request, Response } from "express";

// ============================================================================
// TYPE IMPORTS
// ============================================================================
import { IFinalResponseChapter2 } from "../types";
import { IReportGenerationSuccess } from "../../types";

// ============================================================================
// QUERY IMPORTS
// ============================================================================
import week5 from "../queries/week5";
import week6 from "../queries/week6";
import week8 from "../queries/week8";
import week9 from "../queries/week9";

// ============================================================================
// GENERATOR IMPORTS
// ============================================================================
import { chapterTwoDocumentGenerator } from "../generators/chapter2-report-generator";
import { PdfGeneratorService } from "../../../../shared/services/pdf-generator.service";

// ============================================================================
// UTILS IMPORTS
// ============================================================================
import { runQuery } from "../../../../core/database/query";
import { ApiResponseBuilder } from "../../../../shared/utils/response-builder.util";

// ============================================================================
// SERVICE IMPORTS
// ============================================================================
import { s3UploadV3 } from "../../../../shared/services/aws-s3.service";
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
} from "../services/chapter2.service";

// ============================================================================
// SWAGGER IMPORTS
// ============================================================================
import { Swagger } from "../../../../core/swagger/decorators";
import { SwaggerHelpers } from "../../../../core/swagger/helpers";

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
    path: "/api/report/grade9/chapter-2",
    method: "get",
    summary: "Generate Grade 9 Chapter 2 Report",
    description: "Generates a comprehensive report for Grade 9 Chapter 2 survey data",
    tags: ["Report", "Grade 9", "Chapter 2"],
  })
  static async generateChapter2ReportController(
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    const startTime = Date.now();

    try {
      // TODO: Make dynamic from request
      const school_id = 1;

      // Execute all queries in parallel
      const [week5Query, week6Query, week8Query, week9Query] = await Promise.all([
        runQuery(week5, [school_id]),
        runQuery(week6, [school_id]),
        runQuery(week8, [school_id]),
        runQuery(week9, [school_id]),
      ]);

      const schoolName = week5Query.length > 0 ? week5Query[0]["School Name"] : "Unknown";
      const year = new Date().getFullYear();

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
      );

      // Generate PDF report from processed data
      const { buffer: pdfBuffer } = await PdfGeneratorService.generatePdf({
        htmlContent: chapterTwoDocumentGenerator(finalResponseData),
        fileName: `chapter_2_${schoolName.replace(/\s+/g, "_")}_${Date.now()}`,
        saveToFile: false,
      });

      // Upload to S3
      const fileName = `reports/chapter_2_${school_id}_${Date.now()}.pdf`;
      const uploadResponse = await s3UploadV3(fileName, "report_pdf", pdfBuffer);

      // Calculate processing time
      const processingTime = Date.now() - startTime;

      // Prepare success response
      const successData: IReportGenerationSuccess = {
        fileUrl: uploadResponse.fileUrl,
        schoolName,
        schoolId: school_id,
        grade: "9",
        generatedAt: new Date().toISOString(),
        reportType: "chapter_2",
        fileSize: pdfBuffer.length,
      };

      const response = ApiResponseBuilder.success(
        "Grade 9 Chapter 2 report generated successfully",
        successData,
        { processingTime },
      );

      res.status(200).json(response);
    } catch (error) {
      next(error);
    }
  }
}

export const chapter2ReportController = Chapter2ReportController.generateChapter2ReportController;
