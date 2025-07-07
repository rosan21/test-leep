import { NextFunction, Request, Response } from "express";
import { StatusCodes } from "http-status-codes";

// ============================================================================
// TYPE IMPORTS
// ============================================================================
import { IReportGenerationSuccess } from "../../types";
import { IFinalResponseChapter4, IConsolidatedAnalysisResultsChapter4 } from "../types";

// ============================================================================
// QUERY IMPORTS
// ============================================================================
import { week15, week16, week17 } from "../queries";

// ============================================================================
// GENERATOR IMPORTS
// ============================================================================
import { chapterFourDocumentGenerator } from "../generators";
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
  totalResponseForWeek15Q1,
  totalResponseForWeek15Q5,
  totalResponseForWeek16Q1,
  totalResponseForWeek16Q2,
  totalResponseForWeek16Q6,
  week17Q1Analysis,
  week17Q2Analysis,
  week17Q3Analysis,
  week17Q5Analysis,
  totalResponseForWeek17Q6,
  buildFinalResponseObjectChapter4,
} from "../services/chapter4.service";

// ============================================================================
// SWAGGER IMPORTS
// ============================================================================
import { Swagger } from "../../../../core/swagger/decorators";
import { SwaggerHelpers } from "../../../../core/swagger/helpers";

export class Chapter4ReportController {
  @Swagger({
    path: "/api/report/grade-9/chapter-4",
    method: "get",
    summary: "Generate Grade 9 Chapter 4 Report",
    description: "Generates a comprehensive report for Grade 9 Chapter 4 survey data",
    tags: ["Report", "Grade 9", "Chapter 4"],
  })
  static async generateChapter4ReportController(
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    const startTime = Date.now();

    try {
      // TODO: Make dynamic from request
      const school_id = 1;

      // Execute all queries in parallel
      const [week15Query, week16Query, week17Query] = await Promise.all([
        runQuery(week15, [school_id]),
        runQuery(week16, [school_id]),
        runQuery(week17, [school_id]),
      ]);

      const schoolName = week15Query.length > 0 ? week15Query[0]["School Name"] : "Unknown";

      // Process Week 15 Analysis
      const {
        weekFifteenQ1OptionOne,
        weekFifteenQ1OptionTwo,
        weekFifteenQ1OptionThree,
        weekFifteenQ1OptionFour,
        weekFifteenQ1OptionFive,
      } = totalResponseForWeek15Q1(week15Query);

      const {
        weekFifteenQ5OptionOne,
        weekFifteenQ5OptionTwo,
        weekFifteenQ5OptionThree,
        weekFifteenQ5OptionFour,
        weekFifteenQ5OptionFive,
      } = totalResponseForWeek15Q5(week15Query);

      // Process Week 16 Analysis
      const {
        weekSixteenQ1OptionOne,
        weekSixteenQ1OptionTwo,
        weekSixteenQ1OptionThree,
        weekSixteenQ1OptionFour,
        weekSixteenQ1OptionFive,
      } = totalResponseForWeek16Q1(week16Query);

      const {
        weekSixteenQ2OptionOne,
        weekSixteenQ2OptionTwo,
        weekSixteenQ2OptionThree,
        weekSixteenQ2OptionFour,
        weekSixteenQ2OptionFive,
      } = totalResponseForWeek16Q2(week16Query);

      const {
        weekSixteenQ6OptionOne,
        weekSixteenQ6OptionTwo,
        weekSixteenQ6OptionThree,
        weekSixteenQ6OptionFour,
        weekSixteenQ6OptionFive,
      } = totalResponseForWeek16Q6(week16Query);

      // Process Week 17 Analysis
      const {
        weekSeventeenQ1OptionOne,
        weekSeventeenQ1OptionTwo,
        weekSeventeenQ1OptionThree,
        weekSeventeenQ1OptionFour,
        weekSeventeenQ1OptionFive,
        recommendationOne,
      } = week17Q1Analysis(week17Query);

      const { recommendationTwo } = week17Q2Analysis(week17Query);

      const {
        weekSeventeenQ3OptionOne,
        weekSeventeenQ3OptionTwo,
        weekSeventeenQ3OptionThree,
        weekSeventeenQ3OptionFour,
        weekSeventeenQ3OptionFive,
        recommendationThree,
      } = week17Q3Analysis(week17Query);

      const { recommendationFour } = week17Q5Analysis(week17Query);

      const {
        weekSeventeenQ6OptionOne,
        weekSeventeenQ6OptionTwo,
        weekSeventeenQ6OptionThree,
        weekSeventeenQ6OptionFour,
        weekSeventeenQ6OptionFive,
      } = totalResponseForWeek17Q6(week17Query);

      // Consolidate all analysis into a single object
      const consolidatedAnalysis: IConsolidatedAnalysisResultsChapter4 = {
        week15: {
          weekFifteenQ1OptionOne,
          weekFifteenQ1OptionTwo,
          weekFifteenQ1OptionThree,
          weekFifteenQ1OptionFour,
          weekFifteenQ1OptionFive,
          weekFifteenQ5OptionOne,
          weekFifteenQ5OptionTwo,
          weekFifteenQ5OptionThree,
          weekFifteenQ5OptionFour,
          weekFifteenQ5OptionFive,
        },
        week16: {
          weekSixteenQ1OptionOne,
          weekSixteenQ1OptionTwo,
          weekSixteenQ1OptionThree,
          weekSixteenQ1OptionFour,
          weekSixteenQ1OptionFive,
          weekSixteenQ2OptionOne,
          weekSixteenQ2OptionTwo,
          weekSixteenQ2OptionThree,
          weekSixteenQ2OptionFour,
          weekSixteenQ2OptionFive,
          weekSixteenQ6OptionOne,
          weekSixteenQ6OptionTwo,
          weekSixteenQ6OptionThree,
          weekSixteenQ6OptionFour,
          weekSixteenQ6OptionFive,
        },
        week17: {
          weekSeventeenQ1OptionOne,
          weekSeventeenQ1OptionTwo,
          weekSeventeenQ1OptionThree,
          weekSeventeenQ1OptionFour,
          weekSeventeenQ1OptionFive,
          weekSeventeenQ3OptionOne,
          weekSeventeenQ3OptionTwo,
          weekSeventeenQ3OptionThree,
          weekSeventeenQ3OptionFour,
          weekSeventeenQ3OptionFive,
          weekSeventeenQ6OptionOne,
          weekSeventeenQ6OptionTwo,
          weekSeventeenQ6OptionThree,
          weekSeventeenQ6OptionFour,
          weekSeventeenQ6OptionFive,
          recommendationOne,
          recommendationTwo,
          recommendationThree,
          recommendationFour,
        },
      };

      // Build final response
      const finalResponseData: IFinalResponseChapter4 = buildFinalResponseObjectChapter4(
        consolidatedAnalysis,
        schoolName,
      );

      // Generate PDF report from processed data
      const { buffer: pdfBuffer } = await PdfGeneratorService.generatePdf({
        htmlContent: chapterFourDocumentGenerator(finalResponseData),
        fileName: `chapter_4_${schoolName.replace(/\s+/g, "_")}_${Date.now()}`,
        saveToFile: false,
      });

      // Upload to S3
      const fileName = `reports/chapter_4_${school_id}_${Date.now()}.pdf`;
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
        reportType: "chapter_4",
        fileSize: pdfBuffer.length,
      };

      const response = ApiResponseBuilder.success(
        "Grade 9 Chapter 4 report generated successfully",
        successData,
        { processingTime },
      );

      res.status(StatusCodes.OK).json(response);
    } catch (error) {
      next(error);
    }
  }
}

export const chapter4ReportController = Chapter4ReportController.generateChapter4ReportController;
