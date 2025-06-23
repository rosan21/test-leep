import { Request, Response, NextFunction } from "express";
import { pdfGenerate } from "../../../infra/pdf/pdfGenerate";
import { chapterTwoDocumentGenerator } from "./helpers/ChapterTwoDocumentGenerator";
import { runQuery } from "../../../controllers/commonController";
import week5 from "../../../queries/leep_report/week5";
import week6 from "../../../queries/leep_report/week6";
import week8 from "../../../queries/leep_report/week8";
import week9 from "../../../queries/leep_report/week9";
import {
  week5Question1Responses,
  week5Question2Responses,
} from "../chapter2/helpers/week5Controller";
import {
  week6Question1Responses,
  week6Question2Responses,
  week6Question3Responses,
} from "../chapter2/helpers/week6Controller";
import {
  week8Question1Responses,
  week8Question2Responses,
  week8Question6Responses,
} from "../chapter2/helpers/week8Controller";
import {
  week9Question1Responses,
  week9Question2Responses,
  week9Question3Responses,
  week9Question4Responses,
  week9Question7Responses,
} from "../chapter2/helpers/week9Controller";
import { IFinalResponseChapter2 } from "../../../types/surveyResponse";
import { s3UploadV3 } from "../../../service/s3.service";

export const totalResponseForWeek5Q1 = (week5Query: any) => {
  //Calculation of total response for each option for week5 question1 for a school
  const week5Q1Response = week5Question1Responses(week5Query);

  // Destructuring the array
  const [, weekFiveQ1OptionOne] = week5Q1Response[0];
  const [, weekFiveQ1OptionTwo] = week5Q1Response[1];
  const [, weekFiveQ1OptionThree] = week5Q1Response[2];
  const [, weekFiveQ1OptionFour] = week5Q1Response[3];
  const [, weekFiveQ1OptionFive] = week5Q1Response[4];
  return {
    weekFiveQ1OptionOne,
    weekFiveQ1OptionTwo,
    weekFiveQ1OptionThree,
    weekFiveQ1OptionFour,
    weekFiveQ1OptionFive,
  };
};

export const totalResponseForWeek5Q2 = (week5Query: any) => {
  //Calculation of total response for each option for week5 question2 for a school
  const week5Q2Response = week5Question2Responses(week5Query);

  // Destructuring the array
  const [, weekFiveQ2OptionOne] = week5Q2Response[0];
  const [, weekFiveQ2OptionTwo] = week5Q2Response[1];
  const [, weekFiveQ2OptionThree] = week5Q2Response[2];
  const [, weekFiveQ2OptionFour] = week5Q2Response[3];
  const [, weekFiveQ2OptionFive] = week5Q2Response[4];
  return {
    weekFiveQ2OptionOne,
    weekFiveQ2OptionTwo,
    weekFiveQ2OptionThree,
    weekFiveQ2OptionFour,
    weekFiveQ2OptionFive,
  };
};

export const getTopOptionsWeek6Q1 = (week6Query: any) => {
  const week6Q1Response = week6Question1Responses(week6Query);

  // Sort the array in descending order based on the response count
  const sortedResponses = week6Q1Response.slice().sort((a, b) => b[1] - a[1]);

  const weekSixQ1MostResponse = sortedResponses[0][0].split(") ")[1];
  const weekSixQ1MostResponsePercentage = sortedResponses[0][1];
  return { weekSixQ1MostResponse, weekSixQ1MostResponsePercentage };
};

export const getTopOptionsWeek6Q2 = (week6Query: any) => {
  const week6Q2Response = week6Question2Responses(week6Query);

  // Sort the array in descending order based on the response count
  const sortedResponses = week6Q2Response.slice().sort((a, b) => b[1] - a[1]);

  const weekSixQ2MostResponse = sortedResponses[0][0].split(") ")[1];
  const weekSixQ2MostResponsePercentage = sortedResponses[0][1];
  return { weekSixQ2MostResponse, weekSixQ2MostResponsePercentage };
};

export const Week6Q3Analysis = (week6Query: any) => {
  const week6Q3Response = week6Question3Responses(week6Query);
  // Calculate the required values
  const uncommitted = week6Q3Response[0][1] + week6Q3Response[1][1]; // Sum of a and b
  const notSure = week6Q3Response[2][1]; // Value of c
  const committed = week6Q3Response[3][1] + week6Q3Response[4][1]; // Sum of d and e
  return { uncommitted, notSure, committed };
};

