import { NextFunction, Request, Response } from "express";
import { StatusCodes } from "http-status-codes";

// ============================================================================
// TYPE IMPORTS
// ============================================================================
import { IFinalResponseChapter1 } from "../types";
import { IReportGenerationSuccess } from "../../types";
import {
  IAnalysisResult,
  IWeek1AnalysisResponse,
  IWeek2QuestionResponse,
  IWeek3QuestionResponse,
  IWeek4QuestionResponse,
} from "../types";

// ============================================================================
// QUERY IMPORTS
// ============================================================================
import {
  week1All,
  week1Filter,
  totalStudents,
  totalStudentsSurvey,
  week2,
  week3,
  week4,
} from "../queries";

// ============================================================================
// GENERATOR IMPORTS
// ============================================================================
import { chapterOneDocumentGenerator } from "../generators";
import { PdfGeneratorService } from "../../../../shared/services/pdf-generator.service";
import { MailService } from "../../../../shared/services/mail.service";

// ============================================================================
// UTILS IMPORTS
// ============================================================================
import { runQuery } from "../../../../core/database/query";
import { ApiResponseBuilder } from "../../../../shared/utils/response-builder.util";
import getSchoolName from "../../../../shared/utils/get_school_name.util";

// ============================================================================
// SERVICE IMPORTS
// ============================================================================
import { s3UploadV3 } from "../../../../shared/services/aws-s3.service";
import {
  buildFinalResponseObject,
  // week 1 specific
  processWeek1Analysis,
  // week 2 specific
  processWeek2Question2Responses,
  processWeek2Question5Responses,
  processWeek2Question7Responses,
  processWeek2Question8Responses,
  // week 3 specific
  processWeek3Question2Responses,
  processWeek3Question5Responses,
  processWeek3Question6Responses,
  // week 4 specific
  processWeek4Question1Analysis,
  processWeek4Question2Analysis,
  processWeek4Question3Analysis,
  processWeek4Question4Analysis,
  processWeek4Question10Responses,
  processWeek4Question8Responses,
  processWeek4Question9Responses,
} from "../services/chapter1.service";

// ============================================================================
// SWAGGER IMPORTS
// ============================================================================
import { Swagger } from "../../../../core/swagger/decorators";
import { SwaggerHelpers } from "../../../../core/swagger/helpers";

/**
 * Controller for generating comprehensive Chapter 1 survey reports
 *
 * This controller handles the entire process of generating a detailed report
 * for Grade 10 Chapter 1 surveys, including data retrieval, analysis, and PDF generation.
 */
