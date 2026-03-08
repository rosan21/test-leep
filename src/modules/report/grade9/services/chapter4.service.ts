import {
  IWeek15Q1Response,
  IWeek15Q5Response,
  IWeek16Q1Response,
  IWeek16Q2Response,
  IWeek16Q6Response,
  IWeek17Q1AnalysisResult,
  IWeek17Q2AnalysisResult,
  IWeek17Q3AnalysisResult,
  IWeek17Q5AnalysisResult,
  IWeek17Q6Response,
  IConsolidatedAnalysisResultsChapter4,
  IFinalResponseChapter4,
} from "../types";

import {
  week15Question1Responses,
  week15Question5Responses,
  week16Question1Responses,
  week16Question2Responses,
  week16Question6Responses,
  week17Question1Responses,
  week17Question2Responses,
  week17Question3Responses,
  week17Question5Responses,
  week17Question6Responses,
} from "../response-processors/chapter4";
import { runQuery } from "@/core/database/query";
import { week15, week16, week17 } from "@/modules/report/grade9/queries";

const getTupleNumber = (row: any, index: number): number => {
  const value = Number(row?.[index]);
  return Number.isFinite(value) ? value : 0;
};

const getTupleLabel = (row: any): string => {
  const label = row?.[1];
  return typeof label === "string" ? label : "";
};

export const fetchChapter4QueryData = async (schoolId: number, section: string | null) => {
  const [week15Query, week16Query, week17Query] = await Promise.all([
    runQuery(week15, [schoolId, section, section]),
    runQuery(week16, [schoolId, section, section]),
    runQuery(week17, [schoolId, section, section]),
  ]);

  return {
    week15Query,
    week16Query,
    week17Query,
  };
};

// WEEK 15 ANALYSIS FUNCTIONS

/**
 * Aggregates responses for Week 15 Question 1.
 * @param week15Query - The query result for Week 15.
 * @returns An object containing the total responses for each option.
 */
export const totalResponseForWeek15Q1 = (week15Query: any): IWeek15Q1Response => {
  const week15Q1Response = week15Question1Responses(week15Query);

  const [, weekFifteenQ1OptionOne = 0] = week15Q1Response[0] || [];
  const [, weekFifteenQ1OptionTwo = 0] = week15Q1Response[1] || [];
  const [, weekFifteenQ1OptionThree = 0] = week15Q1Response[2] || [];
  const [, weekFifteenQ1OptionFour = 0] = week15Q1Response[3] || [];
  const [, weekFifteenQ1OptionFive = 0] = week15Q1Response[4] || [];

  return {
    weekFifteenQ1OptionOne,
    weekFifteenQ1OptionTwo,
    weekFifteenQ1OptionThree,
    weekFifteenQ1OptionFour,
    weekFifteenQ1OptionFive,
  };
};

/**
 * Aggregates responses for Week 15 Question 5.
 * @param week15Query - The query result for Week 15.
 * @return An object containing the total responses for each option.
 */
export const totalResponseForWeek15Q5 = (week15Query: any): IWeek15Q5Response => {
  const week15Q5Response = week15Question5Responses(week15Query);

  const [, weekFifteenQ5OptionOne = 0] = week15Q5Response[0] || [];
  const [, weekFifteenQ5OptionTwo = 0] = week15Q5Response[1] || [];
  const [, weekFifteenQ5OptionThree = 0] = week15Q5Response[2] || [];
  const [, weekFifteenQ5OptionFour = 0] = week15Q5Response[3] || [];
  const [, weekFifteenQ5OptionFive = 0] = week15Q5Response[4] || [];

  return {
    weekFifteenQ5OptionOne,
    weekFifteenQ5OptionTwo,
    weekFifteenQ5OptionThree,
    weekFifteenQ5OptionFour,
    weekFifteenQ5OptionFive,
  };
};

// WEEK 16 ANALYSIS FUNCTIONS

/**
 * Aggregates responses for Week 16 Question 1.
 * @param week16Query - The query result for Week 16.
 * @return An object containing the total responses for each option.
 */
