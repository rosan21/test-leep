import { StatusCodes } from "http-status-codes";
import { Request, Response, NextFunction } from "express";

import {
  INineboxGenerationSuccess,
  UserResponse,
  CoordinatesMap,
  IFinalResponseNinebox,
} from "@/modules/ninebox/types";

import { nineBoxGenerator } from "@/modules/ninebox/grade9/generators/ninebox-generator";
import { PdfGeneratorService } from "@/shared/services/pdf-generator.service";

import { s3UploadV3 } from "@/shared/services/aws-s3.service";
import {
  processCoordinates,
  buildNineboxFinalResponseObject,
  executeNineBoxQuery,
  fetchPastCoordinates,
  saveCurrentCoordinates,
} from "@/modules/ninebox/grade9/services/ninebox.service";

import { ApiResponseBuilder } from "@/shared/utils/response-builder.util";
import { queueReportRequest } from "@/shared/services/report-queue.service";
import getSchoolName from "@/shared/utils/get_school_name.util";

import getSectionName from "@/shared/utils/get_section_name.util";
import { Swagger } from "@/core/swagger/decorators";
import { SwaggerHelpers } from "@/core/swagger/helpers";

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
    parameters: [
      SwaggerHelpers.queryParam("school_id", "number", true, "ID of the school", {
        example: 57,
      }),
      SwaggerHelpers.queryParam("section", "string", false, "Section identifier", {
        example: "901",
      }),
      SwaggerHelpers.queryParam("teacher_name", "string", false, "Teacher name", {
        example: "Andrew",
      }),
      SwaggerHelpers.queryParam(
        "chapters",
        "string",
        false,
        "Chapter list as comma-separated values or a single number",
        {
          example: "1,2,3",
        },
      ),
    ],
    responses: [
      SwaggerHelpers.response(200, "Nine-box report generated successfully"),
      SwaggerHelpers.response(400, "Invalid query parameters"),
      ...SwaggerHelpers.authResponses(),
      SwaggerHelpers.response(500, "Internal server error"),
    ],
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
          if (req.query.chapters.includes(",")) {
            chapters = req.query.chapters
              .split(",")
              .map((chapter) => {
                const num = Number(chapter.trim());
                return isNaN(num) ? null : num;
              })
              .filter((num): num is number => num !== null);
          } else {
            const num = Number(req.query.chapters);
            if (!isNaN(num)) {
              chapters = [num];
            }
          }
        }
      }

      const schoolName = await getSchoolName(school_id);
      const grade = "9";
      const sectionName = section ? await getSectionName(Number(section)) : null;

      const nineBoxQuery: UserResponse[] = await executeNineBoxQuery(chapters, school_id, section);

      const pastCoordinates = await fetchPastCoordinates(school_id, grade);
      const processedCoordinates: CoordinatesMap = await processCoordinates(
        nineBoxQuery,
        pastCoordinates,
      );

      await saveCurrentCoordinates(nineBoxQuery, school_id, grade);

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

export const nineBoxReportControllerSync = NineBoxReportController.createNineBoxReport;

/**

 * nineBoxReportController - Express request handler.

 *

 * Handles the incoming HTTP request and returns a JSON response.

 *

 * @param {Request} req - The Express request object.

 * @param {Response} res - The Express response object.

 * @param {NextFunction} next - The next middleware function.

 * @returns {Promise<void>} A promise that resolves when the response is sent.

 */

export const nineBoxReportController = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  await queueReportRequest(req, res, next, {
    jobType: "ninebox_report",
    reportIdentity: "ninebox.grade9",
    grade: "9",
    successMessage: "Nine-box report queued",
  });
};
