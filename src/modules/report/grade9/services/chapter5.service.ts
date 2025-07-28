// ============================================================================
// TYPE IMPORTS
// ============================================================================
import {
  IWeek18Q1Response,
  IWeek18Q2Response,
  IWeek18Q5Response,
  IWeek18Q7Response,
  IWeek19Q1Response,
  IWeek19Q2Response,
  IWeek19Q6Response,
  IWeek20Q1Response,
  IWeek20Q5Response,
  IWeek21Q1Response,
  IWeek21Q2Response,
  IWeek21Q3Response,
  IWeek21Q4Response,
  IConsolidatedAnalysisResultsChapter5,
  IFinalResponseChapter5,
} from "../types";

// ============================================================================
// PROCESSOR IMPORTS
// ============================================================================
import {
  week18Question1Responses,
  week18Question2Responses,
  week18Question5Responses,
  week18Question7Responses,
  week19Question1Responses,
  week19Question2Responses,
  week19Question6Responses,
  week20Question1Responses,
  week20Question5Responses,
  week21Question1Responses,
  week21Question2Responses,
  week21Question3Responses,
  week21Question4Responses,
} from "../response-processors/chapter5";

// ============================================================================
// WEEK 18 ANALYSIS FUNCTIONS
// ============================================================================

/**
 * Aggregates responses for Week 18 Question 1.
 * @param week18Query - The query result for Week 18.
 * @returns An object containing the total responses for each option.
 */
export const totalResponseForWeek18Q1 = (week18Query: any): IWeek18Q1Response => {
  const week18Q1Response = week18Question1Responses(week18Query);

  const [, weekEighteenQ1OptionOne] = week18Q1Response[0];
  const [, weekEighteenQ1OptionTwo] = week18Q1Response[1];
  const [, weekEighteenQ1OptionThree] = week18Q1Response[2];
  const [, weekEighteenQ1OptionFour] = week18Q1Response[3];
  const [, weekEighteenQ1OptionFive] = week18Q1Response[4];

  return {
    weekEighteenQ1OptionOne,
    weekEighteenQ1OptionTwo,
    weekEighteenQ1OptionThree,
    weekEighteenQ1OptionFour,
    weekEighteenQ1OptionFive,
  };
};

/**
 * Aggregates responses for Week 18 Question 2.
 * @param week18Query - The query result for Week 18.
 * @returns An object containing the total responses for each option.
 */
export const totalResponseForWeek18Q2 = (week18Query: any): IWeek18Q2Response => {
  const week18Q2Response = week18Question2Responses(week18Query);

  const [, weekEighteenQ2OptionOne] = week18Q2Response[0];
  const [, weekEighteenQ2OptionTwo] = week18Q2Response[1];
  const [, weekEighteenQ2OptionThree] = week18Q2Response[2];
  const [, weekEighteenQ2OptionFour] = week18Q2Response[3];
  const [, weekEighteenQ2OptionFive] = week18Q2Response[4];

  return {
    weekEighteenQ2OptionOne,
    weekEighteenQ2OptionTwo,
    weekEighteenQ2OptionThree,
    weekEighteenQ2OptionFour,
    weekEighteenQ2OptionFive,
  };
};

/**
 * Aggregates responses for Week 18 Question 5.
 * @param week18Query - The query result for Week 18.
 * @returns An object containing the total responses for each option.
 */
export const totalResponseForWeek18Q5 = (week18Query: any): IWeek18Q5Response => {
  const week18Q5Response = week18Question5Responses(week18Query);

  const [, weekEighteenQ5OptionOne] = week18Q5Response[0];
  const [, weekEighteenQ5OptionTwo] = week18Q5Response[1];
  const [, weekEighteenQ5OptionThree] = week18Q5Response[2];
  const [, weekEighteenQ5OptionFour] = week18Q5Response[3];
  const [, weekEighteenQ5OptionFive] = week18Q5Response[4];

  return {
    weekEighteenQ5OptionOne,
    weekEighteenQ5OptionTwo,
    weekEighteenQ5OptionThree,
    weekEighteenQ5OptionFour,
    weekEighteenQ5OptionFive,
  };
};

/**
 * Aggregates responses for Week 18 Question 7.
 * @param week18Query - The query result for Week 18.
 * @returns An object containing the total responses for each option.
 */
export const totalResponseForWeek18Q7 = (week18Query: any): IWeek18Q7Response => {
  const week18Q7Response = week18Question7Responses(week18Query);

  const [, weekEighteenQ7OptionOne] = week18Q7Response[0];
  const [, weekEighteenQ7OptionTwo] = week18Q7Response[1];
  const [, weekEighteenQ7OptionThree] = week18Q7Response[2];
  const [, weekEighteenQ7OptionFour] = week18Q7Response[3];
  const [, weekEighteenQ7OptionFive] = week18Q7Response[4];

  return {
    weekEighteenQ7OptionOne,
    weekEighteenQ7OptionTwo,
    weekEighteenQ7OptionThree,
    weekEighteenQ7OptionFour,
    weekEighteenQ7OptionFive,
  };
};

