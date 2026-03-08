import {
  IWeek5Q1Response,
  IFinalResponseChapter2,
  IWeek5Q2Response,
  IWeek6Q1AnalysisResult,
  IWeek6Q2AnalysisResult,
  IWeek6Q3AnalysisResult,
  IWeek8Q1TotalPercentage,
  IWeek8Q2TotalPercentage,
  IWeek8Q6TotalPercentage,
  IWeek9Q1AnalysisResult,
  IWeek9Q2AnalysisResult,
  IWeek9Q3AnalysisResult,
  IWeek9Q7TotalResponse,
} from "../types";

import {
  week5Question1Responses,
  week5Question2Responses,
  week6Question1Responses,
  week6Question2Responses,
  week6Question3Responses,
  week8Question1Responses,
  week8Question2Responses,
  week8Question6Responses,
  week9Question1Responses,
  week9Question2Responses,
  week9Question3Responses,
  week9Question7Responses,
} from "../response-processors/chapter2";
import { runQuery } from "@/core/database/query";
import { week5, week6, week8, week9 } from "@/modules/report/grade9/queries";

const getTupleNumber = (row: any, index: number): number => {
  const value = Number(row?.[index]);
  return Number.isFinite(value) ? value : 0;
};

const getTupleLabel = (row: any): string => {
  const label = row?.[0];
  return typeof label === "string" ? label : "";
};

const splitOptionLabel = (label: string): string => label.split(") ")[1] || label;

export const fetchChapter2QueryData = async (schoolId: number, section: string | null) => {
  const [week5Query, week6Query, week8Query, week9Query] = await Promise.all([
    runQuery(week5, [schoolId, section, section]),
    runQuery(week6, [schoolId, section, section]),
    runQuery(week8, [schoolId, section, section]),
    runQuery(week9, [schoolId, section, section]),
  ]);

  return {
    week5Query,
    week6Query,
    week8Query,
    week9Query,
  };
};

// WEEK 5 ANALYSIS FUNCTIONS

/**
 * Process and return total responses for Week 5 Question 1.
 * @param week5Query - The query result for Week 5 responses.
 * @returns An object containing the total responses for each option in Week 5 Question 1.
 */
export const totalResponseForWeek5Q1 = (week5Query: any): IWeek5Q1Response => {
  //Calculation of total response for each option for week5 question1 for a school
  const week5Q1Response = week5Question1Responses(week5Query);

  // Destructuring the array
  const [, weekFiveQ1OptionOne = 0] = week5Q1Response[0] || [];
  const [, weekFiveQ1OptionTwo = 0] = week5Q1Response[1] || [];
  const [, weekFiveQ1OptionThree = 0] = week5Q1Response[2] || [];
  const [, weekFiveQ1OptionFour = 0] = week5Q1Response[3] || [];
  const [, weekFiveQ1OptionFive = 0] = week5Q1Response[4] || [];
  return {
    weekFiveQ1OptionOne,
    weekFiveQ1OptionTwo,
    weekFiveQ1OptionThree,
    weekFiveQ1OptionFour,
    weekFiveQ1OptionFive,
  };
};

/**
 * Process and return total responses for Week 5 Question 2.
 * @param week5Query - The query result for Week 5 responses.
 * @returns An object containing the total responses for each option in Week 5 Question 2.
 */
export const totalResponseForWeek5Q2 = (week5Query: any): IWeek5Q2Response => {
  //Calculation of total response for each option for week5 question2 for a school
  const week5Q2Response = week5Question2Responses(week5Query);

  // Destructuring the array
  const [, weekFiveQ2OptionOne = 0] = week5Q2Response[0] || [];
  const [, weekFiveQ2OptionTwo = 0] = week5Q2Response[1] || [];
  const [, weekFiveQ2OptionThree = 0] = week5Q2Response[2] || [];
  const [, weekFiveQ2OptionFour = 0] = week5Q2Response[3] || [];
  const [, weekFiveQ2OptionFive = 0] = week5Q2Response[4] || [];
  return {
    weekFiveQ2OptionOne,
    weekFiveQ2OptionTwo,
    weekFiveQ2OptionThree,
    weekFiveQ2OptionFour,
    weekFiveQ2OptionFive,
  };
};