export const getTotalPercentageWeek8Q1 = (week8Query: any) => {
  const week8Q1Response = week8Question1Responses(week8Query);

  // Extract percentages using indexing
  const percentageC = week8Q1Response[2][1];
  const percentageD = week8Q1Response[3][1];
  const percentageE = week8Q1Response[4][1];

  // Calculate the total percentage
  const weekEightQ1TotalPercentage = percentageC + percentageD + percentageE;
  return { weekEightQ1TotalPercentage };
};

export const getTotalPercentageWeek8Q2 = (week8Query: any) => {
  const week8Q2Response = week8Question2Responses(week8Query);

  // Extract percentages using indexing
  const percentageC = week8Q2Response[2][1];
  const percentageD = week8Q2Response[3][1];
  const percentageE = week8Q2Response[4][1];

  // Calculate the total percentage
  const weekEightQ2TotalPercentage = percentageC + percentageD + percentageE;
  return { weekEightQ2TotalPercentage };
};

export const getTotalPercentageWeek8Q6 = (week8Query: any) => {
  const week8Q6Response = week8Question6Responses(week8Query);

  // Extract percentages using indexing
  const percentageA = week8Q6Response[0][1];
  const percentageB = week8Q6Response[1][1];
  const percentageC = week8Q6Response[2][1];

  // Calculate the total percentage
  const weekEightQ6TotalPercentage = percentageA + percentageB + percentageC;
  return { weekEightQ6TotalPercentage };
};

export const week9Q1Analysis = (week9Query: any) => {
  const week9Q1Response = week9Question1Responses(week9Query);

  const sortedResponses = week9Q1Response.slice().sort((a, b) => b[2] - a[2]);

  const [[, recommendationOne], [, ,], [, ,], [, ,], [, ,]] = sortedResponses;

  return {
    recommendationOne,
  };
};

export const week9Q2Analysis = (week9Query: any) => {
  const week9Q2Response = week9Question2Responses(week9Query);

  // Destructuring each option into variables
  const [
    [, , weekNineQ2OptionOne],
    [, , weekNineQ2OptionTwo],
    [, , weekNineQ2OptionThree],
    [, , weekNineQ2OptionFour],
    [, , weekNineQ2OptionFive],
  ] = week9Q2Response;

  const week9Q2ResponseSorted = week9Q2Response
    .slice()
    .sort((a, b) => b[2] - a[2]);

  const [[, recommendationTwo], [, ,], [, ,], [, ,], [, ,]] =
    week9Q2ResponseSorted;

  return {
    weekNineQ2OptionOne,
    weekNineQ2OptionTwo,
    weekNineQ2OptionThree,
    weekNineQ2OptionFour,
    weekNineQ2OptionFive,
    recommendationTwo,
  };
};

export const week9Q3Analysis = (week9Query: any) => {
  const week9Q3Response = week9Question3Responses(week9Query);

  const sortedResponses = week9Q3Response.slice().sort((a, b) => b[2] - a[2]);

  const [[, recommendationThree], [, ,], [, ,], [, ,], [, ,]] = sortedResponses;

  return {
    recommendationThree,
  };
};

export const totalResponseForWeek9Q7 = (week9Query: any) => {
  //Calculation of total response for each option for week5 question2 for a school
  const week9Q7Response = week9Question7Responses(week9Query);

  // Destructuring the array
  const [, weekNineQ7OptionOne] = week9Q7Response[0];
  const [, weekNineQ7OptionTwo] = week9Q7Response[1];
  const [, weekNineQ7OptionThree] = week9Q7Response[2];
  const [, weekNineQ7OptionFour] = week9Q7Response[3];
  const [, weekNineQ7OptionFive] = week9Q7Response[4];
  return {
    weekNineQ7OptionOne,
    weekNineQ7OptionTwo,
    weekNineQ7OptionThree,
    weekNineQ7OptionFour,
    weekNineQ7OptionFive,
  };
};