/**
 * Aggregates responses for Week 19 Question 1.
 * @param week19Query - The query result for Week 19.
 * @returns An object containing the total responses for each option.
 */
export const totalResponseForWeek19Q1 = (week19Query: any): IWeek19Q1Response => {
  const week19Q1Response = week19Question1Responses(week19Query);

  const [, weekNineteenQ1OptionOne] = week19Q1Response[0];
  const [, weekNineteenQ1OptionTwo] = week19Q1Response[1];
  const [, weekNineteenQ1OptionThree] = week19Q1Response[2];
  const [, weekNineteenQ1OptionFour] = week19Q1Response[3];
  const [, weekNineteenQ1OptionFive] = week19Q1Response[4];

  return {
    weekNineteenQ1OptionOne,
    weekNineteenQ1OptionTwo,
    weekNineteenQ1OptionThree,
    weekNineteenQ1OptionFour,
    weekNineteenQ1OptionFive,
  };
};

/**
 * Aggregates responses for Week 19 Question 2.
 * @param week19Query - The query result for Week 19.
 * @returns An object containing the total responses for each option.
 */
export const totalResponseForWeek19Q2 = (week19Query: any): IWeek19Q2Response => {
  const week19Q2Response = week19Question2Responses(week19Query);

  const [, weekNineteenQ2OptionOne] = week19Q2Response[0];
  const [, weekNineteenQ2OptionTwo] = week19Q2Response[1];
  const [, weekNineteenQ2OptionThree] = week19Q2Response[2];
  const [, weekNineteenQ2OptionFour] = week19Q2Response[3];
  const [, weekNineteenQ2OptionFive] = week19Q2Response[4];

  return {
    weekNineteenQ2OptionOne,
    weekNineteenQ2OptionTwo,
    weekNineteenQ2OptionThree,
    weekNineteenQ2OptionFour,
    weekNineteenQ2OptionFive,
  };
};

/**
 * Aggregates responses for Week 19 Question 6.
 * @param week19Query - The query result for Week 19.
 * @returns An object containing the total responses for each option.
 */
export const totalResponseForWeek19Q6 = (week19Query: any): IWeek19Q6Response => {
  const week19Q6Response = week19Question6Responses(week19Query);

  const [, weekNineteenQ6OptionOne] = week19Q6Response[0];
  const [, weekNineteenQ6OptionTwo] = week19Q6Response[1];
  const [, weekNineteenQ6OptionThree] = week19Q6Response[2];
  const [, weekNineteenQ6OptionFour] = week19Q6Response[3];
  const [, weekNineteenQ6OptionFive] = week19Q6Response[4];

  return {
    weekNineteenQ6OptionOne,
    weekNineteenQ6OptionTwo,
    weekNineteenQ6OptionThree,
    weekNineteenQ6OptionFour,
    weekNineteenQ6OptionFive,
  };
};

/**
 * Aggregates responses for Week 20 Question 1.
 * @param week20Query - The query result for Week 20.
 * @returns An object containing the total responses for each option.
 */
export const totalResponseForWeek20Q1 = (week20Query: any): IWeek20Q1Response => {
  const week20Q1Response = week20Question1Responses(week20Query);

  const [, weekTwentyQ1OptionOne] = week20Q1Response[0];
  const [, weekTwentyQ1OptionTwo] = week20Q1Response[1];
  const [, weekTwentyQ1OptionThree] = week20Q1Response[2];
  const [, weekTwentyQ1OptionFour] = week20Q1Response[3];
  const [, weekTwentyQ1OptionFive] = week20Q1Response[4];

  return {
    weekTwentyQ1OptionOne,
    weekTwentyQ1OptionTwo,
    weekTwentyQ1OptionThree,
    weekTwentyQ1OptionFour,
    weekTwentyQ1OptionFive,
  };
};

/**
 * Aggregates responses for Week 20 Question 5.
 * @param week20Query - The query result for Week 20.
 * @returns An object containing the total responses for each option.
 */
