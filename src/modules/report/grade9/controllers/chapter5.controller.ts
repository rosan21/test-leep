import { NextFunction, Request, Response } from "express";
import { StatusCodes } from "http-status-codes";

// ============================================================================
// TYPE IMPORTS
// ============================================================================
import { IReportGenerationSuccess } from "@/modules/report/types";
import {
  IFinalResponseChapter5,
  IConsolidatedAnalysisResultsChapter5,
} from "@/modules/report/grade9/types";

// ============================================================================
// QUERY IMPORTS
// ============================================================================
import { week18, week19, week20, week21 } from "@/modules/report/grade9/queries";

// ============================================================================
// GENERATOR IMPORTS
// ============================================================================
import { chapterFiveDocumentGenerator } from "@/modules/report/grade9/generators";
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
  totalResponseForWeek18Q1,
  totalResponseForWeek18Q2,
  totalResponseForWeek18Q5,
  totalResponseForWeek18Q7,
  totalResponseForWeek19Q1,
  totalResponseForWeek19Q2,
  totalResponseForWeek19Q6,
  totalResponseForWeek20Q1,
  totalResponseForWeek20Q5,
  totalResponseForWeek21Q1,
  week21Q2Analysis,
  week21Q3Analysis,
  week21Q4Analysis,
  buildFinalResponseObjectChapter5,
} from "@/modules/report/grade9/services/chapter5.service";

// ============================================================================
// SWAGGER IMPORTS
// ============================================================================
import { Swagger } from "@/core/swagger/decorators";
import { SwaggerHelpers } from "@/core/swagger/helpers";