// WEEK 6 ANALYSIS FUNCTIONS

/**
 * Get the top response and its percentage for Week 6 Question 1.
 * @param week6Query - The query result for Week 6 responses.
 * @returns An object containing the most responded option and its percentage.
 */
export const getTopOptionsWeek6Q1 = (week6Query: any): IWeek6Q1AnalysisResult => {
  const week6Q1Response = week6Question1Responses(week6Query);

  // Sort the array in descending order based on the response count
  const sortedResponses = week6Q1Response.slice().sort((a, b) => b[1] - a[1]);

  const bestResponse = sortedResponses[0] || [];
  const weekSixQ1MostResponse = splitOptionLabel(getTupleLabel(bestResponse));
  const weekSixQ1MostResponsePercentage = getTupleNumber(bestResponse, 1);
  return { weekSixQ1MostResponse, weekSixQ1MostResponsePercentage };
};

/**
 * Get the top response and its percentage for Week 6 Question 2.
 * @param week6Query - The query result for Week 6 responses.
 * @returns An object containing the most responded option and its percentage.
 */
export const getTopOptionsWeek6Q2 = (week6Query: any): IWeek6Q2AnalysisResult => {
  const week6Q2Response = week6Question2Responses(week6Query);

  // Sort the array in descending order based on the response count
  const sortedResponses = week6Q2Response.slice().sort((a, b) => b[1] - a[1]);

  const bestResponse = sortedResponses[0] || [];
  const weekSixQ2MostResponse = splitOptionLabel(getTupleLabel(bestResponse));
  const weekSixQ2MostResponsePercentage = getTupleNumber(bestResponse, 1);
  return { weekSixQ2MostResponse, weekSixQ2MostResponsePercentage };
};

/**
 * Analyze Week 6 Question 3 responses to calculate uncommitted, not sure, and committed values.
 * @param week6Query - The query result for Week 6 responses.
 * @returns An object containing the calculated values for uncommitted, not sure, and committed.
 */
export const Week6Q3Analysis = (week6Query: any): IWeek6Q3AnalysisResult => {
  const week6Q3Response = week6Question3Responses(week6Query);
  // Calculate the required values
  const uncommitted = getTupleNumber(week6Q3Response[0], 1) + getTupleNumber(week6Q3Response[1], 1);
  const notSure = getTupleNumber(week6Q3Response[2], 1);
  const committed = getTupleNumber(week6Q3Response[3], 1) + getTupleNumber(week6Q3Response[4], 1);
  return { uncommitted, notSure, committed };
};

// WEEK 8 ANALYSIS FUNCTIONS

/**
 * Calculate the total percentage for Week 8 Question 1.
 * @param week8Query - The query result for Week 8 responses.
 * @returns An object containing the total percentage for Week 8 Question 1.
 */
export const getTotalPercentageWeek8Q1 = (week8Query: any): IWeek8Q1TotalPercentage => {
  const week8Q1Response = week8Question1Responses(week8Query);

  // Extract percentages using indexing
  const percentageC = getTupleNumber(week8Q1Response[2], 1);
  const percentageD = getTupleNumber(week8Q1Response[3], 1);
  const percentageE = getTupleNumber(week8Q1Response[4], 1);

  // Calculate the total percentage
  const weekEightQ1TotalPercentage = percentageC + percentageD + percentageE;
  return { weekEightQ1TotalPercentage };
};

/**
 * Calculate the total percentage for Week 8 Question 2.
 * @param week8Query - The query result for Week 8 responses.
 * @returns An object containing the total percentage for Week 8 Question 2.
 */
export const getTotalPercentageWeek8Q2 = (week8Query: any): IWeek8Q2TotalPercentage => {
  const week8Q2Response = week8Question2Responses(week8Query);

  // Extract percentages using indexing
  const percentageC = getTupleNumber(week8Q2Response[2], 1);
  const percentageD = getTupleNumber(week8Q2Response[3], 1);
  const percentageE = getTupleNumber(week8Q2Response[4], 1);

  // Calculate the total percentage
  const weekEightQ2TotalPercentage = percentageC + percentageD + percentageE;
  return { weekEightQ2TotalPercentage };
};

