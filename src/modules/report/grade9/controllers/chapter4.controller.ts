import { NextFunction, Request, Response } from "express";
import { StatusCodes } from "http-status-codes";

// ============================================================================
// TYPE IMPORTS
// ============================================================================
import { IReportGenerationSuccess } from "@/modules/report/types";
import {
  IFinalResponseChapter4,
  IConsolidatedAnalysisResultsChapter4,
} from "@/modules/report/grade9/types";

// ============================================================================
// QUERY IMPORTS
// ============================================================================
import { week15, week16, week17 } from "@/modules/report/grade9/queries";

// ============================================================================
// GENERATOR IMPORTS
// ============================================================================
import { chapterFourDocumentGenerator } from "@/modules/report/grade9/generators";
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
} from "@/modules/report/grade9/services/chapter4.service";

// ============================================================================
// SWAGGER IMPORTS
// ============================================================================
import { Swagger } from "@/core/swagger/decorators";
import { SwaggerHelpers } from "@/core/swagger/helpers";

export class Chapter4ReportController {
  @Swagger({
    path: "/api/report/grade-9/chapter-4",
    method: "get",
    summary: "Generate Grade 9 Chapter 4 Report",
    description: "Generates a comprehensive report for Grade 9 Chapter 4 survey data",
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
  static async generateChapter4ReportController(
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
      const [week15Query, week16Query, week17Query] = await Promise.all([
        runQuery(week15, [school_id, section, section]),
        runQuery(week16, [school_id, section, section]),
        runQuery(week17, [school_id, section, section]),
      ]);

      const schoolName = await getSchoolName(school_id);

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

      // Build final response object for PDF generation
      const finalResponseData: IFinalResponseChapter4 = buildFinalResponseObjectChapter4(
        consolidatedAnalysis,
        schoolName,
        section,
        teacher_name,
      );

      // Generate PDF report from processed data
      const sectionPart = section ? `section_${section}_` : "";
      const baseFileName = `grade_9_${sectionPart}chapter_4_${schoolName.replace(/\s+/g, "_")}_${Date.now()}`;

      const { buffer, fileSize, generationTime } = await PdfGeneratorService.generatePdf({
        htmlContent: chapterFourDocumentGenerator(finalResponseData),
        fileName: baseFileName,
        saveToFile: false,
      });

      const folderName = `reports/school=${school_id}/grade=9${section ? `/section=${section}` : ""}/chapter=4`;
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
        chapter: "4",
        teacherName: teacher_name,
        generatedAt: new Date().toISOString(),
        reportType: "pdf",
        fileSize,
      };

      // Create dynamic success message based on whether section is provided
      const sectionMessage = section ? ` Section ${section}` : "";
      const successMessage = `Grade 9 Chapter 4${sectionMessage} report for ${schoolName} generated successfully`;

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

export const chapter4ReportController = Chapter4ReportController.generateChapter4ReportController;