export const totalResponseForWeek20Q5 = (week20Query: any): IWeek20Q5Response => {
  const week20Q5Response = week20Question5Responses(week20Query);

  const [, weekTwentyQ5OptionOne] = week20Q5Response[0];
  const [, weekTwentyQ5OptionTwo] = week20Q5Response[1];
  const [, weekTwentyQ5OptionThree] = week20Q5Response[2];
  const [, weekTwentyQ5OptionFour] = week20Q5Response[3];
  const [, weekTwentyQ5OptionFive] = week20Q5Response[4];

  return {
    weekTwentyQ5OptionOne,
    weekTwentyQ5OptionTwo,
    weekTwentyQ5OptionThree,
    weekTwentyQ5OptionFour,
    weekTwentyQ5OptionFive,
  };
};

/**
 * Aggregates responses for Week 21 Question 1.
 * @param week21Query - The query result for Week 21.
 * @returns An object containing the total responses for each option.
 */
export const totalResponseForWeek21Q1 = (week21Query: any): IWeek21Q1Response => {
  const week21Q1Response = week21Question1Responses(week21Query);

  const [
    [, , weekTwentyOneQ1OptionOne],
    [, , weekTwentyOneQ1OptionTwo],
    [, , weekTwentyOneQ1OptionThree],
    [, , weekTwentyOneQ1OptionFour],
    [, , weekTwentyOneQ1OptionFive],
  ] = week21Q1Response;

  const week21Q1ResponseSorted = week21Q1Response.slice().sort((a, b) => b[2] - a[2]);
  const [[, recommendationOne]] = week21Q1ResponseSorted;

  return {
    weekTwentyOneQ1OptionOne,
    weekTwentyOneQ1OptionTwo,
    weekTwentyOneQ1OptionThree,
    weekTwentyOneQ1OptionFour,
    weekTwentyOneQ1OptionFive,
    recommendationOne,
  };
};

/**
 * Analyzes Week 21 Question 2 responses.
 * @param week21Query - The query result for Week 17.
 * @returns An object containing the analysis results for Week 17 Question 2.
 */
export const week21Q2Analysis = (week21Query: any): IWeek21Q2Response => {
  const week21Q2Response = week21Question2Responses(week21Query);
  const week21Q2ResponseSorted = week21Q2Response.slice().sort((a, b) => b[2] - a[2]);
  const [[, recommendationTwo]] = week21Q2ResponseSorted;

  return {
    recommendationTwo,
  };
};

/**
 * Analyzes Week 21 Question 3 responses.
 * @param week21Query - The query result for Week 21.
 * @returns An object containing the analysis results for Week 21 Question 3.
 */
export const week21Q3Analysis = (week21Query: any): IWeek21Q3Response => {
  const week21Q3Response = week21Question3Responses(week21Query);
  const week21Q3ResponseSorted = week21Q3Response.slice().sort((a, b) => b[2] - a[2]);
  const [[, recommendationThree]] = week21Q3ResponseSorted;

  return {
    recommendationThree,
  };
};

/**
 * Analyzes Week 21 Question 4 responses.
 * @param week21Query - The query result for Week 21.
 * @returns An object containing the analysis results for Week 21 Question 4.
 */
export const week21Q4Analysis = (week21Query: any): IWeek21Q4Response => {
  const week21Q4Response = week21Question4Responses(week21Query);
  const week21Q4ResponseSorted = week21Q4Response.slice().sort((a, b) => b[2] - a[2]);
  const [[, recommendationFour]] = week21Q4ResponseSorted;

  return {
    recommendationFour,
  };
};

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

/**
 * Builds the final response object for Chapter 5.
 * @param analysisResults - The consolidated analysis results for Chapter 5.
 * @param schoolName - The name of the school.
 * @returns An object containing the final response for Chapter 5.
 */
