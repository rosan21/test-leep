import {
  IWeek10and11Q1Response,
  IWeek10and11Q2Response,
  IWeek10and11Q6Response,
  IWeek12Q1Response,
  IWeek12Q5Response,
  IWeek13and14Q1AnalysisResult,
  IWeek13and14Q2AnalysisResult,
  IWeek13and14Q3AnalysisResult,
  IWeek13and14Q8Response,
  IConsolidatedAnalysisResults,
  IFinalResponseChapter3,
} from "../types";

import {
  week10and11Question1Responses,
  week10and11Question2Responses,
  week10and11Question6Responses,
  week12Question1Responses,
  week12Question5Responses,
  week13and14Question1Responses,
  week13and14Question2Responses,
  week13and14Question3Responses,
  week13and14Question8Responses,
} from "../response-processors/chapter3";
import { runQuery } from "@/core/database/query";
import { week10and11, week12, week13and14 } from "@/modules/report/grade9/queries";

const getTupleNumber = (row: any, index: number): number => {
  const value = Number(row?.[index]);
  return Number.isFinite(value) ? value : 0;
};

const getTupleLabel = (row: any): string => {
  const label = row?.[1];
  return typeof label === "string" ? label : "";
};

export const fetchChapter3QueryData = async (schoolId: number, section: string | null) => {
  const [week10and11Query, week12Query, week13and14Query] = await Promise.all([
    runQuery(week10and11, [schoolId, section, section]),
    runQuery(week12, [schoolId, section, section]),
    runQuery(week13and14, [schoolId, section, section]),
  ]);

  return {
    week10and11Query,
    week12Query,
    week13and14Query,
  };
};

// WEEK 10&11 ANALYSIS FUNCTIONS

/**
 * Process and return total responses for Week 10&11 Question 1.
 * @param week10and11Query - The query result for Week 10&11 responses.
 * @returns An object containing the total responses for each option in Week 10&11 Question 1.
 */
export const totalResponseForWeek10and11Q1 = (week10and11Query: any): IWeek10and11Q1Response => {
  //Calculation of total response for each option for week10and11 question1 for a school
  const week10and11Q1Response = week10and11Question1Responses(week10and11Query);

  // Destructuring the array
  const [, weekTenAndElevenQ1OptionOne = 0] = week10and11Q1Response[0] || [];
  const [, weekTenAndElevenQ1OptionTwo = 0] = week10and11Q1Response[1] || [];
  const [, weekTenAndElevenQ1OptionThree = 0] = week10and11Q1Response[2] || [];
  const [, weekTenAndElevenQ1OptionFour = 0] = week10and11Q1Response[3] || [];
  const [, weekTenAndElevenQ1OptionFive = 0] = week10and11Q1Response[4] || [];
  return {
    weekTenAndElevenQ1OptionOne,
    weekTenAndElevenQ1OptionTwo,
    weekTenAndElevenQ1OptionThree,
    weekTenAndElevenQ1OptionFour,
    weekTenAndElevenQ1OptionFive,
  };
};

/**
 * Process and return total responses for Week 10&11 Question 2.
 * @param week10and11Query - The query result for Week 10&11 responses.
 * @returns An object containing the total responses for each option in Week 10&11 Question 2.
 */
export const totalResponseForWeek10and11Q2 = (week10and11Query: any): IWeek10and11Q2Response => {
  //Calculation of total response for each option for week10and11 question2 for a school
  const week10and11Q2Response = week10and11Question2Responses(week10and11Query);

  // Destructuring the array
  const [, weekTenAndElevenQ2OptionOne = 0] = week10and11Q2Response[0] || [];
  const [, weekTenAndElevenQ2OptionTwo = 0] = week10and11Q2Response[1] || [];
  const [, weekTenAndElevenQ2OptionThree = 0] = week10and11Q2Response[2] || [];
  const [, weekTenAndElevenQ2OptionFour = 0] = week10and11Q2Response[3] || [];
  const [, weekTenAndElevenQ2OptionFive = 0] = week10and11Q2Response[4] || [];
  return {
    weekTenAndElevenQ2OptionOne,
    weekTenAndElevenQ2OptionTwo,
    weekTenAndElevenQ2OptionThree,
    weekTenAndElevenQ2OptionFour,
    weekTenAndElevenQ2OptionFive,
  };
};

