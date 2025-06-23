import { Request, Response, NextFunction } from "express";
import { runQuery } from "../../../controllers/commonController";
import { pdfGenerate } from "../../../infra/pdf/pdfGenerate";
import { chapterFourDocumentGenerator } from "./helpers/ChapterFourDocumentGenerator";
import {
  week15Question1Responses,
  week15Question5Responses,
} from "./helpers/week15Controller";
import {
  week16Question1Responses,
  week16Question2Responses,
  week16Question6Responses,
} from "./helpers/week16Controller";
import {
  week17Question1Responses,
  week17Question2Responses,
  week17Question3Responses,
  week17Question5Responses,
  week17Question6Responses,
} from "./helpers/week17Controller";
import week15 from "../../../queries/leep_report/week15";
import week16 from "../../../queries/leep_report/week16";
import week17 from "../../../queries/leep_report/week17";
import { IFinalResponseChapter4 } from "../../../types/surveyResponse";
import { s3UploadV3 } from "../../../service/s3.service";

export const totalResponseForWeek15Q1 = (week15Query: any) => {
  const week15Q1Response = week15Question1Responses(week15Query);

  // Destructuring the array
  const [, weekFifteenQ1OptionOne] = week15Q1Response[0];
  const [, weekFifteenQ1OptionTwo] = week15Q1Response[1];
  const [, weekFifteenQ1OptionThree] = week15Q1Response[2];
  const [, weekFifteenQ1OptionFour] = week15Q1Response[3];
  const [, weekFifteenQ1OptionFive] = week15Q1Response[4];
  return {
    weekFifteenQ1OptionOne,
    weekFifteenQ1OptionTwo,
    weekFifteenQ1OptionThree,
    weekFifteenQ1OptionFour,
    weekFifteenQ1OptionFive,
  };
};

export const totalResponseForWeek15Q5 = (week15Query: any) => {
  const week15Q5Response = week15Question5Responses(week15Query);

  // Destructuring the array
  const [, weekFifteenQ5OptionOne] = week15Q5Response[0];
  const [, weekFifteenQ5OptionTwo] = week15Q5Response[1];
  const [, weekFifteenQ5OptionThree] = week15Q5Response[2];
  const [, weekFifteenQ5OptionFour] = week15Q5Response[3];
  const [, weekFifteenQ5OptionFive] = week15Q5Response[4];
  return {
    weekFifteenQ5OptionOne,
    weekFifteenQ5OptionTwo,
    weekFifteenQ5OptionThree,
    weekFifteenQ5OptionFour,
    weekFifteenQ5OptionFive,
  };
};

export const totalResponseForWeek16Q1 = (week16Query: any) => {
  const week16Q1Response = week16Question1Responses(week16Query);

  // Destructuring the array
  const [, weekSixteenQ1OptionOne] = week16Q1Response[0];
  const [, weekSixteenQ1OptionTwo] = week16Q1Response[1];
  const [, weekSixteenQ1OptionThree] = week16Q1Response[2];
  const [, weekSixteenQ1OptionFour] = week16Q1Response[3];
  const [, weekSixteenQ1OptionFive] = week16Q1Response[4];
  return {
    weekSixteenQ1OptionOne,
    weekSixteenQ1OptionTwo,
    weekSixteenQ1OptionThree,
    weekSixteenQ1OptionFour,
    weekSixteenQ1OptionFive,
  };
};

export const totalResponseForWeek16Q2 = (week16Query: any) => {
  const week16Q2Response = week16Question2Responses(week16Query);

  // Destructuring the array
  const [, weekSixteenQ2OptionOne] = week16Q2Response[0];
  const [, weekSixteenQ2OptionTwo] = week16Q2Response[1];
  const [, weekSixteenQ2OptionThree] = week16Q2Response[2];
  const [, weekSixteenQ2OptionFour] = week16Q2Response[3];
  const [, weekSixteenQ2OptionFive] = week16Q2Response[4];
  return {
    weekSixteenQ2OptionOne,
    weekSixteenQ2OptionTwo,
    weekSixteenQ2OptionThree,
    weekSixteenQ2OptionFour,
    weekSixteenQ2OptionFive,
  };
};