export const totalResponseForWeek16Q1 = (week16Query: any): IWeek16Q1Response => {
  const week16Q1Response = week16Question1Responses(week16Query);

  const [, weekSixteenQ1OptionOne = 0] = week16Q1Response[0] || [];
  const [, weekSixteenQ1OptionTwo = 0] = week16Q1Response[1] || [];
  const [, weekSixteenQ1OptionThree = 0] = week16Q1Response[2] || [];
  const [, weekSixteenQ1OptionFour = 0] = week16Q1Response[3] || [];
  const [, weekSixteenQ1OptionFive = 0] = week16Q1Response[4] || [];

  return {
    weekSixteenQ1OptionOne,
    weekSixteenQ1OptionTwo,
    weekSixteenQ1OptionThree,
    weekSixteenQ1OptionFour,
    weekSixteenQ1OptionFive,
  };
};

/**
 * Aggregates responses for Week 16 Question 2.
 * @param week16Query - The query result for Week 16.
 * @return An object containing the total responses for each option.
 */
export const totalResponseForWeek16Q2 = (week16Query: any): IWeek16Q2Response => {
  const week16Q2Response = week16Question2Responses(week16Query);

  const [, weekSixteenQ2OptionOne = 0] = week16Q2Response[0] || [];
  const [, weekSixteenQ2OptionTwo = 0] = week16Q2Response[1] || [];
  const [, weekSixteenQ2OptionThree = 0] = week16Q2Response[2] || [];
  const [, weekSixteenQ2OptionFour = 0] = week16Q2Response[3] || [];
  const [, weekSixteenQ2OptionFive = 0] = week16Q2Response[4] || [];

  return {
    weekSixteenQ2OptionOne,
    weekSixteenQ2OptionTwo,
    weekSixteenQ2OptionThree,
    weekSixteenQ2OptionFour,
    weekSixteenQ2OptionFive,
  };
};

/**
 * Aggregates responses for Week 16 Question 6.
 * @param week16Query - The query result for Week 16.
 * @return An object containing the total responses for each option.
 */
export const totalResponseForWeek16Q6 = (week16Query: any): IWeek16Q6Response => {
  const week16Q6Response = week16Question6Responses(week16Query);

  const [, weekSixteenQ6OptionOne = 0] = week16Q6Response[0] || [];
  const [, weekSixteenQ6OptionTwo = 0] = week16Q6Response[1] || [];
  const [, weekSixteenQ6OptionThree = 0] = week16Q6Response[2] || [];
  const [, weekSixteenQ6OptionFour = 0] = week16Q6Response[3] || [];
  const [, weekSixteenQ6OptionFive = 0] = week16Q6Response[4] || [];

  return {
    weekSixteenQ6OptionOne,
    weekSixteenQ6OptionTwo,
    weekSixteenQ6OptionThree,
    weekSixteenQ6OptionFour,
    weekSixteenQ6OptionFive,
  };
};

// WEEK 17 ANALYSIS FUNCTIONS

/**
 * Analyzes Week 17 Question 1 responses.
 * @param week17Query - The query result for Week 17.
 * @returns An object containing the analysis results for Week 17 Question 1.
 */
export const week17Q1Analysis = (week17Query: any): IWeek17Q1AnalysisResult => {
  const week17Q1Response = week17Question1Responses(week17Query);

  const weekSeventeenQ1OptionOne = getTupleNumber(week17Q1Response[0], 2);
  const weekSeventeenQ1OptionTwo = getTupleNumber(week17Q1Response[1], 2);
  const weekSeventeenQ1OptionThree = getTupleNumber(week17Q1Response[2], 2);
  const weekSeventeenQ1OptionFour = getTupleNumber(week17Q1Response[3], 2);
  const weekSeventeenQ1OptionFive = getTupleNumber(week17Q1Response[4], 2);

  const week17Q1ResponseSorted = week17Q1Response.slice().sort((a, b) => b[2] - a[2]);
  const recommendationOne = getTupleLabel(week17Q1ResponseSorted[0]);

  return {
    weekSeventeenQ1OptionOne,
    weekSeventeenQ1OptionTwo,
    weekSeventeenQ1OptionThree,
    weekSeventeenQ1OptionFour,
    weekSeventeenQ1OptionFive,
    recommendationOne,
  };
};

/**
 * Analyzes Week 17 Question 2 responses.
 * @param week17Query - The query result for Week 17.
 * @returns An object containing the analysis results for Week 17 Question 2.
 */