export class Chapter5ReportController {
  @Swagger({
    path: "/api/report/grade-9/chapter-5",
    method: "get",
    summary: "Generate Grade 9 Chapter 5 Report",
    description: "Generates a comprehensive report for Grade 9 Chapter 5 survey data",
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
  static async generateChapter5ReportController(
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
      const [week18Query, week19Query, week20Query, week21Query] = await Promise.all([
        runQuery(week18, [school_id, section, section]),
        runQuery(week19, [school_id, section, section]),
        runQuery(week20, [school_id, section, section]),
        runQuery(week21, [school_id, section, section]),
      ]);

      const schoolName = await getSchoolName(school_id);

      // Process Week 18 Analysis
      const {
        weekEighteenQ1OptionOne,
        weekEighteenQ1OptionTwo,
        weekEighteenQ1OptionThree,
        weekEighteenQ1OptionFour,
        weekEighteenQ1OptionFive,
      } = totalResponseForWeek18Q1(week18Query);

      const {
        weekEighteenQ2OptionOne,
        weekEighteenQ2OptionTwo,
        weekEighteenQ2OptionThree,
        weekEighteenQ2OptionFour,
        weekEighteenQ2OptionFive,
      } = totalResponseForWeek18Q2(week18Query);

      const {
        weekEighteenQ5OptionOne,
        weekEighteenQ5OptionTwo,
        weekEighteenQ5OptionThree,
        weekEighteenQ5OptionFour,
        weekEighteenQ5OptionFive,
      } = totalResponseForWeek18Q5(week18Query);

      const {
        weekEighteenQ7OptionOne,
        weekEighteenQ7OptionTwo,
        weekEighteenQ7OptionThree,
        weekEighteenQ7OptionFour,
        weekEighteenQ7OptionFive,
      } = totalResponseForWeek18Q7(week18Query);

      // Process Week 19 Analysis
      const {
        weekNineteenQ1OptionOne,
        weekNineteenQ1OptionTwo,
        weekNineteenQ1OptionThree,
        weekNineteenQ1OptionFour,
        weekNineteenQ1OptionFive,
      } = totalResponseForWeek19Q1(week19Query);

      const {
        weekNineteenQ2OptionOne,
        weekNineteenQ2OptionTwo,
        weekNineteenQ2OptionThree,
        weekNineteenQ2OptionFour,
        weekNineteenQ2OptionFive,
      } = totalResponseForWeek19Q2(week19Query);

      const {
        weekNineteenQ6OptionOne,
        weekNineteenQ6OptionTwo,
        weekNineteenQ6OptionThree,
        weekNineteenQ6OptionFour,
        weekNineteenQ6OptionFive,
      } = totalResponseForWeek19Q6(week19Query);

      // Process Week 20 Analysis
      const {
        weekTwentyQ1OptionOne,
        weekTwentyQ1OptionTwo,
        weekTwentyQ1OptionThree,
        weekTwentyQ1OptionFour,
        weekTwentyQ1OptionFive,
      } = totalResponseForWeek20Q1(week20Query);

      const {
        weekTwentyQ5OptionOne,
        weekTwentyQ5OptionTwo,
        weekTwentyQ5OptionThree,
        weekTwentyQ5OptionFour,
        weekTwentyQ5OptionFive,
      } = totalResponseForWeek20Q5(week20Query);

      // Process Week 21 Analysis

      const {
        weekTwentyOneQ1OptionOne,
        weekTwentyOneQ1OptionTwo,
        weekTwentyOneQ1OptionThree,
        weekTwentyOneQ1OptionFour,
        weekTwentyOneQ1OptionFive,
        recommendationOne,
      } = totalResponseForWeek21Q1(week21Query);

      const { recommendationTwo } = week21Q2Analysis(week21Query);

      const { recommendationThree } = week21Q3Analysis(week21Query);

      const { recommendationFour } = week21Q4Analysis(week21Query);

      // Consolidate all analysis into a single object
      const consolidatedAnalysis: IConsolidatedAnalysisResultsChapter5 = {
        week18: {
          weekEighteenQ1OptionOne,
          weekEighteenQ1OptionTwo,
          weekEighteenQ1OptionThree,
          weekEighteenQ1OptionFour,
          weekEighteenQ1OptionFive,
          weekEighteenQ2OptionOne,
          weekEighteenQ2OptionTwo,
          weekEighteenQ2OptionThree,
          weekEighteenQ2OptionFour,
          weekEighteenQ2OptionFive,
          weekEighteenQ5OptionOne,
          weekEighteenQ5OptionTwo,
          weekEighteenQ5OptionThree,
          weekEighteenQ5OptionFour,
          weekEighteenQ5OptionFive,
          weekEighteenQ7OptionOne,
          weekEighteenQ7OptionTwo,
          weekEighteenQ7OptionThree,
          weekEighteenQ7OptionFour,
          weekEighteenQ7OptionFive,
        },
        week19: {
          weekNineteenQ1OptionOne,
          weekNineteenQ1OptionTwo,
          weekNineteenQ1OptionThree,
          weekNineteenQ1OptionFour,
          weekNineteenQ1OptionFive,
          weekNineteenQ2OptionOne,
          weekNineteenQ2OptionTwo,
          weekNineteenQ2OptionThree,
          weekNineteenQ2OptionFour,
          weekNineteenQ2OptionFive,
          weekNineteenQ6OptionOne,
          weekNineteenQ6OptionTwo,
          weekNineteenQ6OptionThree,
          weekNineteenQ6OptionFour,
          weekNineteenQ6OptionFive,
        },
        week20: {
          weekTwentyQ1OptionOne,
          weekTwentyQ1OptionTwo,
          weekTwentyQ1OptionThree,
          weekTwentyQ1OptionFour,
          weekTwentyQ1OptionFive,
          weekTwentyQ5OptionOne,
          weekTwentyQ5OptionTwo,
          weekTwentyQ5OptionThree,
          weekTwentyQ5OptionFour,
          weekTwentyQ5OptionFive,
        },
        week21: {
          weekTwentyOneQ1OptionOne,
          weekTwentyOneQ1OptionTwo,
          weekTwentyOneQ1OptionThree,
          weekTwentyOneQ1OptionFour,
          weekTwentyOneQ1OptionFive,
          recommendationOne,
          recommendationTwo,
          recommendationThree,
          recommendationFour,
        },
      };

      // Build final response object for PDF generation
      const finalResponseData: IFinalResponseChapter5 = buildFinalResponseObjectChapter5(
        consolidatedAnalysis,
        schoolName,
        section,
        teacher_name,
      );

      // Generate PDF report from processed data
      const sectionPart = section ? `section_${section}_` : "";
      const baseFileName = `grade_9_${sectionPart}chapter_5_${schoolName.replace(/\s+/g, "_")}_${Date.now()}`;

      const { buffer, fileSize, generationTime } = await PdfGeneratorService.generatePdf({
        htmlContent: chapterFiveDocumentGenerator(finalResponseData),
        fileName: baseFileName,
        saveToFile: false,
      });

      const folderName = `reports/school=${school_id}/grade=9${section ? `/section=${section}` : ""}/chapter=5`;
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
        chapter: "5",
        teacherName: teacher_name,
        generatedAt: new Date().toISOString(),
        reportType: "pdf",
        fileSize,
      };

      // Create dynamic success message based on whether section is provided
      const sectionMessage = section ? ` Section ${section}` : "";
      const successMessage = `Grade 9 Chapter 5${sectionMessage} report for ${schoolName} generated successfully`;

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

export const chapter5ReportController = Chapter5ReportController.generateChapter5ReportController;