export const totalResponseForWeek16Q6 = (week16Query: any) => {
  const week16Q6Response = week16Question6Responses(week16Query);

  // Destructuring the array
  const [, weekSixteenQ6OptionOne] = week16Q6Response[0];
  const [, weekSixteenQ6OptionTwo] = week16Q6Response[1];
  const [, weekSixteenQ6OptionThree] = week16Q6Response[2];
  const [, weekSixteenQ6OptionFour] = week16Q6Response[3];
  const [, weekSixteenQ6OptionFive] = week16Q6Response[4];
  return {
    weekSixteenQ6OptionOne,
    weekSixteenQ6OptionTwo,
    weekSixteenQ6OptionThree,
    weekSixteenQ6OptionFour,
    weekSixteenQ6OptionFive,
  };
};

export const week17Q1Analysis = (week17Query: any) => {
  const week17Q1Response = week17Question1Responses(week17Query);

  // Destructuring each option into variables
  const [
    [, , weekSeventeenQ1OptionOne],
    [, , weekSeventeenQ1OptionTwo],
    [, , weekSeventeenQ1OptionThree],
    [, , weekSeventeenQ1OptionFour],
    [, , weekSeventeenQ1OptionFive],
  ] = week17Q1Response;

  const week17Q1ResponseSorted = week17Q1Response
    .slice()
    .sort((a, b) => b[2] - a[2]);

  const [[, recommendationOne], [, ,], [, ,], [, ,], [, ,]] =
    week17Q1ResponseSorted;

  return {
    weekSeventeenQ1OptionOne,
    weekSeventeenQ1OptionTwo,
    weekSeventeenQ1OptionThree,
    weekSeventeenQ1OptionFour,
    weekSeventeenQ1OptionFive,
    recommendationOne,
  };
};

export const week17Q2Analysis = (week17Query: any) => {
  const week17Q2Response = week17Question2Responses(week17Query);

  const week17Q2ResponseSorted = week17Q2Response
    .slice()
    .sort((a, b) => b[2] - a[2]);

  const [[, recommendationTwo], [, ,], [, ,], [, ,], [, ,]] =
    week17Q2ResponseSorted;

  return {
    recommendationTwo,
  };
};

export const week17Q3Analysis = (week17Query: any) => {
  const week17Q3Response = week17Question3Responses(week17Query);

  // Destructuring each option into variables
  const [
    [, , weekSeventeenQ3OptionOne],
    [, , weekSeventeenQ3OptionTwo],
    [, , weekSeventeenQ3OptionThree],
    [, , weekSeventeenQ3OptionFour],
    [, , weekSeventeenQ3OptionFive],
  ] = week17Q3Response;

  const week17Q3ResponseSorted = week17Q3Response
    .slice()
    .sort((a, b) => b[2] - a[2]);

  const [[, recommendationThree], [, ,], [, ,], [, ,], [, ,]] =
    week17Q3ResponseSorted;

  return {
    weekSeventeenQ3OptionOne,
    weekSeventeenQ3OptionTwo,
    weekSeventeenQ3OptionThree,
    weekSeventeenQ3OptionFour,
    weekSeventeenQ3OptionFive,
    recommendationThree,
  };
};

export const week17Q5Analysis = (week17Query: any) => {
  const week17Q5Response = week17Question5Responses(week17Query);

  const week17Q5ResponseSorted = week17Q5Response
    .slice()
    .sort((a, b) => b[2] - a[2]);

  const [[, recommendationFour], [, ,], [, ,], [, ,], [, ,]] =
    week17Q5ResponseSorted;

  return {
    recommendationFour,
  };
};

export const totalResponseForWeek17Q6 = (week17Query: any) => {
  const week17Q6Response = week17Question6Responses(week17Query);

  // Destructuring the array
  const [, weekSeventeenQ6OptionOne] = week17Q6Response[0];
  const [, weekSeventeenQ6OptionTwo] = week17Q6Response[1];
  const [, weekSeventeenQ6OptionThree] = week17Q6Response[2];
  const [, weekSeventeenQ6OptionFour] = week17Q6Response[3];
  const [, weekSeventeenQ6OptionFive] = week17Q6Response[4];
  return {
    weekSeventeenQ6OptionOne,
    weekSeventeenQ6OptionTwo,
    weekSeventeenQ6OptionThree,
    weekSeventeenQ6OptionFour,
    weekSeventeenQ6OptionFive,
  };
};