export const week17Q2Analysis = (week17Query: any): IWeek17Q2AnalysisResult => {
  const week17Q2Response = week17Question2Responses(week17Query);
  const week17Q2ResponseSorted = week17Q2Response.slice().sort((a, b) => b[2] - a[2]);
  const recommendationTwo = getTupleLabel(week17Q2ResponseSorted[0]);

  return {
    recommendationTwo,
  };
};

/**
 * Analyzes Week 17 Question 3 responses.
 * @param week17Query - The query result for Week 17.
 * @returns An object containing the analysis results for Week 17 Question 3.
 */
export const week17Q3Analysis = (week17Query: any): IWeek17Q3AnalysisResult => {
  const week17Q3Response = week17Question3Responses(week17Query);

  const weekSeventeenQ3OptionOne = getTupleNumber(week17Q3Response[0], 2);
  const weekSeventeenQ3OptionTwo = getTupleNumber(week17Q3Response[1], 2);
  const weekSeventeenQ3OptionThree = getTupleNumber(week17Q3Response[2], 2);
  const weekSeventeenQ3OptionFour = getTupleNumber(week17Q3Response[3], 2);
  const weekSeventeenQ3OptionFive = getTupleNumber(week17Q3Response[4], 2);

  const week17Q3ResponseSorted = week17Q3Response.slice().sort((a, b) => b[2] - a[2]);
  const recommendationThree = getTupleLabel(week17Q3ResponseSorted[0]);

  return {
    weekSeventeenQ3OptionOne,
    weekSeventeenQ3OptionTwo,
    weekSeventeenQ3OptionThree,
    weekSeventeenQ3OptionFour,
    weekSeventeenQ3OptionFive,
    recommendationThree,
  };
};

/**
 * Analyzes Week 17 Question 5 responses.
 * @param week17Query - The query result for Week 17.
 * @returns An object containing the analysis results for Week 17 Question 5.
 */
export const week17Q5Analysis = (week17Query: any): IWeek17Q5AnalysisResult => {
  const week17Q5Response = week17Question5Responses(week17Query);
  const week17Q5ResponseSorted = week17Q5Response.slice().sort((a, b) => b[2] - a[2]);
  const recommendationFour = getTupleLabel(week17Q5ResponseSorted[0]);

  return {
    recommendationFour,
  };
};

/**
 * Aggregates responses for Week 17 Question 6.
 * @param week17Query - The query result for Week 17.
 * @return An object containing the total responses for each option.
 */
export const totalResponseForWeek17Q6 = (week17Query: any): IWeek17Q6Response => {
  const week17Q6Response = week17Question6Responses(week17Query);

  const [, weekSeventeenQ6OptionOne = 0] = week17Q6Response[0] || [];
  const [, weekSeventeenQ6OptionTwo = 0] = week17Q6Response[1] || [];
  const [, weekSeventeenQ6OptionThree = 0] = week17Q6Response[2] || [];
  const [, weekSeventeenQ6OptionFour = 0] = week17Q6Response[3] || [];
  const [, weekSeventeenQ6OptionFive = 0] = week17Q6Response[4] || [];

  return {
    weekSeventeenQ6OptionOne,
    weekSeventeenQ6OptionTwo,
    weekSeventeenQ6OptionThree,
    weekSeventeenQ6OptionFour,
    weekSeventeenQ6OptionFive,
  };
};

// UTILITY FUNCTIONS

/**
 * Builds the final response object for Chapter 4.
 * @param analysisResults - The consolidated analysis results for Chapter 4.
 * @param schoolName - The name of the school.
 * @returns An object containing the final response for Chapter 4.
 */