const generateReportController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const school_id = 1;

    const [week5Query, week6Query, week8Query, week9Query] = await Promise.all([
      runQuery(week5, [school_id]),
      runQuery(week6, [school_id]),
      runQuery(week8, [school_id]),
      runQuery(week9, [school_id]),
    ]);

    const schoolName =
      week5Query.length > 0 ? week5Query[0]["School Name"] : "Unknown";
    const year = new Date().getFullYear();

    const {
      weekFiveQ1OptionOne,
      weekFiveQ1OptionTwo,
      weekFiveQ1OptionThree,
      weekFiveQ1OptionFour,
      weekFiveQ1OptionFive,
    } = totalResponseForWeek5Q1(week5Query);

    const {
      weekFiveQ2OptionOne,
      weekFiveQ2OptionTwo,
      weekFiveQ2OptionThree,
      weekFiveQ2OptionFour,
      weekFiveQ2OptionFive,
    } = totalResponseForWeek5Q2(week5Query);

    const { weekSixQ1MostResponse, weekSixQ1MostResponsePercentage } =
      getTopOptionsWeek6Q1(week6Query);

    const { weekSixQ2MostResponse, weekSixQ2MostResponsePercentage } =
      getTopOptionsWeek6Q2(week6Query);

    const { uncommitted, notSure, committed } = Week6Q3Analysis(week6Query);

    const { weekEightQ1TotalPercentage } =
      getTotalPercentageWeek8Q1(week8Query);

    const { weekEightQ2TotalPercentage } =
      getTotalPercentageWeek8Q2(week8Query);

    const { weekEightQ6TotalPercentage } =
      getTotalPercentageWeek8Q6(week8Query);

    const { recommendationOne } = week9Q1Analysis(week9Query);

    const {
      weekNineQ2OptionOne,
      weekNineQ2OptionTwo,
      weekNineQ2OptionThree,
      weekNineQ2OptionFour,
      weekNineQ2OptionFive,
      recommendationTwo,
    } = week9Q2Analysis(week9Query);

    const { recommendationThree } = week9Q3Analysis(week9Query);

    const {
      weekNineQ7OptionOne,
      weekNineQ7OptionTwo,
      weekNineQ7OptionThree,
      weekNineQ7OptionFour,
      weekNineQ7OptionFive,
    } = totalResponseForWeek9Q7(week9Query);

    const finalValueObject: IFinalResponseChapter2 = {
      year: year,
      schoolName: schoolName,
      weekFiveQ1OptionOne: weekFiveQ1OptionOne,
      weekFiveQ1OptionTwo: weekFiveQ1OptionTwo,
      weekFiveQ1OptionThree: weekFiveQ1OptionThree,
      weekFiveQ1OptionFour: weekFiveQ1OptionFour,
      weekFiveQ1OptionFive: weekFiveQ1OptionFive,
      weekFiveQ2OptionOne: weekFiveQ2OptionOne,
      weekFiveQ2OptionTwo: weekFiveQ2OptionTwo,
      weekFiveQ2OptionThree: weekFiveQ2OptionThree,
      weekFiveQ2OptionFour: weekFiveQ2OptionFour,
      weekFiveQ2OptionFive: weekFiveQ2OptionFive,
      weekSixQ1MostResponse: weekSixQ1MostResponse,
      weekSixQ1MostResponsePercentage: weekSixQ1MostResponsePercentage,
      weekSixQ2MostResponse: weekSixQ2MostResponse,
      weekSixQ2MostResponsePercentage: weekSixQ2MostResponsePercentage,
      uncommitted: uncommitted,
      notSure: notSure,
      committed: committed,
      weekEightQ1TotalPercentage: weekEightQ1TotalPercentage,
      weekEightQ2TotalPercentage: weekEightQ2TotalPercentage,
      weekEightQ6TotalPercentage: weekEightQ6TotalPercentage,
      weekNineQ2OptionOne: weekNineQ2OptionOne,
      weekNineQ2OptionTwo: weekNineQ2OptionTwo,
      weekNineQ2OptionThree: weekNineQ2OptionThree,
      weekNineQ2OptionFour: weekNineQ2OptionFour,
      weekNineQ2OptionFive: weekNineQ2OptionFive,
      weekNineQ7OptionOne: weekNineQ7OptionOne,
      weekNineQ7OptionTwo: weekNineQ7OptionTwo,
      weekNineQ7OptionThree: weekNineQ7OptionThree,
      weekNineQ7OptionFour: weekNineQ7OptionFour,
      weekNineQ7OptionFive: weekNineQ7OptionFive,
      recommendationOne: recommendationOne,
      recommendationTwo: recommendationTwo,
      recommendationThree: recommendationThree,
    };
    const pdfBuffer = await pdfGenerate({
      htmlContent: chapterTwoDocumentGenerator(finalValueObject),
      fileName: "chapter_2",
    });

    const response = await s3UploadV3("output.pdf", "report_pdf", pdfBuffer);
    return res.status(200).send({ fileUrl: response.fileUrl });
  } catch (e) {
    console.log(e);
    return res.status(500).send(e);
  }
};
export default generateReportController;