/**
 * Calculate the total percentage for Week 8 Question 6.
 * @param week8Query - The query result for Week 8 responses.
 * @returns An object containing the total percentage for Week 8 Question 6.
 */
export const getTotalPercentageWeek8Q6 = (week8Query: any): IWeek8Q6TotalPercentage => {
  const week8Q6Response = week8Question6Responses(week8Query);

  // Extract percentages using indexing
  const percentageA = getTupleNumber(week8Q6Response[0], 1);
  const percentageB = getTupleNumber(week8Q6Response[1], 1);
  const percentageC = getTupleNumber(week8Q6Response[2], 1);

  // Calculate the total percentage
  const weekEightQ6TotalPercentage = percentageA + percentageB + percentageC;
  return { weekEightQ6TotalPercentage };
};

// WEEK 9 ANALYSIS FUNCTIONS

/**
 * Analyze Week 9 Question 1 responses to get the recommendation.
 * @param week9Query - The query result for Week 9 responses.
 * @returns An object containing the recommendation for Week 9 Question 1.
 */
export const week9Q1Analysis = (week9Query: any): IWeek9Q1AnalysisResult => {
  const week9Q1Response = week9Question1Responses(week9Query);

  const sortedResponses = week9Q1Response.slice().sort((a, b) => b[2] - a[2]);
  const recommendationOne = getTupleLabel(sortedResponses[0]);

  return {
    recommendationOne,
  };
};

/**
 * Analyze Week 9 Question 2 responses to get the recommendations and options.
 * @param week9Query - The query result for Week 9 responses.
 * @returns An object containing the options and recommendation for Week 9 Question 2.
 */
export const week9Q2Analysis = (week9Query: any): IWeek9Q2AnalysisResult => {
  const week9Q2Response = week9Question2Responses(week9Query);

  const weekNineQ2OptionOne = getTupleNumber(week9Q2Response[0], 2);
  const weekNineQ2OptionTwo = getTupleNumber(week9Q2Response[1], 2);
  const weekNineQ2OptionThree = getTupleNumber(week9Q2Response[2], 2);
  const weekNineQ2OptionFour = getTupleNumber(week9Q2Response[3], 2);
  const weekNineQ2OptionFive = getTupleNumber(week9Q2Response[4], 2);

  const week9Q2ResponseSorted = week9Q2Response.slice().sort((a, b) => b[2] - a[2]);
  const recommendationTwo = getTupleLabel(week9Q2ResponseSorted[0]);

  return {
    weekNineQ2OptionOne,
    weekNineQ2OptionTwo,
    weekNineQ2OptionThree,
    weekNineQ2OptionFour,
    weekNineQ2OptionFive,
    recommendationTwo,
  };
};

/**
 * Analyze Week 9 Question 3 responses to get the recommendation.
 * @param week9Query - The query result for Week 9 responses.
 * @returns An object containing the recommendation for Week 9 Question 3.
 */
export const week9Q3Analysis = (week9Query: any): IWeek9Q3AnalysisResult => {
  const week9Q3Response = week9Question3Responses(week9Query);

  const sortedResponses = week9Q3Response.slice().sort((a, b) => b[2] - a[2]);
  const recommendationThree = getTupleLabel(sortedResponses[0]);

  return {
    recommendationThree,
  };
};

/**
 * Calculate the total response for Week 9 Question 7.
 * @param week9Query - The query result for Week 9 responses.
 * @returns An object containing the total responses for each option in Week 9 Question 7.
 */
export const totalResponseForWeek9Q7 = (week9Query: any): IWeek9Q7TotalResponse => {
  //Calculation of total response for each option for week5 question2 for a school
  const week9Q7Response = week9Question7Responses(week9Query);

  // Destructuring the array
  const [, weekNineQ7OptionOne = 0] = week9Q7Response[0] || [];
  const [, weekNineQ7OptionTwo = 0] = week9Q7Response[1] || [];
  const [, weekNineQ7OptionThree = 0] = week9Q7Response[2] || [];
  const [, weekNineQ7OptionFour = 0] = week9Q7Response[3] || [];
  const [, weekNineQ7OptionFive = 0] = week9Q7Response[4] || [];
  return {
    weekNineQ7OptionOne,
    weekNineQ7OptionTwo,
    weekNineQ7OptionThree,
    weekNineQ7OptionFour,
    weekNineQ7OptionFive,
  };
};

