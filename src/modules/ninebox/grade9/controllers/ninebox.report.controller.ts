// import fs from "fs";
// import { StatusCodes } from "http-status-codes";
// import { Request, Response, NextFunction } from "express";

// // ============================================================================
// // TYPES IMPORTS
// // ============================================================================
// import { IReportGenerationSuccess } from "../../../report/types";

// // ============================================================================
// // QUERY IMPORTS
// // ============================================================================
// import { generateNineBoxQuery } from "../queries/ninebox.query";

// // ============================================================================
// // GENERATOR IMPORTS
// // ============================================================================
// import { chapterOneNineBoxGenerator } from "../generators/chapter1-ninebox-generator";
// import { PdfGeneratorService } from "../../../../shared/services/pdf-generator.service";

// // ============================================================================
// // SERVICE IMPORTS
// // ============================================================================
// import { NineBoxService } from "../services/ninebox.service";

// // ============================================================================
// // UTILS IMPORTS
// // ============================================================================
// import { runQuery } from "../../../../core/database/query";
// import { ApiResponseBuilder } from "../../../../shared/utils/response-builder.util";
// import getSchoolName from "../../../../shared/utils/get_school_name.util";

// // ============================================================================
// // SWAGGER IMPORTS
// // ============================================================================
// import { Swagger } from "../../../../core/swagger/decorators";

// /**
//  * Controller for generating the nine-box report.
//  * This controller handles the logic for fetching data, processing it,
//  * and generating a PDF report for the nine-box analysis.
//  */
// export class NineBoxReportController {
//   /**
//    * Main controller for generating the nine-box report.
//    *
//    * @param req - Express request object
//    * @param res - Express response object
//    * @param next - Express next function
//    * @returns {Promise<void>}
//    * @description
//    * This controller orchestrates the generation of the nine-box report:
//    * 1. Executes the nine-box query to fetch data for a specific school.
//    * 2. Processes the coordinates from the query result.
//    * 3. Generates a PDF report using the processed data.
//    * 4. Sends the generated PDF as a response to the client.
//    */
//   @Swagger({
//     path: "/api/ninebox/grade-9",
//     method: "get",
//     summary: "Generate Grade 9 Nine-Box Report",
//     description: "Generates a nine-box report for Grade 9 based on school data.",
//     tags: ["NineBox"],
//     requiresAuth: true,
//   })
//   static async createNineBoxReport(req: Request, res: Response, next: NextFunction): Promise<void> {
//     const startTime = Date.now();
//     try {
//       const school_id = Number(req.query.school_id as string) || 1;
//       const section = (req.query.section as string) || null;
//       const teacher_name = (req.query.teacher_name as string) || "LEEP TEACHER";

//       let chapters: number[] = [];
//       if (req.query.chapters) {
//         if (typeof req.query.chapters === "string") {
//           // Handle single chapter or comma-separated: ?chapters=1 or ?chapters=1,2,3
//           if (req.query.chapters.includes(",")) {
//             // Comma-separated chapters
//             chapters = req.query.chapters
//               .split(",")
//               .map((chapter) => {
//                 const num = Number(chapter.trim());
//                 return isNaN(num) ? null : num;
//               })
//               .filter((num): num is number => num !== null);
//           } else {
//             // Single chapter
//             const num = Number(req.query.chapters);
//             if (!isNaN(num)) {
//               chapters = [num];
//             }
//           }
//         }
//       }

//       const schoolName = (await getSchoolName(school_id)) || "Sunrise High School"; // TODO: remove the constant
//       const nineBoxSql = generateNineBoxQuery(chapters);
//       const [nineBoxQuery] = await Promise.all([runQuery(nineBoxSql, [schoolName])]);

//       const result = await NineBoxService.processCoordinates(nineBoxQuery);

//       const { buffer, fileSize, generationTime } = await PdfGeneratorService.generatePdf({
//         htmlContent: chapterOneNineBoxGenerator({ result }),
//         fileName: "chapter_1_leep_data_report",
//         saveToFile: false,
//       });

//       // TODO: need to make it save to the same chapter's pdf
//       const outputFile = fs.readFileSync("output.pdf");
//       res.setHeader("Content-Type", "application/pdf");
//       res.setHeader("Content-Disposition", "attachment; filename=output.pdf");

//       const processingTime = Date.now() - startTime;

//       const successData: IReportGenerationSuccess = {
//         fileUrl: outputFile.toString("base64"),
//         fileName: "chapter_1_leep_data_report.pdf",
//         schoolId: school_id,
//         schoolName,
//         grade: "9",
//         section: section,
//         chapter: "1",
//         teacherName: teacher_name,
//         generatedAt: new Date().toISOString(),
//         reportType: "NineBox",
//         fileSize,
//       };

//       const response = ApiResponseBuilder.success(
//         "Nine-box report generated successfully",
//         successData,
//         { processingTime, pdfGenerationTime: generationTime },
//       );

//       res.status(StatusCodes.OK).json(response);
//     } catch (error) {
//       next(error);
//     }
//   }
// }

// export const nineBoxReportController = NineBoxReportController.createNineBoxReport;
