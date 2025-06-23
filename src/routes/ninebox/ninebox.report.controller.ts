import { Request, Response, NextFunction } from "express";
import fs from "fs";
import { pdfGenerate } from "../../infra/pdf/pdfGenerate";
import { chapterOneNineBoxGenerator } from "./helpers/ChapterOneNineBoxGenerator";
import { runQuery } from "../../controllers/commonController";
import nineBox from "./query/ninebox.query";
import processCoordinates from "./helpers/ProcessCoordinates";

export const nineBoxReportController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const schoolName = "Sunrise High School";
    const [nineBoxQuery] = await Promise.all([runQuery(nineBox, [schoolName])]);

    const result = processCoordinates(nineBoxQuery);
    await pdfGenerate({
      htmlContent: chapterOneNineBoxGenerator({ result }),
      fileName: "chapter_1_leep_data_report",
    });

    const outputFile = fs.readFileSync("output.pdf");
    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", `attachment; filename=output.pdf`);
    res.status(200).json(outputFile);
  } catch (e) {
    console.log(e);
    return res.status(500).send(e);
  }
};