/**
 * Process and return total responses for Week 10&11 Question 6.
 * @param week10and11Query - The query result for Week 10&11 responses.
 * @returns An object containing the total responses for each option in Week 10&11 Question 6.
 */
export const totalResponseForWeek10and11Q6 = (week10and11Query: any): IWeek10and11Q6Response => {
  //Calculation of total response for each option for week10and11 question6 for a school
  const week10and11Q6Response = week10and11Question6Responses(week10and11Query);

  // Destructuring the array
  const [, weekTenAndElevenQ6OptionOne = 0] = week10and11Q6Response[0] || [];
  const [, weekTenAndElevenQ6OptionTwo = 0] = week10and11Q6Response[1] || [];
  const [, weekTenAndElevenQ6OptionThree = 0] = week10and11Q6Response[2] || [];
  const [, weekTenAndElevenQ6OptionFour = 0] = week10and11Q6Response[3] || [];
  const [, weekTenAndElevenQ6OptionFive = 0] = week10and11Q6Response[4] || [];
  return {
    weekTenAndElevenQ6OptionOne,
    weekTenAndElevenQ6OptionTwo,
    weekTenAndElevenQ6OptionThree,
    weekTenAndElevenQ6OptionFour,
    weekTenAndElevenQ6OptionFive,
  };
};

// WEEK 12 ANALYSIS FUNCTIONS

/**
 * Process and return total responses for Week 12 Question 1.
 * @param week12Query - The query result for Week 12 responses.
 * @returns An object containing the total responses for each option in Week 12 Question 1.
 */
export const totalResponseForWeek12Q1 = (week12Query: any): IWeek12Q1Response => {
  //Calculation of total response for each option for week12 question1 for a school
  const week12Q1Response = week12Question1Responses(week12Query);

  // Destructuring the array
  const [, weekTwelveQ1OptionOne = 0] = week12Q1Response[0] || [];
  const [, weekTwelveQ1OptionTwo = 0] = week12Q1Response[1] || [];
  const [, weekTwelveQ1OptionThree = 0] = week12Q1Response[2] || [];
  const [, weekTwelveQ1OptionFour = 0] = week12Q1Response[3] || [];
  const [, weekTwelveQ1OptionFive = 0] = week12Q1Response[4] || [];
  return {
    weekTwelveQ1OptionOne,
    weekTwelveQ1OptionTwo,
    weekTwelveQ1OptionThree,
    weekTwelveQ1OptionFour,
    weekTwelveQ1OptionFive,
  };
};

/**
 * Process and return total responses for Week 12 Question 5.
 * @param week12Query - The query result for Week 12 responses.
 * @returns An object containing the total responses for each option in Week 12 Question 5.
 */
export const totalResponseForWeek12Q5 = (week12Query: any): IWeek12Q5Response => {
  //Calculation of total response for each option for week12 question5 for a school
  const week12Q5Response = week12Question5Responses(week12Query);

  // Destructuring the array
  const [, weekTwelveQ5OptionOne = 0] = week12Q5Response[0] || [];
  const [, weekTwelveQ5OptionTwo = 0] = week12Q5Response[1] || [];
  const [, weekTwelveQ5OptionThree = 0] = week12Q5Response[2] || [];
  const [, weekTwelveQ5OptionFour = 0] = week12Q5Response[3] || [];
  const [, weekTwelveQ5OptionFive = 0] = week12Q5Response[4] || [];
  return {
    weekTwelveQ5OptionOne,
    weekTwelveQ5OptionTwo,
    weekTwelveQ5OptionThree,
    weekTwelveQ5OptionFour,
    weekTwelveQ5OptionFive,
  };
};

// WEEK 13&14 ANALYSIS FUNCTIONS

/**
 * Analyze Week 13&14 Question 1 responses to get the recommendations and options.
 * @param week13and14Query - The query result for Week 13&14 responses.
 * @returns An object containing the options and recommendation for Week 13&14 Question 1.
 */
