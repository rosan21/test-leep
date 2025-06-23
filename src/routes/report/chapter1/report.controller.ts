import { Request, Response, NextFunction } from "express";
import fs from "fs";
import {
  week1All,
  week1Filter,
  totalStudents,
  totalStudentsSurvey,
} from "../../../queries/leep_report/week1";
import week2 from "../../../queries/leep_report/week2";
import week3 from "../../../queries/leep_report/week3";
import week4 from "../../../queries/leep_report/week4";
import { IFinalResponse, SurveyResponse } from "../../../types/surveyResponse";
import {
  week1Question1Responses,
  calculateAverageConfidence,
  week1Question5Responses,
  calculateParticipationPercentage,
} from "./helpers/week1Controller";
import { runQuery } from "../../../controllers/commonController";
import {
  week2Question1Responses,
  week2Question2Responses,
  week2Question6Responses,
  week2Question7Responses,
} from "./helpers/week2Controller";
import {
  week4Question1Responses,
  week4Question2Responses,
  week4Question5Responses,
  week4Question3Responses,
  week4Question4Responses,
} from "./helpers/week4Controller";
import { pdfGenerate } from "../../../infra/pdf/pdfGenerate";
import { chapterOneDocumentGenerator } from "./helpers/ChapterOneDocumentGenerator";
import { s3UploadV3 } from "../../../service/s3.service";

type Props = {
  week1QueryAll: any;
  week1FilterQuery: any;
  totalStudentsQuery: any;
  totalStudentsSurveyQuery: any;
};

const week1Component = ({
  week1QueryAll,
  week1FilterQuery,
  totalStudentsQuery,
  totalStudentsSurveyQuery,
}: Props) => {
  //Calculation of total response for each option for week1 question1 for all schools
  const week1Q1Response = week1Question1Responses(week1QueryAll);

  //Calculation of average response for all schools
  const schoolAverage = calculateAverageConfidence(week1Q1Response);

  //Calculation of total response for each option for week1 question1 for a school
  const week1Q1Response1 = week1Question1Responses(week1FilterQuery);

  //Calculation of average response for a school
  const filterSchoolAverage = calculateAverageConfidence(week1Q1Response1);

  //Calculation of total response for each option for week1 question5 for a school
  const week1Q5Response = week1Question5Responses(week1FilterQuery);
  // Destructuring the array
  const [, weekOneQ5OptionOne] = week1Q5Response[0];
  const [, weekOneQ5OptionTwo] = week1Q5Response[1];
  const [, weekOneQ5OptionThree] = week1Q5Response[2];
  const [, weekOneQ5OptionFour] = week1Q5Response[3];
  const [, weekOneQ5OptionFive] = week1Q5Response[4];

  const totalStudentsPercentage = calculateParticipationPercentage(
    totalStudentsQuery,
    totalStudentsSurveyQuery
  );

  return {
    schoolAverage,
    filterSchoolAverage,
    weekOneQ5OptionOne,
    weekOneQ5OptionTwo,
    weekOneQ5OptionThree,
    weekOneQ5OptionFour,
    weekOneQ5OptionFive,
    totalStudentsPercentage,
  };
};

export const getTopTwoOptionsWeek2Q1 = (week2Query: any) => {
  const week2Q1Response = week2Question1Responses(week2Query);

  // Sort the array in descending order based on the response count
  const sortedResponses1 = week2Q1Response.slice().sort((a, b) => b[1] - a[1]);

  // Get the top two options
  const cheerOne = sortedResponses1[0][0].split(") ")[1];
  const cheerTwo = sortedResponses1[1][0].split(") ")[1];
  return { cheerOne, cheerTwo };
};

export const getTopTwoOptionsWeek2Q2 = (week2Query: any) => {
  //Calculation of total response for each option for week2 question2 for a school
  const week2Q2Response = week2Question2Responses(week2Query);

  // Sort the array in descending order based on the response count
  const sortedResponses2 = week2Q2Response.slice().sort((a, b) => b[1] - a[1]);

  // Get the top two options
  const fearOne = sortedResponses2[0][0].split(") ")[1];
  const fearTwo = sortedResponses2[1][0].split(") ")[1];
  return { fearOne, fearTwo };
};

export const totalResponseForWeek2Q6 = (week2Query: any) => {
  //Calculation of total response for each option for week2 question6 for a school
  const week2Q6Response = week2Question6Responses(week2Query);

  // Destructuring the array
  const [, weekTwoQ6OptionOne] = week2Q6Response[0];
  const [, weekTwoQ6OptionTwo] = week2Q6Response[1];
  const [, weekTwoQ6OptionThree] = week2Q6Response[2];
  const [, weekTwoQ6OptionFour] = week2Q6Response[3];
  const [, weekTwoQ6OptionFive] = week2Q6Response[4];
  return {
    weekTwoQ6OptionOne,
    weekTwoQ6OptionTwo,
    weekTwoQ6OptionThree,
    weekTwoQ6OptionFour,
    weekTwoQ6OptionFive,
  };
};