export const buildFinalResponseObjectChapter4 = (
  analysisResults: IConsolidatedAnalysisResultsChapter4,
  schoolName: string,
  section: string | null | undefined,
  teacher_name: string,
): IFinalResponseChapter4 => {
  const year = new Date().getFullYear();

  return {
    year,
    schoolName,
    section,
    teacherName: teacher_name,

    // Week 15 responses
    weekFifteenQ1OptionOne: analysisResults.week15.weekFifteenQ1OptionOne,
    weekFifteenQ1OptionTwo: analysisResults.week15.weekFifteenQ1OptionTwo,
    weekFifteenQ1OptionThree: analysisResults.week15.weekFifteenQ1OptionThree,
    weekFifteenQ1OptionFour: analysisResults.week15.weekFifteenQ1OptionFour,
    weekFifteenQ1OptionFive: analysisResults.week15.weekFifteenQ1OptionFive,
    weekFifteenQ5OptionOne: analysisResults.week15.weekFifteenQ5OptionOne,
    weekFifteenQ5OptionTwo: analysisResults.week15.weekFifteenQ5OptionTwo,
    weekFifteenQ5OptionThree: analysisResults.week15.weekFifteenQ5OptionThree,
    weekFifteenQ5OptionFour: analysisResults.week15.weekFifteenQ5OptionFour,
    weekFifteenQ5OptionFive: analysisResults.week15.weekFifteenQ5OptionFive,

    // Week 16 responses
    weekSixteenQ1OptionOne: analysisResults.week16.weekSixteenQ1OptionOne,
    weekSixteenQ1OptionTwo: analysisResults.week16.weekSixteenQ1OptionTwo,
    weekSixteenQ1OptionThree: analysisResults.week16.weekSixteenQ1OptionThree,
    weekSixteenQ1OptionFour: analysisResults.week16.weekSixteenQ1OptionFour,
    weekSixteenQ1OptionFive: analysisResults.week16.weekSixteenQ1OptionFive,
    weekSixteenQ2OptionOne: analysisResults.week16.weekSixteenQ2OptionOne,
    weekSixteenQ2OptionTwo: analysisResults.week16.weekSixteenQ2OptionTwo,
    weekSixteenQ2OptionThree: analysisResults.week16.weekSixteenQ2OptionThree,
    weekSixteenQ2OptionFour: analysisResults.week16.weekSixteenQ2OptionFour,
    weekSixteenQ2OptionFive: analysisResults.week16.weekSixteenQ2OptionFive,
    weekSixteenQ6OptionOne: analysisResults.week16.weekSixteenQ6OptionOne,
    weekSixteenQ6OptionTwo: analysisResults.week16.weekSixteenQ6OptionTwo,
    weekSixteenQ6OptionThree: analysisResults.week16.weekSixteenQ6OptionThree,
    weekSixteenQ6OptionFour: analysisResults.week16.weekSixteenQ6OptionFour,
    weekSixteenQ6OptionFive: analysisResults.week16.weekSixteenQ6OptionFive,

    // Week 17 responses
    weekSeventeenQ1OptionOne: analysisResults.week17.weekSeventeenQ1OptionOne,
    weekSeventeenQ1OptionTwo: analysisResults.week17.weekSeventeenQ1OptionTwo,
    weekSeventeenQ1OptionThree: analysisResults.week17.weekSeventeenQ1OptionThree,
    weekSeventeenQ1OptionFour: analysisResults.week17.weekSeventeenQ1OptionFour,
    weekSeventeenQ1OptionFive: analysisResults.week17.weekSeventeenQ1OptionFive,
    weekSeventeenQ3OptionOne: analysisResults.week17.weekSeventeenQ3OptionOne,
    weekSeventeenQ3OptionTwo: analysisResults.week17.weekSeventeenQ3OptionTwo,
    weekSeventeenQ3OptionThree: analysisResults.week17.weekSeventeenQ3OptionThree,
    weekSeventeenQ3OptionFour: analysisResults.week17.weekSeventeenQ3OptionFour,
    weekSeventeenQ3OptionFive: analysisResults.week17.weekSeventeenQ3OptionFive,
    weekSeventeenQ6OptionOne: analysisResults.week17.weekSeventeenQ6OptionOne,
    weekSeventeenQ6OptionTwo: analysisResults.week17.weekSeventeenQ6OptionTwo,
    weekSeventeenQ6OptionThree: analysisResults.week17.weekSeventeenQ6OptionThree,
    weekSeventeenQ6OptionFour: analysisResults.week17.weekSeventeenQ6OptionFour,
    weekSeventeenQ6OptionFive: analysisResults.week17.weekSeventeenQ6OptionFive,

    // Recommendations
    recommendationOne: analysisResults.week17.recommendationOne,
    recommendationTwo: analysisResults.week17.recommendationTwo,
    recommendationThree: analysisResults.week17.recommendationThree,
    recommendationFour: analysisResults.week17.recommendationFour,
  };
};