export const buildFinalResponseObjectChapter5 = (
  analysisResults: IConsolidatedAnalysisResultsChapter5,
  schoolName: string,
  section: string | null | undefined,
  teacher_name: string,
): IFinalResponseChapter5 => {
  const year = new Date().getFullYear();

  return {
    year,
    schoolName,
    section,
    teacherName: teacher_name,

    // Week 18 responses
    weekEighteenQ1OptionOne: analysisResults.week18.weekEighteenQ1OptionOne,
    weekEighteenQ1OptionTwo: analysisResults.week18.weekEighteenQ1OptionTwo,
    weekEighteenQ1OptionThree: analysisResults.week18.weekEighteenQ1OptionThree,
    weekEighteenQ1OptionFour: analysisResults.week18.weekEighteenQ1OptionFour,
    weekEighteenQ1OptionFive: analysisResults.week18.weekEighteenQ1OptionFive,
    weekEighteenQ2OptionOne: analysisResults.week18.weekEighteenQ2OptionOne,
    weekEighteenQ2OptionTwo: analysisResults.week18.weekEighteenQ2OptionTwo,
    weekEighteenQ2OptionThree: analysisResults.week18.weekEighteenQ2OptionThree,
    weekEighteenQ2OptionFour: analysisResults.week18.weekEighteenQ2OptionFour,
    weekEighteenQ2OptionFive: analysisResults.week18.weekEighteenQ2OptionFive,
    weekEighteenQ5OptionOne: analysisResults.week18.weekEighteenQ5OptionOne,
    weekEighteenQ5OptionTwo: analysisResults.week18.weekEighteenQ5OptionTwo,
    weekEighteenQ5OptionThree: analysisResults.week18.weekEighteenQ5OptionThree,
    weekEighteenQ5OptionFour: analysisResults.week18.weekEighteenQ5OptionFour,
    weekEighteenQ5OptionFive: analysisResults.week18.weekEighteenQ5OptionFive,
    weekEighteenQ7OptionOne: analysisResults.week18.weekEighteenQ7OptionOne,
    weekEighteenQ7OptionTwo: analysisResults.week18.weekEighteenQ7OptionTwo,
    weekEighteenQ7OptionThree: analysisResults.week18.weekEighteenQ7OptionThree,
    weekEighteenQ7OptionFour: analysisResults.week18.weekEighteenQ7OptionFour,
    weekEighteenQ7OptionFive: analysisResults.week18.weekEighteenQ7OptionFive,

    // Week 19 responses
    weekNineteenQ1OptionOne: analysisResults.week19.weekNineteenQ1OptionOne,
    weekNineteenQ1OptionTwo: analysisResults.week19.weekNineteenQ1OptionTwo,
    weekNineteenQ1OptionThree: analysisResults.week19.weekNineteenQ1OptionThree,
    weekNineteenQ1OptionFour: analysisResults.week19.weekNineteenQ1OptionFour,
    weekNineteenQ1OptionFive: analysisResults.week19.weekNineteenQ1OptionFive,
    weekNineteenQ2OptionOne: analysisResults.week19.weekNineteenQ2OptionOne,
    weekNineteenQ2OptionTwo: analysisResults.week19.weekNineteenQ2OptionTwo,
    weekNineteenQ2OptionThree: analysisResults.week19.weekNineteenQ2OptionThree,
    weekNineteenQ2OptionFour: analysisResults.week19.weekNineteenQ2OptionFour,
    weekNineteenQ2OptionFive: analysisResults.week19.weekNineteenQ2OptionFive,
    weekNineteenQ6OptionOne: analysisResults.week19.weekNineteenQ6OptionOne,
    weekNineteenQ6OptionTwo: analysisResults.week19.weekNineteenQ6OptionTwo,
    weekNineteenQ6OptionThree: analysisResults.week19.weekNineteenQ6OptionThree,
    weekNineteenQ6OptionFour: analysisResults.week19.weekNineteenQ6OptionFour,
    weekNineteenQ6OptionFive: analysisResults.week19.weekNineteenQ6OptionFive,

    // Week 20 responses
    weekTwentyQ1OptionOne: analysisResults.week20.weekTwentyQ1OptionOne,
    weekTwentyQ1OptionTwo: analysisResults.week20.weekTwentyQ1OptionTwo,
    weekTwentyQ1OptionThree: analysisResults.week20.weekTwentyQ1OptionThree,
    weekTwentyQ1OptionFour: analysisResults.week20.weekTwentyQ1OptionFour,
    weekTwentyQ1OptionFive: analysisResults.week20.weekTwentyQ1OptionFive,
    weekTwentyQ5OptionOne: analysisResults.week20.weekTwentyQ5OptionOne,
    weekTwentyQ5OptionTwo: analysisResults.week20.weekTwentyQ5OptionTwo,
    weekTwentyQ5OptionThree: analysisResults.week20.weekTwentyQ5OptionThree,
    weekTwentyQ5OptionFour: analysisResults.week20.weekTwentyQ5OptionFour,
    weekTwentyQ5OptionFive: analysisResults.week20.weekTwentyQ5OptionFive,

    // Week 21 responses
    weekTwentyOneQ1OptionOne: analysisResults.week21.weekTwentyOneQ1OptionOne,
    weekTwentyOneQ1OptionTwo: analysisResults.week21.weekTwentyOneQ1OptionTwo,
    weekTwentyOneQ1OptionThree: analysisResults.week21.weekTwentyOneQ1OptionThree,
    weekTwentyOneQ1OptionFour: analysisResults.week21.weekTwentyOneQ1OptionFour,
    weekTwentyOneQ1OptionFive: analysisResults.week21.weekTwentyOneQ1OptionFive,

    // Recommendations
    recommendationOne: analysisResults.week21.recommendationOne,
    recommendationTwo: analysisResults.week21.recommendationTwo,
    recommendationThree: analysisResults.week21.recommendationThree,
    recommendationFour: analysisResults.week21.recommendationFour,
  };
};