export const totalResponseForWeek2Q7 = (week2Query: any) => {
  //Calculation of total response for each option for week2 question6 for a school
  const week2Q7Response = week2Question7Responses(week2Query);

  // Destructuring the array
  const [, weekTwoQ7OptionOne] = week2Q7Response[0];
  const [, weekTwoQ7OptionTwo] = week2Q7Response[1];
  const [, weekTwoQ7OptionThree] = week2Q7Response[2];
  const [, weekTwoQ7OptionFour] = week2Q7Response[3];
  const [, weekTwoQ7OptionFive] = week2Q7Response[4];
  return {
    weekTwoQ7OptionOne,
    weekTwoQ7OptionTwo,
    weekTwoQ7OptionThree,
    weekTwoQ7OptionFour,
    weekTwoQ7OptionFive,
  };
};

export const week4Q1Analysis = (week4Query: any) => {
  //Week2 Analysis Query Run to get data of all schools
  const week4Q1Response = week4Question1Responses(week4Query);

  // Destructuring each option into variables
  const [
    [, , weekFourQ1OptionOne],
    [, , weekFourQ1OptionTwo],
    [, , weekFourQ1OptionThree],
    [, , weekFourQ1OptionFour],
    [, , weekFourQ1OptionFive],
  ] = week4Q1Response;

  const week4Q1ResponseSorted = week4Q1Response
    .slice()
    .sort((a, b) => b[2] - a[2]);

  const [[, recommendationOne], [, ,], [, ,], [, ,], [, ,]] =
    week4Q1ResponseSorted;

  return {
    weekFourQ1OptionOne,
    weekFourQ1OptionTwo,
    weekFourQ1OptionThree,
    weekFourQ1OptionFour,
    weekFourQ1OptionFive,
    recommendationOne,
  };
};

export const week4Q2Analysis = (week4Query: any) => {
  //Week2 Analysis Query Run to get data of all schools
  const week4Q2Response = week4Question2Responses(week4Query);

  // Destructuring each option into variables
  const [
    [, , weekFourQ2OptionOne],
    [, , weekFourQ2OptionTwo],
    [, , weekFourQ2OptionThree],
    [, , weekFourQ2OptionFour],
    [, , weekFourQ2OptionFive],
  ] = week4Q2Response;

  const week4Q2ResponseSorted = week4Q2Response
    .slice()
    .sort((a, b) => b[2] - a[2]);

  const [[, recommendationTwo], [, ,], [, ,], [, ,], [, ,]] =
    week4Q2ResponseSorted;

  return {
    weekFourQ2OptionOne,
    weekFourQ2OptionTwo,
    weekFourQ2OptionThree,
    weekFourQ2OptionFour,
    weekFourQ2OptionFive,
    recommendationTwo,
  };
};

export const week4Q3Analysis = (week4Query: any) => {
  const week4Q3Response = week4Question3Responses(week4Query);

  const week4Q3ResponseSorted = week4Q3Response
    .slice()
    .sort((a, b) => b[2] - a[2]);

  const [[, recommendationThree], [, ,], [, ,], [, ,], [, ,]] =
    week4Q3ResponseSorted;

  return {
    recommendationThree,
  };
};

export const week4Q4Analysis = (week4Query: any) => {
  const week4Q4Response = week4Question4Responses(week4Query);

  const week4Q4ResponseSorted = week4Q4Response
    .slice()
    .sort((a, b) => b[2] - a[2]);

  const [[, recommendationFour], [, ,], [, ,], [, ,], [, ,]] =
    week4Q4ResponseSorted;
  return {
    recommendationFour,
  };
};

export const week4Q5Analysis = (week4Query: any) => {
  const week4Q5Response = week4Question5Responses(week4Query);
  // Destructuring each option into variables
  const [
    [, weekFourQ5OptionOne],
    [, weekFourQ5OptionTwo],
    [, weekFourQ5OptionThree],
    [, weekFourQ5OptionFour],
    [, weekFourQ5OptionFive],
  ] = week4Q5Response;
  return {
    weekFourQ5OptionOne,
    weekFourQ5OptionTwo,
    weekFourQ5OptionThree,
    weekFourQ5OptionFour,
    weekFourQ5OptionFive,
  };
};

