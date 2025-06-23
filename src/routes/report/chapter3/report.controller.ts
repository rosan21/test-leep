import { Request, Response, NextFunction } from "express";
import fs from "fs";
import { pdfGenerate } from "../../../infra/pdf/pdfGenerate";
import { chapterThreeDocumentGenerator } from "./helpers/ChapterThreeDocumentGenerator";
import { runQuery } from "../../../controllers/commonController";
import week10and11 from "../../../queries/leep_report/week10and11";
import week12 from "../../../queries/leep_report/week12";
import week13and14 from "../../../queries/leep_report/week13and14";
import {
  week10and11Question1Responses,
  week10and11Question2Responses,
  week10and11Question6Responses,
} from "./helpers/week10and11Controller";
import {
  week12Question1Responses,
  week12Question5Responses,
} from "./helpers/week12Controller";
import {
  week13and14Question1Responses,
  week13and14Question2Responses,
  week13and14Question3Responses,
  week13and14Question8Responses,
} from "./helpers/week13and14Controller";
import { IFinalResponseChapter3 } from "../../../types/surveyResponse";
import { s3UploadV3 } from "../../../service/s3.service";

export const totalResponseForWeek10and11Q1 = (week10and11Query: any) => {
  const week10and11Q1Response = week10and11Question1Responses(week10and11Query);

  // Destructuring the array
  const [, weekTenAndElevenQ1OptionOne] = week10and11Q1Response[0];
  const [, weekTenAndElevenQ1OptionTwo] = week10and11Q1Response[1];
  const [, weekTenAndElevenQ1OptionThree] = week10and11Q1Response[2];
  const [, weekTenAndElevenQ1OptionFour] = week10and11Q1Response[3];
  const [, weekTenAndElevenQ1OptionFive] = week10and11Q1Response[4];
  return {
    weekTenAndElevenQ1OptionOne,
    weekTenAndElevenQ1OptionTwo,
    weekTenAndElevenQ1OptionThree,
    weekTenAndElevenQ1OptionFour,
    weekTenAndElevenQ1OptionFive,
  };
};

export const totalResponseForWeek10and11Q2 = (week10and11Query: any) => {
  const week10and11Q2Response = week10and11Question2Responses(week10and11Query);

  // Destructuring the array
  const [, weekTenAndElevenQ2OptionOne] = week10and11Q2Response[0];
  const [, weekTenAndElevenQ2OptionTwo] = week10and11Q2Response[1];
  const [, weekTenAndElevenQ2OptionThree] = week10and11Q2Response[2];
  const [, weekTenAndElevenQ2OptionFour] = week10and11Q2Response[3];
  const [, weekTenAndElevenQ2OptionFive] = week10and11Q2Response[4];
  return {
    weekTenAndElevenQ2OptionOne,
    weekTenAndElevenQ2OptionTwo,
    weekTenAndElevenQ2OptionThree,
    weekTenAndElevenQ2OptionFour,
    weekTenAndElevenQ2OptionFive,
  };
};

export const totalResponseForWeek10and11Q6 = (week10and11Query: any) => {
  const week10and11Q6Response = week10and11Question6Responses(week10and11Query);

  // Destructuring the array
  const [, weekTenAndElevenQ6OptionOne] = week10and11Q6Response[0];
  const [, weekTenAndElevenQ6OptionTwo] = week10and11Q6Response[1];
  const [, weekTenAndElevenQ6OptionThree] = week10and11Q6Response[2];
  const [, weekTenAndElevenQ6OptionFour] = week10and11Q6Response[3];
  const [, weekTenAndElevenQ6OptionFive] = week10and11Q6Response[4];
  return {
    weekTenAndElevenQ6OptionOne,
    weekTenAndElevenQ6OptionTwo,
    weekTenAndElevenQ6OptionThree,
    weekTenAndElevenQ6OptionFour,
    weekTenAndElevenQ6OptionFive,
  };
};

export const totalResponseForWeek12Q1 = (week12Query: any) => {
  const week12Q1Response = week12Question1Responses(week12Query);

  // Destructuring the array
  const [, weekTwelveQ1OptionOne] = week12Q1Response[0];
  const [, weekTwelveQ1OptionTwo] = week12Q1Response[1];
  const [, weekTwelveQ1OptionThree] = week12Q1Response[2];
  const [, weekTwelveQ1OptionFour] = week12Q1Response[3];
  const [, weekTwelveQ1OptionFive] = week12Q1Response[4];
  return {
    weekTwelveQ1OptionOne,
    weekTwelveQ1OptionTwo,
    weekTwelveQ1OptionThree,
    weekTwelveQ1OptionFour,
    weekTwelveQ1OptionFive,
  };
};