// UTILITY FUNCTIONS

/**
 * Build the final response object for Chapter 2 report.
 * @param schoolName - The name of the school.
 * @returns An object containing the complete report data for Chapter 2.
 */
export const buildFinalResponseObject = (
  analysisResults: any,
  schoolName: string,
  section: string | null | undefined,
  teacher_name: string,
): IFinalResponseChapter2 => {
  const year = new Date().getFullYear();

  return {
    year,
    schoolName,
    section,
    teacherName: teacher_name,

    // Week 5 Q1 responses
    weekFiveQ1OptionOne: analysisResults.week5.weekFiveQ1OptionOne,
    weekFiveQ1OptionTwo: analysisResults.week5.weekFiveQ1OptionTwo,
    weekFiveQ1OptionThree: analysisResults.week5.weekFiveQ1OptionThree,
    weekFiveQ1OptionFour: analysisResults.week5.weekFiveQ1OptionFour,
    weekFiveQ1OptionFive: analysisResults.week5.weekFiveQ1OptionFive,

    // Week 5 Q2 responses
    weekFiveQ2OptionOne: analysisResults.week5.weekFiveQ2OptionOne,
    weekFiveQ2OptionTwo: analysisResults.week5.weekFiveQ2OptionTwo,
    weekFiveQ2OptionThree: analysisResults.week5.weekFiveQ2OptionThree,
    weekFiveQ2OptionFour: analysisResults.week5.weekFiveQ2OptionFour,
    weekFiveQ2OptionFive: analysisResults.week5.weekFiveQ2OptionFive,

    // Week 6 Q1 and Q2 responses
    weekSixQ1MostResponse: analysisResults.week6.weekSixQ1MostResponse,
    weekSixQ1MostResponsePercentage: analysisResults.week6.weekSixQ1MostResponsePercentage,
    weekSixQ2MostResponse: analysisResults.week6.weekSixQ2MostResponse,
    weekSixQ2MostResponsePercentage: analysisResults.week6.weekSixQ2MostResponsePercentage,

    // Week 6 Q3 responses
    uncommitted: analysisResults.week6.uncommitted,
    notSure: analysisResults.week6.notSure,
    committed: analysisResults.week6.committed,

    // Week 8 responses
    weekEightQ1TotalPercentage: analysisResults.week8.weekEightQ1TotalPercentage,
    weekEightQ2TotalPercentage: analysisResults.week8.weekEightQ2TotalPercentage,
    weekEightQ6TotalPercentage: analysisResults.week8.weekEightQ6TotalPercentage,

    // Week 9 Q2 responses
    weekNineQ2OptionOne: analysisResults.week9.weekNineQ2OptionOne,
    weekNineQ2OptionTwo: analysisResults.week9.weekNineQ2OptionTwo,
    weekNineQ2OptionThree: analysisResults.week9.weekNineQ2OptionThree,
    weekNineQ2OptionFour: analysisResults.week9.weekNineQ2OptionFour,
    weekNineQ2OptionFive: analysisResults.week9.weekNineQ2OptionFive,

    // Week 9 Q7 responses
    weekNineQ7OptionOne: analysisResults.week9.weekNineQ7OptionOne,
    weekNineQ7OptionTwo: analysisResults.week9.weekNineQ7OptionTwo,
    weekNineQ7OptionThree: analysisResults.week9.weekNineQ7OptionThree,
    weekNineQ7OptionFour: analysisResults.week9.weekNineQ7OptionFour,
    weekNineQ7OptionFive: analysisResults.week9.weekNineQ7OptionFive,

    // Week 9 recommendations
    recommendationOne: analysisResults.week9.recommendationOne,
    recommendationTwo: analysisResults.week9.recommendationTwo,
    recommendationThree: analysisResults.week9.recommendationThree,
  };
};