export const week13and14Q1Analysis = (week13and14Query: any): IWeek13and14Q1AnalysisResult => {
  const week13and14Q1Response = week13and14Question1Responses(week13and14Query);

  const weekThirteenAndFourteenQ1OptionOne = getTupleNumber(week13and14Q1Response[0], 2);
  const weekThirteenAndFourteenQ1OptionTwo = getTupleNumber(week13and14Q1Response[1], 2);
  const weekThirteenAndFourteenQ1OptionThree = getTupleNumber(week13and14Q1Response[2], 2);
  const weekThirteenAndFourteenQ1OptionFour = getTupleNumber(week13and14Q1Response[3], 2);
  const weekThirteenAndFourteenQ1OptionFive = getTupleNumber(week13and14Q1Response[4], 2);

  const week13and14Q1ResponseSorted = week13and14Q1Response.slice().sort((a, b) => b[2] - a[2]);

  const recommendationOne = getTupleLabel(week13and14Q1ResponseSorted[0]);

  return {
    weekThirteenAndFourteenQ1OptionOne,
    weekThirteenAndFourteenQ1OptionTwo,
    weekThirteenAndFourteenQ1OptionThree,
    weekThirteenAndFourteenQ1OptionFour,
    weekThirteenAndFourteenQ1OptionFive,
    recommendationOne,
  };
};

/**
 * Analyze Week 13&14 Question 2 responses to get the recommendations and options.
 * @param week13and14Query - The query result for Week 13&14 responses.
 * @returns An object containing the options and recommendation for Week 13&14 Question 2.
 */
export const week13and14Q2Analysis = (week13and14Query: any): IWeek13and14Q2AnalysisResult => {
  const week13and14Q2Response = week13and14Question2Responses(week13and14Query);

  const weekThirteenAndFourteenQ2OptionOne = getTupleNumber(week13and14Q2Response[0], 2);
  const weekThirteenAndFourteenQ2OptionTwo = getTupleNumber(week13and14Q2Response[1], 2);
  const weekThirteenAndFourteenQ2OptionThree = getTupleNumber(week13and14Q2Response[2], 2);
  const weekThirteenAndFourteenQ2OptionFour = getTupleNumber(week13and14Q2Response[3], 2);
  const weekThirteenAndFourteenQ2OptionFive = getTupleNumber(week13and14Q2Response[4], 2);

  const week13and14Q2ResponseSorted = week13and14Q2Response.slice().sort((a, b) => b[2] - a[2]);

  const recommendationTwo = getTupleLabel(week13and14Q2ResponseSorted[0]);

  return {
    weekThirteenAndFourteenQ2OptionOne,
    weekThirteenAndFourteenQ2OptionTwo,
    weekThirteenAndFourteenQ2OptionThree,
    weekThirteenAndFourteenQ2OptionFour,
    weekThirteenAndFourteenQ2OptionFive,
    recommendationTwo,
  };
};

/**
 * Analyze Week 13&14 Question 3 responses to get the recommendations and options.
 * @param week13and14Query - The query result for Week 13&14 responses.
 * @returns An object containing the options and recommendation for Week 13&14 Question 3.
 */
export const week13and14Q3Analysis = (week13and14Query: any): IWeek13and14Q3AnalysisResult => {
  const week13and14Q3Response = week13and14Question3Responses(week13and14Query);

  const weekThirteenAndFourteenQ3OptionOne = getTupleNumber(week13and14Q3Response[0], 2);
  const weekThirteenAndFourteenQ3OptionTwo = getTupleNumber(week13and14Q3Response[1], 2);
  const weekThirteenAndFourteenQ3OptionThree = getTupleNumber(week13and14Q3Response[2], 2);
  const weekThirteenAndFourteenQ3OptionFour = getTupleNumber(week13and14Q3Response[3], 2);
  const weekThirteenAndFourteenQ3OptionFive = getTupleNumber(week13and14Q3Response[4], 2);

  const week13and14Q3ResponseSorted = week13and14Q3Response.slice().sort((a, b) => b[2] - a[2]);

  const recommendationThree = getTupleLabel(week13and14Q3ResponseSorted[0]);

  return {
    weekThirteenAndFourteenQ3OptionOne,
    weekThirteenAndFourteenQ3OptionTwo,
    weekThirteenAndFourteenQ3OptionThree,
    weekThirteenAndFourteenQ3OptionFour,
    weekThirteenAndFourteenQ3OptionFive,
    recommendationThree,
  };
};

