import { NextFunction, Request, Response } from "express";
import { StatusCodes } from "http-status-codes";

import { IFinalResponseChapter1 } from "@/modules/report/grade9/types";
import { IReportGenerationSuccess } from "@/modules/report/types";

import { chapterOneDocumentGenerator } from "@/modules/report/grade9/generators";
import { PdfGeneratorService } from "@/shared/services/pdf-generator.service";

import { ApiResponseBuilder } from "@/shared/utils/response-builder.util";
import getSchoolName from "@/shared/utils/get_school_name.util";

import { s3UploadV3 } from "@/shared/services/aws-s3.service";
import {
  fetchChapter1QueryData,
  buildFinalResponseObject,
  getTopTwoOptionsWeek2Q1,
  getTopTwoOptionsWeek2Q2,
  processWeek1Analysis,
  processWeek2Question6Responses,
  processWeek2Question7Responses,
  processWeek4Question1Analysis,
  processWeek4Question2Analysis,
  processWeek4Question3Analysis,
  processWeek4Question4Analysis,
  processWeek4Question5Analysis,
} from "@/modules/report/grade9/services/chapter1.service";

import { Swagger } from "@/core/swagger/decorators";
import { SwaggerHelpers } from "@/core/swagger/helpers";
import { queueReportRequest } from "@/shared/services/report-queue.service";

/**
 * Controller for generating comprehensive Chapter 1 survey reports
 *
 * This controller handles the entire process of generating a detailed report
 * for Grade 9 Chapter 1 surveys, including data retrieval, analysis, and PDF generation.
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
    path: "/api/report/grade-9/chapter-1",
    method: "get",
    summary: "Generate Grade 9 Chapter 1 Report",
    description: "Generates a comprehensive report for Grade 9 Chapter 1 survey data",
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
    responses: [
      SwaggerHelpers.response(200, "Grade 9 Chapter 1 report generated successfully"),
      SwaggerHelpers.response(400, "Invalid query parameters"),
      ...SwaggerHelpers.authResponses(),
      SwaggerHelpers.response(500, "Internal server error"),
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

      const {
        week1QueryAll,
        week1FilterQuery,
        totalStudentsQuery,
        totalStudentsSurveyQuery,
        week2Query,
        week4Query,
      } = await fetchChapter1QueryData(school_id, section);

      const schoolName = await getSchoolName(school_id);

      const week1Analysis = processWeek1Analysis({
        week1QueryAll,
        week1FilterQuery,
        totalStudentsQuery,
        totalStudentsSurveyQuery,
      });

      const week2TopCheers = getTopTwoOptionsWeek2Q1(week2Query);
      const week2TopFears = getTopTwoOptionsWeek2Q2(week2Query);
      const week2Q6Responses = processWeek2Question6Responses(week2Query);
      const week2Q7Responses = processWeek2Question7Responses(week2Query);

      const week4Q1Analysis = processWeek4Question1Analysis(week4Query);
      const week4Q2Analysis = processWeek4Question2Analysis(week4Query);
      const week4Q3Analysis = processWeek4Question3Analysis(week4Query);
      const week4Q4Analysis = processWeek4Question4Analysis(week4Query);
      const week4Q5Analysis = processWeek4Question5Analysis(week4Query);

      const consolidatedAnalysis = {
        week1: week1Analysis,
        week2: {
          ...week2TopCheers,
          ...week2TopFears,
          ...week2Q6Responses,
          ...week2Q7Responses,
        },
        week4: {
          ...week4Q1Analysis,
          ...week4Q2Analysis,
          ...week4Q3Analysis,
          ...week4Q4Analysis,
          ...week4Q5Analysis,
        },
      };

      const finalResponseData: IFinalResponseChapter1 = buildFinalResponseObject(
        consolidatedAnalysis,
        schoolName,
        section,
        teacher_name,
      );

      const sectionPart = section ? `section_${section}_` : "";
      const baseFileName = `grade_9_${sectionPart}chapter_1_${schoolName.replace(/\s+/g, "_")}_${Date.now()}`;

      const { buffer, fileSize, generationTime } = await PdfGeneratorService.generatePdf({
        htmlContent: chapterOneDocumentGenerator(finalResponseData),
        fileName: baseFileName,
        saveToFile: false,
      });

      const folderName = `reports/school=${school_id}/grade=9${section ? `/section=${section}` : ""}/chapter=1`;
      const uploadResponse = await s3UploadV3(baseFileName, folderName, buffer);

      const processingTime = Date.now() - startTime;

      const successData: IReportGenerationSuccess = {
        fileUrl: uploadResponse.fileUrl,
        fileName: uploadResponse.fileName,
        schoolId: school_id,
        schoolName,
        grade: "9",
        section: section,
        chapter: "1",
        teacherName: teacher_name,
        generatedAt: new Date().toISOString(),
        reportType: "pdf",
        fileSize,
      };

      const sectionMessage = section ? ` Section ${section}` : "";
      const successMessage = `Grade 9 Chapter 1${sectionMessage} report for ${schoolName} generated successfully`;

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

export const chapter1ReportControllerSync =
  Chapter1ReportController.generateChapter1ReportController;

/**

 * chapter1ReportController - Express request handler.

 *

 * Handles the incoming HTTP request and returns a JSON response.

 *

 * @param {Request} req - The Express request object.

 * @param {Response} res - The Express response object.

 * @param {NextFunction} next - The next middleware function.

 * @returns {Promise<void>} A promise that resolves when the response is sent.

 */

export const chapter1ReportController = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  await queueReportRequest(req, res, next, {
    jobType: "grade_report",
    reportIdentity: "grade9.chapter1",
    grade: "9",
    successMessage: "Grade 9 Chapter 1 report queued",
  });
};
