// import { NextFunction, Request, Response } from "express";
// import { StatusCodes } from "http-status-codes";

// // ============================================================================
// // TYPE IMPORTS
// // ============================================================================
// import { IFinalResponseChapter2 } from "../types";
// import { IReportGenerationSuccess } from "../../types";
// import {} from "../types";

// // ============================================================================
// // QUERY IMPORTS
// // ============================================================================
// import { week2 } from "../queries";

// // ============================================================================
// // GENERATOR IMPORTS
// // ============================================================================
// import { chapterTwoDocumentGenerator } from "../generators";
// import { PdfGeneratorService } from "../../../../shared/services/pdf-generator.service";

// // ============================================================================
// // UTILS IMPORTS
// // ============================================================================
// import { runQuery } from "../../../../core/database/query";
// import { ApiResponseBuilder } from "../../../../shared/utils/response-builder.util";
// import getSchoolName from "../../../../shared/utils/get_school_name.util";

// // ============================================================================
// // SERVICE IMPORTS
// // ============================================================================
// import { s3UploadV3 } from "../../../../shared/services/aws-s3.service";
// import { buildFinalResponseObject } from "../services/chapter2.service";

// // ============================================================================
// // SWAGGER IMPORTS
// // ============================================================================
// import { Swagger } from "../../../../core/swagger/decorators";
// import { SwaggerHelpers } from "../../../../core/swagger/helpers";

// /**
//  * Controller for generating comprehensive Chapter 2 survey reports
//  *
//  * This controller handles the entire process of generating a detailed report
//  * for Grade 6 Chapter 2 surveys, including data retrieval, analysis, and PDF generation.
//  */
// export class Chapter2ReportController {
//   /**
//    * Main controller for generating comprehensive Chapter 2 survey reports
//    *
//    * @param req - Express request object
//    * @param res - Express response object
//    * @param next - Express next function for error handling
//    * @returns Standardized JSON response with generated PDF URL or error details
//    * @description
//    * This controller orchestrates the complete report generation pipeline:
//    * 1. Executes all required database queries in parallel for optimal performance
//    * 2. Processes survey data through specialized analysis functions for each week
//    * 3. Consolidates results into a comprehensive data structure
//    * 4. Generates PDF report using processed data
//    * 5. Uploads the generated PDF to S3 storage
//    * 6. Returns a success response with the file URL and metadata
//    */
//   @Swagger({
//     path: "/api/report/grade-6/chapter-2",
//     method: "get",
//     summary: "Generate Grade 6 Chapter 2 Report",
//     description: "Generates a comprehensive report for Grade 6 Chapter 2 survey data",
//     tags: ["Grade 6"],
//     requiresAuth: true,
//     parameters: [
//       SwaggerHelpers.queryParam("school_id", "number", true, "ID of the school to filter data", {
//         example: 1,
//       }),
//       SwaggerHelpers.queryParam("section", "string", false, "Section to filter data", {
//         example: "A",
//       }),
//       SwaggerHelpers.queryParam("teacher_name", "string", false, "Name of the teacher to filter data", {
//         example: "John Doe",
//       }),
//     ],
//   })
//      example: 1,
//    }),
//    SwaggerHelpers.queryParam("section", "string", false, "Section to filter data", {
//      example: "A",
//    }),
//    SwaggerHelpers.queryParam("teacher_name", "string", false, "Name of the teacher to filter data", {
//      example: "John Doe",
//    }),
//  ],
//   })
//   static async generateChapter2ReportController(
//     req: Request,
//     res: Response,
//     next: NextFunction,
//   ): Promise<void> {
//     const startTime = Date.now();

//     try {
//       const school_id = Number(req.query.school_id as string) || 1;
//       const section = (req.query.section as string) || null;
//       const teacher_name = (req.query.teacher_name as string) || "LEEP TEACHER";

//       // Execute all database queries concurrently for optimal performance
//       // This parallel execution reduces total response time significantly
//       const [week2Query] = await Promise.all([runQuery(week2, [school_id, section, section])]);

//      const schoolName = await getSchoolName(school_id);

//       // Build final response object for PDF generation
//       const finalResponseData: IFinalResponseChapter2 = buildFinalResponseObject(
//         consolidatedAnalysis,
//         schoolName,
//         section,
//         teacher_name,
//       );

//       // Generate PDF report from processed data
//       const sectionPart = section ? `section_${section}_` : "";
//       const baseFileName = `grade_6_${sectionPart}chapter_1_${schoolName.replace(/\s+/g, "_")}_${Date.now()}`;

//       const { buffer, fileSize, generationTime } = await PdfGeneratorService.generatePdf({
//         htmlContent: chapterTwoDocumentGenerator(finalResponseData),
//         fileName: baseFileName,
//         saveToFile: false,
//       });

//       const folderName = `reports/school=${school_id}/grade=6${section ? `/section=${section}` : ""}/chapter=2`;
//       const uploadResponse = await s3UploadV3(baseFileName, folderName, buffer);

//       // Calculate processing time for performance monitoring
//       const processingTime = Date.now() - startTime;

//       // Prepare success response with generated file URL and metadata
//       const successData: IReportGenerationSuccess = {
//         fileUrl: uploadResponse.fileUrl,
//         fileName: uploadResponse.fileName,
//         schoolId: school_id,
//         schoolName,
//         grade: "6",
//         section: section,
//         chapter: "2",
//         teacherName: teacher_name,
//         generatedAt: new Date().toISOString(),
//         reportType: "pdf",
//         fileSize,
//       };

//       // Create dynamic success message based on whether section is provided
//       const sectionMessage = section ? ` Section ${section}` : "";
//       const successMessage = `Grade 6 Chapter 2${sectionMessage} report for ${schoolName} generated successfully`;

//       const response = ApiResponseBuilder.success(successMessage, successData, {
//         processingTime,
//         pdfGenerationTime: generationTime,
//         queryExecutionTime: processingTime - generationTime,
//       });

//       res.status(StatusCodes.OK).json(response);
//     } catch (error) {
//       next(error);
//     }
//   }
// }

// export const chapter2ReportController = Chapter2ReportController.generateChapter2ReportController;