const generateReportController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const school_id = 1;

    const [week15Query, week16Query, week17Query] = await Promise.all([
      runQuery(week15, [school_id]),
      runQuery(week16, [school_id]),
      runQuery(week17, [school_id]),
    ]);

    const schoolName =
      week15Query.length > 0 ? week15Query[0]["School Name"] : "Unknown";
    const year = new Date().getFullYear();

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

    // week 4 , q 5
    const {
      weekSeventeenQ6OptionOne,
      weekSeventeenQ6OptionTwo,
      weekSeventeenQ6OptionThree,
      weekSeventeenQ6OptionFour,
      weekSeventeenQ6OptionFive,
    } = totalResponseForWeek17Q6(week17Query);

    const finalValueObject: IFinalResponseChapter4 = {
      year: year,
      schoolName: schoolName,
      weekFifteenQ1OptionOne: weekFifteenQ1OptionOne,
      weekFifteenQ1OptionTwo: weekFifteenQ1OptionTwo,
      weekFifteenQ1OptionThree: weekFifteenQ1OptionThree,
      weekFifteenQ1OptionFour: weekFifteenQ1OptionFour,
      weekFifteenQ1OptionFive: weekFifteenQ1OptionFive,
      weekFifteenQ5OptionOne: weekFifteenQ5OptionOne,
      weekFifteenQ5OptionTwo: weekFifteenQ5OptionTwo,
      weekFifteenQ5OptionThree: weekFifteenQ5OptionThree,
      weekFifteenQ5OptionFour: weekFifteenQ5OptionFour,
      weekFifteenQ5OptionFive: weekFifteenQ5OptionFive,
      weekSixteenQ1OptionOne: weekSixteenQ1OptionOne,
      weekSixteenQ1OptionTwo: weekSixteenQ1OptionTwo,
      weekSixteenQ1OptionThree: weekSixteenQ1OptionThree,
      weekSixteenQ1OptionFour: weekSixteenQ1OptionFour,
      weekSixteenQ1OptionFive: weekSixteenQ1OptionFive,
      weekSixteenQ2OptionOne: weekSixteenQ2OptionOne,
      weekSixteenQ2OptionTwo: weekSixteenQ2OptionTwo,
      weekSixteenQ2OptionThree: weekSixteenQ2OptionThree,
      weekSixteenQ2OptionFour: weekSixteenQ2OptionFour,
      weekSixteenQ2OptionFive: weekSixteenQ2OptionFive,
      weekSixteenQ6OptionOne: weekSixteenQ6OptionOne,
      weekSixteenQ6OptionTwo: weekSixteenQ6OptionTwo,
      weekSixteenQ6OptionThree: weekSixteenQ6OptionThree,
      weekSixteenQ6OptionFour: weekSixteenQ6OptionFour,
      weekSixteenQ6OptionFive: weekSixteenQ6OptionFive,
      weekSeventeenQ1OptionOne: weekSeventeenQ1OptionOne,
      weekSeventeenQ1OptionTwo: weekSeventeenQ1OptionTwo,
      weekSeventeenQ1OptionThree: weekSeventeenQ1OptionThree,
      weekSeventeenQ1OptionFour: weekSeventeenQ1OptionFour,
      weekSeventeenQ1OptionFive: weekSeventeenQ1OptionFive,
      weekSeventeenQ3OptionOne: weekSeventeenQ3OptionOne,
      weekSeventeenQ3OptionTwo: weekSeventeenQ3OptionTwo,
      weekSeventeenQ3OptionThree: weekSeventeenQ3OptionThree,
      weekSeventeenQ3OptionFour: weekSeventeenQ3OptionFour,
      weekSeventeenQ3OptionFive: weekSeventeenQ3OptionFive,
      weekSeventeenQ6OptionOne: weekSeventeenQ6OptionOne,
      weekSeventeenQ6OptionTwo: weekSeventeenQ6OptionTwo,
      weekSeventeenQ6OptionThree: weekSeventeenQ6OptionThree,
      weekSeventeenQ6OptionFour: weekSeventeenQ6OptionFour,
      weekSeventeenQ6OptionFive: weekSeventeenQ6OptionFive,
      recommendationOne: recommendationOne,
      recommendationTwo: recommendationTwo,
      recommendationThree: recommendationThree,
      recommendationFour: recommendationFour,
    };
    const pdfBuffer = await pdfGenerate({
      htmlContent: chapterFourDocumentGenerator(finalValueObject),
      fileName: "chapter_4",
    });
    const response = await s3UploadV3("output.pdf", "report_pdf", pdfBuffer);
    return res.status(200).send({ fileUrl: response.fileUrl });
  } catch (e) {
    console.log(e);
    return res.status(500).send(e);
  }
};
export default generateReportController;
