import fs from "fs";
import { StatusCodes } from "http-status-codes";
import { Request, Response, NextFunction } from "express";

// ============================================================================
// TYPES IMPORTS
// ============================================================================
import { IReportGenerationSuccess } from "../../report/types";

// ============================================================================
// QUERY IMPORTS
// ============================================================================
import nineBox from "../queries/ninebox.query";

// ============================================================================
// GENERATOR IMPORTS
// ============================================================================
import { chapterOneNineBoxGenerator } from "../generators/chapter1-ninebox-generator";
import { PdfGeneratorService } from "../../../shared/services/pdf-generator.service";

// ============================================================================
// SERVICE IMPORTS
// ============================================================================
import { NineBoxService } from "../services/ninebox.service";

// ============================================================================
// UTILS IMPORTS
// ============================================================================
import { runQuery } from "../../../core/database/query";
import { ApiResponseBuilder } from "../../../shared/utils/response-builder.util";
import { Swagger } from "../../../core/swagger/decorators";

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
    path: "/api/ninebox/chapter-1",
    method: "get",
    summary: "Generate Chapter 1 Nine-Box Report",
    description: "Generates a nine-box report for Chapter 1 based on school data.",
    tags: ["NineBox", "Report"],
  })
  static async createNineBoxReport(req: Request, res: Response, next: NextFunction): Promise<void> {
    const startTime = Date.now();
    try {
      // TODO: Replace with actual school ID from request and then get school name
      const school_id = 1;

      const schoolName = "Sunrise High School";
      const [nineBoxQuery] = await Promise.all([runQuery(nineBox, [schoolName])]);

      const result = await NineBoxService.processCoordinates(nineBoxQuery);

      const { buffer: pdfBuffer } = await PdfGeneratorService.generatePdf({
        htmlContent: chapterOneNineBoxGenerator({ result }),
        fileName: "chapter_1_leep_data_report",
        saveToFile: false,
      });

      const outputFile = fs.readFileSync("output.pdf");
      res.setHeader("Content-Type", "application/pdf");
      res.setHeader("Content-Disposition", "attachment; filename=output.pdf");

      const processingTime = Date.now() - startTime;

      const successData: IReportGenerationSuccess = {
        fileUrl: outputFile.toString("base64"),
        schoolName,
        schoolId: school_id,
        grade: "9",
        generatedAt: new Date().toISOString(),
        reportType: "NineBox",
        fileSize: pdfBuffer.length,
        //TODO
        fileName: "report.pdf",      
        section: "A",                
        teacherName: "Mr. Smith",
      };

      const response = ApiResponseBuilder.success(
        "Nine-box report generated successfully",
        successData,
        { processingTime },
      );

      res.status(StatusCodes.OK).json(response);
    } catch (error) {
      next(error);
    }
  }
}

export const nineBoxReportController = NineBoxReportController.createNineBoxReport;