export const totalResponseForWeek12Q5 = (week12Query: any) => {
  const week12Q5Response = week12Question5Responses(week12Query);

  // Destructuring the array
  const [, weekTwelveQ5OptionOne] = week12Q5Response[0];
  const [, weekTwelveQ5OptionTwo] = week12Q5Response[1];
  const [, weekTwelveQ5OptionThree] = week12Q5Response[2];
  const [, weekTwelveQ5OptionFour] = week12Q5Response[3];
  const [, weekTwelveQ5OptionFive] = week12Q5Response[4];
  return {
    weekTwelveQ5OptionOne,
    weekTwelveQ5OptionTwo,
    weekTwelveQ5OptionThree,
    weekTwelveQ5OptionFour,
    weekTwelveQ5OptionFive,
  };
};

export const week13an14Q1Analysis = (week13and14Query: any) => {
  const week13and14Q1Response = week13and14Question1Responses(week13and14Query);

  // Destructuring each option into variables
  const [
    [, , weekThirteenAndFourteenQ1OptionOne],
    [, , weekThirteenAndFourteenQ1OptionTwo],
    [, , weekThirteenAndFourteenQ1OptionThree],
    [, , weekThirteenAndFourteenQ1OptionFour],
    [, , weekThirteenAndFourteenQ1OptionFive],
  ] = week13and14Q1Response;

  const week13and14Q1ResponseSorted = week13and14Q1Response
    .slice()
    .sort((a, b) => b[2] - a[2]);

  const [[, recommendationOne], [, ,], [, ,], [, ,], [, ,]] =
    week13and14Q1ResponseSorted;

  return {
    weekThirteenAndFourteenQ1OptionOne,
    weekThirteenAndFourteenQ1OptionTwo,
    weekThirteenAndFourteenQ1OptionThree,
    weekThirteenAndFourteenQ1OptionFour,
    weekThirteenAndFourteenQ1OptionFive,
    recommendationOne,
  };
};

export const week13an14Q2Analysis = (week13and14Query: any) => {
  const week13and14Q2Response = week13and14Question2Responses(week13and14Query);

  // Destructuring each option into variables
  const [
    [, , weekThirteenAndFourteenQ2OptionOne],
    [, , weekThirteenAndFourteenQ2OptionTwo],
    [, , weekThirteenAndFourteenQ2OptionThree],
    [, , weekThirteenAndFourteenQ2OptionFour],
    [, , weekThirteenAndFourteenQ2OptionFive],
  ] = week13and14Q2Response;

  const week13and14Q1ResponseSorted = week13and14Q2Response
    .slice()
    .sort((a, b) => b[2] - a[2]);

  const [[, recommendationTwo], [, ,], [, ,], [, ,], [, ,]] =
    week13and14Q1ResponseSorted;

  return {
    weekThirteenAndFourteenQ2OptionOne,
    weekThirteenAndFourteenQ2OptionTwo,
    weekThirteenAndFourteenQ2OptionThree,
    weekThirteenAndFourteenQ2OptionFour,
    weekThirteenAndFourteenQ2OptionFive,
    recommendationTwo,
  };
};

export const week13an14Q3Analysis = (week13and14Query: any) => {
  const week13and14Q3Response = week13and14Question3Responses(week13and14Query);

  // Destructuring each option into variables
  const [
    [, , weekThirteenAndFourteenQ3OptionOne],
    [, , weekThirteenAndFourteenQ3OptionTwo],
    [, , weekThirteenAndFourteenQ3OptionThree],
    [, , weekThirteenAndFourteenQ3OptionFour],
    [, , weekThirteenAndFourteenQ3OptionFive],
  ] = week13and14Q3Response;

  const week13and14Q1ResponseSorted = week13and14Q3Response
    .slice()
    .sort((a, b) => b[2] - a[2]);

  const [[, recommendationThree], [, ,], [, ,], [, ,], [, ,]] =
    week13and14Q1ResponseSorted;

  return {
    weekThirteenAndFourteenQ3OptionOne,
    weekThirteenAndFourteenQ3OptionTwo,
    weekThirteenAndFourteenQ3OptionThree,
    weekThirteenAndFourteenQ3OptionFour,
    weekThirteenAndFourteenQ3OptionFive,
    recommendationThree,
  };
};