export class Chapter1ReportController {
  /**
   * Main controller for generating comprehensive Chapter 1 survey reports
   *
   * @param req - Express request object
   * @param res - Express response object
   * @param next - Express next function for error handling
   * @returns Standardized JSON response with generated PDF URL or error details
   * @description
   * This controller orchestrates the complete report generation pipeline:
   * 1. Executes all required database queries in parallel for optimal performance
   * 2. Processes survey data through specialized analysis functions for each week
   * 3. Consolidates results into a comprehensive data structure
   * 4. Generates PDF report using processed data
   * 5. Uploads the generated PDF to S3 storage
   * 6. Returns a success response with the file URL and metadata
   */
  @Swagger({
    path: "/api/report/grade-10/chapter-1",
    method: "get",
    summary: "Generate Grade 10 Chapter 1 Report",
    description: "Generates a comprehensive report for Grade 10 Chapter 1 survey data",
    tags: ["Grade 10"],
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
  static async generateChapter1ReportController(
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    const startTime = Date.now();

    try {
      const school_id = Number(req.query.school_id as string) || 1;
      const section = (req.query.section as string) || null;
      const teacher_name = (req.query.teacher_name as string) || "LEEP TEACHER";

      const schoolName = await getSchoolName(school_id);

      const [
        week1QueryAll,
        week1FilterQuery,
        totalStudentsQuery,
        totalStudentsSurveyQuery,
        week2Query,
        week3Query,
        week4Query,
      ] = await Promise.all([
        runQuery(week1All, []),
        runQuery(week1Filter, [school_id, section, section]),
        runQuery(totalStudents, [school_id, section, section]),
        runQuery(totalStudentsSurvey, [school_id, section, section]),
        runQuery(week2, [school_id, section, section]),
        runQuery(week3, [school_id, section, section]),
        runQuery(week4, [school_id, section, section]),
      ]);

      // Process Week 1 comprehensive analysis
      const week1Analysis = processWeek1Analysis({
        week1QueryAll,
        week1FilterQuery,
        totalStudentsQuery,
        totalStudentsSurveyQuery,
      });

      // Process Week 2 analyses - building friendships
      const week2Q2Response = processWeek2Question2Responses(week2Query);
      const week2Q5Responses = processWeek2Question5Responses(week2Query);
      const week2Q7Responses = processWeek2Question7Responses(week2Query);
      const week2Q8Responses = processWeek2Question8Responses(week2Query);

      // Process Week 3 analyses - effective communication
      const week3Q2Analysis = processWeek3Question2Responses(week3Query);
      const week3Q5Analysis = processWeek3Question5Responses(week3Query);
      const week3Q6Analysis = processWeek3Question6Responses(week3Query);

      // Process Week 4 comprehensive analyses - time management and recommendations
      const week4Q1Analysis = processWeek4Question1Analysis(week4Query);
      const week4Q2Analysis = processWeek4Question2Analysis(week4Query);
      const week4Q3Analysis = processWeek4Question3Analysis(week4Query);
      const week4Q4Analysis = processWeek4Question4Analysis(week4Query);

      const week4Q8Analysis = processWeek4Question8Responses(week4Query);
      const week4Q9Analysis = processWeek4Question9Responses(week4Query);
      const week4Q10Analysis = processWeek4Question10Responses(week4Query);

      // Consolidate all analysis results into structured format
      const consolidatedAnalysis: IAnalysisResult = {
        week1: { ...week1Analysis } as IWeek1AnalysisResponse,
        week2: {
          ...week2Q2Response,
          ...week2Q5Responses,
          ...week2Q7Responses,
          ...week2Q8Responses,
        } as IWeek2QuestionResponse,
        week3: {
          ...week3Q2Analysis,
          ...week3Q5Analysis,
          ...week3Q6Analysis,
        } as IWeek3QuestionResponse,
        week4: {
          ...week4Q1Analysis,
          ...week4Q2Analysis,
          ...week4Q3Analysis,
          ...week4Q4Analysis,
          ...week4Q8Analysis,
          ...week4Q9Analysis,
          ...week4Q10Analysis,
        } as IWeek4QuestionResponse,
      };

      // Build final response object for PDF generation
      const finalResponseData: IFinalResponseChapter1 = buildFinalResponseObject(
        consolidatedAnalysis,
        schoolName,
        section,
        teacher_name,
      );

      // Generate PDF report from processed data
      const sectionPart = section ? `section_${section}_` : "";
      const baseFileName = `grade_10_${sectionPart}chapter_1_${schoolName.replace(/\s+/g, "_")}_${Date.now()}`;

      const { buffer, fileSize, generationTime } = await PdfGeneratorService.generatePdf({
        htmlContent: chapterOneDocumentGenerator(finalResponseData),
        fileName: baseFileName,
        saveToFile: false,
      });

      const folderName = `reports/school=${school_id}/grade=10${section ? `/section=${section}` : ""}/chapter=1`;
      const uploadResponse = await s3UploadV3(baseFileName, folderName, buffer);

      // Calculate processing time for performance monitoring
      const processingTime = Date.now() - startTime;

      // Prepare success response with generated file URL and metadata
      const successData: IReportGenerationSuccess = {
        fileUrl: uploadResponse.fileUrl,
        fileName: uploadResponse.fileName,
        schoolId: school_id,
        schoolName,
        grade: "10",
        section: section,
        chapter: "1",
        teacherName: teacher_name,
        generatedAt: new Date().toISOString(),
        reportType: "pdf",
        fileSize,
      };

      // Create dynamic success message based on whether section is provided
      const sectionMessage = section ? ` Section ${section}` : "";
      const successMessage = `Grade 10 Chapter 1${sectionMessage} report for ${schoolName} generated successfully`;

      await MailService.sendMail({
        to: teacher_name,
        template: "report_success",
        data: {
          school_name: schoolName,
          request: "success",
          url: successData.fileUrl,
        },
      });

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

export const chapter1ReportController = Chapter1ReportController.generateChapter1ReportController;