/**
 * Process and return total responses for Week 13&14 Question 8.
 * @param week13and14Query - The query result for Week 13&14 responses.
 * @returns An object containing the total responses for each option in Week 13&14 Question 8.
 */
export const totalResponseForWeek13and14Q8 = (week13and14Query: any): IWeek13and14Q8Response => {
  // Calculation of total response for each option for week13and14 question8 for a school
  const week13and14Q8Response = week13and14Question8Responses(week13and14Query);

  // Destructuring the array
  const [, weekThirteenAndFourteenQ8OptionOne = 0] = week13and14Q8Response[0] || [];
  const [, weekThirteenAndFourteenQ8OptionTwo = 0] = week13and14Q8Response[1] || [];
  const [, weekThirteenAndFourteenQ8OptionThree = 0] = week13and14Q8Response[2] || [];
  const [, weekThirteenAndFourteenQ8OptionFour = 0] = week13and14Q8Response[3] || [];
  const [, weekThirteenAndFourteenQ8OptionFive = 0] = week13and14Q8Response[4] || [];
  return {
    weekThirteenAndFourteenQ8OptionOne,
    weekThirteenAndFourteenQ8OptionTwo,
    weekThirteenAndFourteenQ8OptionThree,
    weekThirteenAndFourteenQ8OptionFour,
    weekThirteenAndFourteenQ8OptionFive,
  };
};

// UTILITY FUNCTIONS

/**
 * Build the final response object for Chapter 3 report.
 * @param analysisResults - The consolidated analysis results from all weeks.
 * @param schoolName - The name of the school.
 * @returns An object containing the complete report data for Chapter 3.
 */