export const totalResponseForWeek13and14Q8 = (week13and14Query: any) => {
  const week13and14Q8Response = week13and14Question8Responses(week13and14Query);

  // Destructuring the array
  const [, weekThirteenAndFourteenQ8OptionOne] = week13and14Q8Response[0];
  const [, weekThirteenAndFourteenQ8OptionTwo] = week13and14Q8Response[1];
  const [, weekThirteenAndFourteenQ8OptionThree] = week13and14Q8Response[2];
  const [, weekThirteenAndFourteenQ8OptionFour] = week13and14Q8Response[3];
  const [, weekThirteenAndFourteenQ8OptionFive] = week13and14Q8Response[4];
  return {
    weekThirteenAndFourteenQ8OptionOne,
    weekThirteenAndFourteenQ8OptionTwo,
    weekThirteenAndFourteenQ8OptionThree,
    weekThirteenAndFourteenQ8OptionFour,
    weekThirteenAndFourteenQ8OptionFive,
  };
};

const generateReportController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const school_id = 1;

    const [week10and11Query, week12Query, week13and14Query] = await Promise.all(
      [
        runQuery(week10and11, [school_id]),
        runQuery(week12, [school_id]),
        runQuery(week13and14, [school_id]),
      ]
    );

    const schoolName =
      week10and11Query.length > 0
        ? week10and11Query[0]["School Name"]
        : "Unknown";
    const year = new Date().getFullYear();

    const {
      weekTenAndElevenQ1OptionOne,
      weekTenAndElevenQ1OptionTwo,
      weekTenAndElevenQ1OptionThree,
      weekTenAndElevenQ1OptionFour,
      weekTenAndElevenQ1OptionFive,
    } = totalResponseForWeek10and11Q1(week10and11Query);

    const {
      weekTenAndElevenQ2OptionOne,
      weekTenAndElevenQ2OptionTwo,
      weekTenAndElevenQ2OptionThree,
      weekTenAndElevenQ2OptionFour,
      weekTenAndElevenQ2OptionFive,
    } = totalResponseForWeek10and11Q2(week10and11Query);

    const {
      weekTenAndElevenQ6OptionOne,
      weekTenAndElevenQ6OptionTwo,
      weekTenAndElevenQ6OptionThree,
      weekTenAndElevenQ6OptionFour,
      weekTenAndElevenQ6OptionFive,
    } = totalResponseForWeek10and11Q6(week10and11Query);

    const {
      weekTwelveQ1OptionOne,
      weekTwelveQ1OptionTwo,
      weekTwelveQ1OptionThree,
      weekTwelveQ1OptionFour,
      weekTwelveQ1OptionFive,
    } = totalResponseForWeek12Q1(week12Query);

    const {
      weekTwelveQ5OptionOne,
      weekTwelveQ5OptionTwo,
      weekTwelveQ5OptionThree,
      weekTwelveQ5OptionFour,
      weekTwelveQ5OptionFive,
    } = totalResponseForWeek12Q5(week12Query);

    const {
      weekThirteenAndFourteenQ1OptionOne,
      weekThirteenAndFourteenQ1OptionTwo,
      weekThirteenAndFourteenQ1OptionThree,
      weekThirteenAndFourteenQ1OptionFour,
      weekThirteenAndFourteenQ1OptionFive,
      recommendationOne,
    } = week13an14Q1Analysis(week13and14Query);

    const {
      weekThirteenAndFourteenQ2OptionOne,
      weekThirteenAndFourteenQ2OptionTwo,
      weekThirteenAndFourteenQ2OptionThree,
      weekThirteenAndFourteenQ2OptionFour,
      weekThirteenAndFourteenQ2OptionFive,
      recommendationTwo,
    } = week13an14Q2Analysis(week13and14Query);

    const {
      weekThirteenAndFourteenQ3OptionOne,
      weekThirteenAndFourteenQ3OptionTwo,
      weekThirteenAndFourteenQ3OptionThree,
      weekThirteenAndFourteenQ3OptionFour,
      weekThirteenAndFourteenQ3OptionFive,
      recommendationThree,
    } = week13an14Q3Analysis(week13and14Query);

    const {
      weekThirteenAndFourteenQ8OptionOne,
      weekThirteenAndFourteenQ8OptionTwo,
      weekThirteenAndFourteenQ8OptionThree,
      weekThirteenAndFourteenQ8OptionFour,
      weekThirteenAndFourteenQ8OptionFive,
    } = totalResponseForWeek13and14Q8(week13and14Query);

    const finalValueObject: IFinalResponseChapter3 = {
      year: year,
      schoolName: schoolName,
      weekTenAndElevenQ1OptionOne: weekTenAndElevenQ1OptionOne,
      weekTenAndElevenQ1OptionTwo: weekTenAndElevenQ1OptionTwo,
      weekTenAndElevenQ1OptionThree: weekTenAndElevenQ1OptionThree,
      weekTenAndElevenQ1OptionFour: weekTenAndElevenQ1OptionFour,
      weekTenAndElevenQ1OptionFive: weekTenAndElevenQ1OptionFive,
      weekTenAndElevenQ2OptionOne: weekTenAndElevenQ2OptionOne,
      weekTenAndElevenQ2OptionTwo: weekTenAndElevenQ2OptionTwo,
      weekTenAndElevenQ2OptionThree: weekTenAndElevenQ2OptionThree,
      weekTenAndElevenQ2OptionFour: weekTenAndElevenQ2OptionFour,
      weekTenAndElevenQ2OptionFive: weekTenAndElevenQ2OptionFive,
      weekTenAndElevenQ6OptionOne: weekTenAndElevenQ6OptionOne,
      weekTenAndElevenQ6OptionTwo: weekTenAndElevenQ6OptionTwo,
      weekTenAndElevenQ6OptionThree: weekTenAndElevenQ6OptionThree,
      weekTenAndElevenQ6OptionFour: weekTenAndElevenQ6OptionFour,
      weekTenAndElevenQ6OptionFive: weekTenAndElevenQ6OptionFive,
      weekTwelveQ1OptionOne: weekTwelveQ1OptionOne,
      weekTwelveQ1OptionTwo: weekTwelveQ1OptionTwo,
      weekTwelveQ1OptionThree: weekTwelveQ1OptionThree,
      weekTwelveQ1OptionFour: weekTwelveQ1OptionFour,
      weekTwelveQ1OptionFive: weekTwelveQ1OptionFive,
      weekTwelveQ5OptionOne: weekTwelveQ5OptionOne,
      weekTwelveQ5OptionTwo: weekTwelveQ5OptionTwo,
      weekTwelveQ5OptionThree: weekTwelveQ5OptionThree,
      weekTwelveQ5OptionFour: weekTwelveQ5OptionFour,
      weekTwelveQ5OptionFive: weekTwelveQ5OptionFive,
      weekThirteenAndFourteenQ1OptionOne: weekThirteenAndFourteenQ1OptionOne,
      weekThirteenAndFourteenQ1OptionTwo: weekThirteenAndFourteenQ1OptionTwo,
      weekThirteenAndFourteenQ1OptionThree:
        weekThirteenAndFourteenQ1OptionThree,
      weekThirteenAndFourteenQ1OptionFour: weekThirteenAndFourteenQ1OptionFour,
      weekThirteenAndFourteenQ1OptionFive: weekThirteenAndFourteenQ1OptionFive,
      weekThirteenAndFourteenQ2OptionOne: weekThirteenAndFourteenQ2OptionOne,
      weekThirteenAndFourteenQ2OptionTwo: weekThirteenAndFourteenQ2OptionTwo,
      weekThirteenAndFourteenQ2OptionThree:
        weekThirteenAndFourteenQ2OptionThree,
      weekThirteenAndFourteenQ2OptionFour: weekThirteenAndFourteenQ2OptionFour,
      weekThirteenAndFourteenQ2OptionFive: weekThirteenAndFourteenQ2OptionFive,
      weekThirteenAndFourteenQ3OptionOne: weekThirteenAndFourteenQ3OptionOne,
      weekThirteenAndFourteenQ3OptionTwo: weekThirteenAndFourteenQ3OptionTwo,
      weekThirteenAndFourteenQ3OptionThree:
        weekThirteenAndFourteenQ3OptionThree,
      weekThirteenAndFourteenQ3OptionFour: weekThirteenAndFourteenQ3OptionFour,
      weekThirteenAndFourteenQ3OptionFive: weekThirteenAndFourteenQ3OptionFive,
      weekThirteenAndFourteenQ8OptionOne: weekThirteenAndFourteenQ8OptionOne,
      weekThirteenAndFourteenQ8OptionTwo: weekThirteenAndFourteenQ8OptionTwo,
      weekThirteenAndFourteenQ8OptionThree:
        weekThirteenAndFourteenQ8OptionThree,
      weekThirteenAndFourteenQ8OptionFour: weekThirteenAndFourteenQ8OptionFour,
      weekThirteenAndFourteenQ8OptionFive: weekThirteenAndFourteenQ8OptionFive,
      recommendationOne: recommendationOne,
      recommendationTwo: recommendationTwo,
      recommendationThree: recommendationThree,
    };

    const pdfBuffer = await pdfGenerate({
      htmlContent: chapterThreeDocumentGenerator(finalValueObject),
      fileName: "chapter_3",
    });
    const response = await s3UploadV3("output.pdf", "report_pdf", pdfBuffer);
    return res.status(200).send({ fileUrl: response.fileUrl });
  } catch (e) {
    console.log(e);
    return res.status(500).send(e);
  }
};
export default generateReportController;