const generateReportController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const school_id = 1;

    const [
      week1QueryAll,
      week1FilterQuery,
      totalStudentsQuery,
      totalStudentsSurveyQuery,
      week2Query,
      week4Query,
    ] = await Promise.all([
      runQuery(week1All, []),
      runQuery(week1Filter, [school_id]),
      runQuery(totalStudents, [school_id]),
      runQuery(totalStudentsSurvey, [school_id]),
      runQuery(week2, [school_id]),
      runQuery(week4, [school_id]),
    ]);

    const schoolName =
      week2Query.length > 0 ? week2Query[0]["School Name"] : "Unknown";
    const year = new Date().getFullYear();

    const {
      schoolAverage,
      filterSchoolAverage,
      weekOneQ5OptionOne,
      weekOneQ5OptionTwo,
      weekOneQ5OptionThree,
      weekOneQ5OptionFour,
      weekOneQ5OptionFive,
      totalStudentsPercentage,
    } = week1Component({
      week1QueryAll,
      week1FilterQuery,
      totalStudentsQuery,
      totalStudentsSurveyQuery,
    });

    const { cheerOne, cheerTwo } = getTopTwoOptionsWeek2Q1(week2Query);

    const { fearOne, fearTwo } = getTopTwoOptionsWeek2Q2(week2Query);

    const {
      weekTwoQ6OptionOne,
      weekTwoQ6OptionTwo,
      weekTwoQ6OptionThree,
      weekTwoQ6OptionFour,
      weekTwoQ6OptionFive,
    } = totalResponseForWeek2Q6(week2Query);

    const {
      weekTwoQ7OptionOne,
      weekTwoQ7OptionTwo,
      weekTwoQ7OptionThree,
      weekTwoQ7OptionFour,
      weekTwoQ7OptionFive,
    } = totalResponseForWeek2Q7(week2Query);

    // week 4 , q 1
    const {
      weekFourQ1OptionOne,
      weekFourQ1OptionTwo,
      weekFourQ1OptionThree,
      weekFourQ1OptionFour,
      weekFourQ1OptionFive,
      recommendationOne,
    } = week4Q1Analysis(week4Query);

    // week 4 , q 2
    const {
      weekFourQ2OptionOne,
      weekFourQ2OptionTwo,
      weekFourQ2OptionThree,
      weekFourQ2OptionFour,
      weekFourQ2OptionFive,
      recommendationTwo,
    } = week4Q2Analysis(week4Query);

    // week 4 , q   3
    const { recommendationThree } = week4Q3Analysis(week4Query);

    // week 4 , q 4
    const { recommendationFour } = week4Q4Analysis(week4Query);

    // week 4 , q 5
    const {
      weekFourQ5OptionOne,
      weekFourQ5OptionTwo,
      weekFourQ5OptionThree,
      weekFourQ5OptionFour,
      weekFourQ5OptionFive,
    } = week4Q5Analysis(week4Query);

    const finalValueObject: IFinalResponse = {
      year: year,
      schoolName: schoolName,
      averageAll: schoolAverage,
      averageSchool: filterSchoolAverage,
      totalStudentsPercentage: totalStudentsPercentage,
      weekOneQ5OptionOne: weekOneQ5OptionOne,
      weekOneQ5OptionTwo: weekOneQ5OptionTwo,
      weekOneQ5OptionThree: weekOneQ5OptionThree,
      weekOneQ5OptionFour: weekOneQ5OptionFour,
      weekOneQ5OptionFive: weekOneQ5OptionFive,
      cheerOne: cheerOne,
      cheerTwo: cheerTwo,
      fearOne: fearOne,
      fearTwo: fearTwo,
      weekTwoQ6OptionOne: weekTwoQ6OptionOne,
      weekTwoQ6OptionTwo: weekTwoQ6OptionTwo,
      weekTwoQ6OptionThree: weekTwoQ6OptionThree,
      weekTwoQ6OptionFour: weekTwoQ6OptionFour,
      weekTwoQ6OptionFive: weekTwoQ6OptionFive,
      weekTwoQ7OptionOne: weekTwoQ7OptionOne,
      weekTwoQ7OptionTwo: weekTwoQ7OptionTwo,
      weekTwoQ7OptionThree: weekTwoQ7OptionThree,
      weekTwoQ7OptionFour: weekTwoQ7OptionFour,
      weekTwoQ7OptionFive: weekTwoQ7OptionFive,
      weekFourQ1OptionOne: weekFourQ1OptionOne,
      weekFourQ1OptionTwo: weekFourQ1OptionTwo,
      weekFourQ1OptionThree: weekFourQ1OptionThree,
      weekFourQ1OptionFour: weekFourQ1OptionFour,
      weekFourQ1OptionFive: weekFourQ1OptionFive,
      weekFourQ2OptionOne: weekFourQ2OptionOne,
      weekFourQ2OptionTwo: weekFourQ2OptionTwo,
      weekFourQ2OptionThree: weekFourQ2OptionThree,
      weekFourQ2OptionFour: weekFourQ2OptionFour,
      weekFourQ2OptionFive: weekFourQ2OptionFive,
      weekFourQ5OptionOne: weekFourQ5OptionOne,
      weekFourQ5OptionTwo: weekFourQ5OptionTwo,
      weekFourQ5OptionThree: weekFourQ5OptionThree,
      weekFourQ5OptionFour: weekFourQ5OptionFour,
      weekFourQ5OptionFive: weekFourQ5OptionFive,
      recommendationOne: recommendationOne,
      recommendationTwo: recommendationTwo,
      recommendationThree: recommendationThree,
      recommendationFour: recommendationFour,
    };

    const pdfBuffer = await pdfGenerate({
      htmlContent: chapterOneDocumentGenerator(finalValueObject),
      fileName: "chapter_1",
    });

    const response = await s3UploadV3("output.pdf", "report_pdf", pdfBuffer);
    return res.status(200).send({ fileUrl: response.fileUrl });
  } catch (e) {
    console.log(e);
    return res.status(500).send(e);
  }
};

export default generateReportController;
``;