export const buildFinalResponseObjectChapter3 = (
  analysisResults: IConsolidatedAnalysisResults,
  schoolName: string,
  section: string | null | undefined,
  teacher_name: string,
): IFinalResponseChapter3 => {
  const year = new Date().getFullYear();

  return {
    year,
    schoolName,
    section,
    teacherName: teacher_name,

    // Week 10&11 Q1 responses
    weekTenAndElevenQ1OptionOne: analysisResults.week10and11.weekTenAndElevenQ1OptionOne,
    weekTenAndElevenQ1OptionTwo: analysisResults.week10and11.weekTenAndElevenQ1OptionTwo,
    weekTenAndElevenQ1OptionThree: analysisResults.week10and11.weekTenAndElevenQ1OptionThree,
    weekTenAndElevenQ1OptionFour: analysisResults.week10and11.weekTenAndElevenQ1OptionFour,
    weekTenAndElevenQ1OptionFive: analysisResults.week10and11.weekTenAndElevenQ1OptionFive,

    // Week 10&11 Q2 responses
    weekTenAndElevenQ2OptionOne: analysisResults.week10and11.weekTenAndElevenQ2OptionOne,
    weekTenAndElevenQ2OptionTwo: analysisResults.week10and11.weekTenAndElevenQ2OptionTwo,
    weekTenAndElevenQ2OptionThree: analysisResults.week10and11.weekTenAndElevenQ2OptionThree,
    weekTenAndElevenQ2OptionFour: analysisResults.week10and11.weekTenAndElevenQ2OptionFour,
    weekTenAndElevenQ2OptionFive: analysisResults.week10and11.weekTenAndElevenQ2OptionFive,

    // Week 10&11 Q6 responses
    weekTenAndElevenQ6OptionOne: analysisResults.week10and11.weekTenAndElevenQ6OptionOne,
    weekTenAndElevenQ6OptionTwo: analysisResults.week10and11.weekTenAndElevenQ6OptionTwo,
    weekTenAndElevenQ6OptionThree: analysisResults.week10and11.weekTenAndElevenQ6OptionThree,
    weekTenAndElevenQ6OptionFour: analysisResults.week10and11.weekTenAndElevenQ6OptionFour,
    weekTenAndElevenQ6OptionFive: analysisResults.week10and11.weekTenAndElevenQ6OptionFive,

    // Week 12 Q1 responses
    weekTwelveQ1OptionOne: analysisResults.week12.weekTwelveQ1OptionOne,
    weekTwelveQ1OptionTwo: analysisResults.week12.weekTwelveQ1OptionTwo,
    weekTwelveQ1OptionThree: analysisResults.week12.weekTwelveQ1OptionThree,
    weekTwelveQ1OptionFour: analysisResults.week12.weekTwelveQ1OptionFour,
    weekTwelveQ1OptionFive: analysisResults.week12.weekTwelveQ1OptionFive,

    // Week 12 Q5 responses
    weekTwelveQ5OptionOne: analysisResults.week12.weekTwelveQ5OptionOne,
    weekTwelveQ5OptionTwo: analysisResults.week12.weekTwelveQ5OptionTwo,
    weekTwelveQ5OptionThree: analysisResults.week12.weekTwelveQ5OptionThree,
    weekTwelveQ5OptionFour: analysisResults.week12.weekTwelveQ5OptionFour,
    weekTwelveQ5OptionFive: analysisResults.week12.weekTwelveQ5OptionFive,

    // Week 13&14 Q1 analysis
    weekThirteenAndFourteenQ1OptionOne:
      analysisResults.week13and14.weekThirteenAndFourteenQ1OptionOne,
    weekThirteenAndFourteenQ1OptionTwo:
      analysisResults.week13and14.weekThirteenAndFourteenQ1OptionTwo,
    weekThirteenAndFourteenQ1OptionThree:
      analysisResults.week13and14.weekThirteenAndFourteenQ1OptionThree,
    weekThirteenAndFourteenQ1OptionFour:
      analysisResults.week13and14.weekThirteenAndFourteenQ1OptionFour,
    weekThirteenAndFourteenQ1OptionFive:
      analysisResults.week13and14.weekThirteenAndFourteenQ1OptionFive,

    // Week 13&14 Q2 analysis
    weekThirteenAndFourteenQ2OptionOne:
      analysisResults.week13and14.weekThirteenAndFourteenQ2OptionOne,
    weekThirteenAndFourteenQ2OptionTwo:
      analysisResults.week13and14.weekThirteenAndFourteenQ2OptionTwo,
    weekThirteenAndFourteenQ2OptionThree:
      analysisResults.week13and14.weekThirteenAndFourteenQ2OptionThree,
    weekThirteenAndFourteenQ2OptionFour:
      analysisResults.week13and14.weekThirteenAndFourteenQ2OptionFour,
    weekThirteenAndFourteenQ2OptionFive:
      analysisResults.week13and14.weekThirteenAndFourteenQ2OptionFive,

    // Week 13&14 Q3 analysis
    weekThirteenAndFourteenQ3OptionOne:
      analysisResults.week13and14.weekThirteenAndFourteenQ3OptionOne,
    weekThirteenAndFourteenQ3OptionTwo:
      analysisResults.week13and14.weekThirteenAndFourteenQ3OptionTwo,
    weekThirteenAndFourteenQ3OptionThree:
      analysisResults.week13and14.weekThirteenAndFourteenQ3OptionThree,
    weekThirteenAndFourteenQ3OptionFour:
      analysisResults.week13and14.weekThirteenAndFourteenQ3OptionFour,
    weekThirteenAndFourteenQ3OptionFive:
      analysisResults.week13and14.weekThirteenAndFourteenQ3OptionFive,

    // Week 13&14 Q8 responses
    weekThirteenAndFourteenQ8OptionOne:
      analysisResults.week13and14.weekThirteenAndFourteenQ8OptionOne,
    weekThirteenAndFourteenQ8OptionTwo:
      analysisResults.week13and14.weekThirteenAndFourteenQ8OptionTwo,
    weekThirteenAndFourteenQ8OptionThree:
      analysisResults.week13and14.weekThirteenAndFourteenQ8OptionThree,
    weekThirteenAndFourteenQ8OptionFour:
      analysisResults.week13and14.weekThirteenAndFourteenQ8OptionFour,
    weekThirteenAndFourteenQ8OptionFive:
      analysisResults.week13and14.weekThirteenAndFourteenQ8OptionFive,

    // Recommendations
    recommendationOne: analysisResults.week13and14.recommendationOne,
    recommendationTwo: analysisResults.week13and14.recommendationTwo,
    recommendationThree: analysisResults.week13and14.recommendationThree,
  };
};
