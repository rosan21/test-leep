// ============================================================================
// TYPE IMPORTS
// ============================================================================
import {
  IWeek1ComponentProps,
  IWeek1AnalysisResult,
  ITopTwoOptionsResult,
  IWeek2QuestionResponse,
  IWeek4AnalysisResult,
  IFinalResponseChapter1,
} from "../types";

// ============================================================================
// HELPER IMPORTS
// ============================================================================
import {
  week1Question1Responses,
  calculateAverageConfidence,
  week1Question5Responses,
  calculateParticipationPercentage,
} from "../response-processors/chapter1/week1.processor";
import {
  week2Question1Responses,
  week2Question2Responses,
  week2Question6Responses,
  week2Question7Responses,
} from "../response-processors/chapter1/week2.processor";
import {
  week4Question1Responses,
  week4Question2Responses,
  week4Question5Responses,
  week4Question3Responses,
  week4Question4Responses,
} from "../response-processors/chapter1/week4.processor";

// ============================================================================
// CONSTANTS FOR RESPONSE PROCESSING
// ============================================================================
const OPTION_TEXT_INDEX = 0;
const OPTION_COUNT_INDEX = 1;
const OPTION_PERCENTAGE_INDEX = 2;

// ============================================================================
// WEEK 1 ANALYSIS FUNCTIONS
// ============================================================================

/**
 * Processes Week 1 survey data and calculates comprehensive analytics
 *
 * @param props - Contains all required query results for Week 1 analysis
 * @returns Processed Week 1 analytics including averages and response distributions
 *
 * @description
 * - Calculates school-specific vs overall averages for confidence metrics
 * - Processes Question 5 response distribution across all options
 * - Computes student participation percentage
 */
export const processWeek1Analysis = ({
  week1QueryAll,
  week1FilterQuery,
  totalStudentsQuery,
  totalStudentsSurveyQuery,
}: IWeek1ComponentProps): IWeek1AnalysisResult => {
  // Calculate confidence metrics for all schools vs specific school
  const overallConfidenceResponses = week1Question1Responses(week1QueryAll);
  const schoolConfidenceResponses = week1Question1Responses(week1FilterQuery);

  const schoolAverage = calculateAverageConfidence(overallConfidenceResponses);
  const filterSchoolAverage = calculateAverageConfidence(schoolConfidenceResponses);

  // Process Question 5 response distribution
  const week1Q5Responses = week1Question5Responses(week1FilterQuery);

  // Safely extract option counts with fallback values
  const [, weekOneQ5OptionOne = 0] = week1Q5Responses[0] || [];
  const [, weekOneQ5OptionTwo = 0] = week1Q5Responses[1] || [];
  const [, weekOneQ5OptionThree = 0] = week1Q5Responses[2] || [];
  const [, weekOneQ5OptionFour = 0] = week1Q5Responses[3] || [];
  const [, weekOneQ5OptionFive = 0] = week1Q5Responses[4] || [];

  // Calculate participation metrics
  const totalStudentsPercentage = calculateParticipationPercentage(
    totalStudentsQuery,
    totalStudentsSurveyQuery,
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

// ============================================================================
// WEEK 2 ANALYSIS FUNCTIONS
// ============================================================================

/**
 * Extracts the top two most selected options from Week 2 Question 1 (Cheer responses)
 *
 * @param week2Query - Raw Week 2 survey data
 * @returns Object containing the two most popular cheer options
 *
 * @description
 * Processes response data to identify the most significant positive indicators
 * by sorting responses by frequency and extracting readable option text
 */
export const getTopTwoOptionsWeek2Q1 = (week2Query: any[]): ITopTwoOptionsResult => {
  const week2Q1Responses = week2Question1Responses(week2Query);

  // Sort responses by count in descending order to get most popular options
  const sortedResponses = [...week2Q1Responses].sort(
    (a, b) => b[OPTION_COUNT_INDEX] - a[OPTION_COUNT_INDEX],
  );

  // Extract clean option text by removing option numbering format "X) "
  const extractOptionText = (fullText: string): string => {
    return fullText.split(") ")[1] || fullText;
  };

  const cheerOne = extractOptionText(sortedResponses[0]?.[OPTION_TEXT_INDEX] || "");
  const cheerTwo = extractOptionText(sortedResponses[1]?.[OPTION_TEXT_INDEX] || "");

  return { cheerOne, cheerTwo };
};

/**
 * Extracts the top two most selected options from Week 2 Question 2 (Fear responses)
 *
 * @param week2Query - Raw Week 2 survey data
 * @returns Object containing the two most concerning fear factors
 *
 * @description
 * Identifies primary concerns/fears by analyzing response frequency patterns
 */
export const getTopTwoOptionsWeek2Q2 = (week2Query: any[]): ITopTwoOptionsResult => {
  const week2Q2Responses = week2Question2Responses(week2Query);

  const sortedResponses = [...week2Q2Responses].sort(
    (a, b) => b[OPTION_COUNT_INDEX] - a[OPTION_COUNT_INDEX],
  );

  const extractOptionText = (fullText: string): string => {
    return fullText.split(") ")[1] || fullText;
  };

  const fearOne = extractOptionText(sortedResponses[0]?.[OPTION_TEXT_INDEX] || "");
  const fearTwo = extractOptionText(sortedResponses[1]?.[OPTION_TEXT_INDEX] || "");

  return { fearOne, fearTwo };
};

/**
 * Processes Week 2 Question 6 response distribution
 *
 * @param week2Query - Raw Week 2 survey data
 * @returns Complete response count breakdown for all five options
 */
export const processWeek2Question6Responses = (week2Query: any[]): IWeek2QuestionResponse => {
  const week2Q6Responses = week2Question6Responses(week2Query);

  // Safely extract response counts with fallback values
  const [, weekTwoQ6OptionOne = 0] = week2Q6Responses[0] || [];
  const [, weekTwoQ6OptionTwo = 0] = week2Q6Responses[1] || [];
  const [, weekTwoQ6OptionThree = 0] = week2Q6Responses[2] || [];
  const [, weekTwoQ6OptionFour = 0] = week2Q6Responses[3] || [];
  const [, weekTwoQ6OptionFive = 0] = week2Q6Responses[4] || [];

  return {
    weekTwoQ6OptionOne,
    weekTwoQ6OptionTwo,
    weekTwoQ6OptionThree,
    weekTwoQ6OptionFour,
    weekTwoQ6OptionFive,
  };
};

/**
 * Processes Week 2 Question 7 response distribution
 *
 * @param week2Query - Raw Week 2 survey data
 * @returns Complete response count breakdown for all five options
 */
export const processWeek2Question7Responses = (week2Query: any[]): IWeek2QuestionResponse => {
  const week2Q7Responses = week2Question7Responses(week2Query);

  const [, weekTwoQ7OptionOne = 0] = week2Q7Responses[0] || [];
  const [, weekTwoQ7OptionTwo = 0] = week2Q7Responses[1] || [];
  const [, weekTwoQ7OptionThree = 0] = week2Q7Responses[2] || [];
  const [, weekTwoQ7OptionFour = 0] = week2Q7Responses[3] || [];
  const [, weekTwoQ7OptionFive = 0] = week2Q7Responses[4] || [];

  return {
    weekTwoQ7OptionOne,
    weekTwoQ7OptionTwo,
    weekTwoQ7OptionThree,
    weekTwoQ7OptionFour,
    weekTwoQ7OptionFive,
  };
};

// ============================================================================
// WEEK 4 ANALYSIS FUNCTIONS
// ============================================================================

/**
 * Processes Week 4 Question 1 responses and identifies top recommendation
 *
 * @param week4Query - Raw Week 4 survey data
 * @returns Response distribution and primary recommendation text
 *
 * @description
 * Analyzes final week feedback to extract both quantitative response patterns
 * and the most endorsed recommendation for program improvement
 */
export const processWeek4Question1Analysis = (week4Query: any[]): IWeek4AnalysisResult => {
  const week4Q1Responses = week4Question1Responses(week4Query);

  // Extract response counts using consistent destructuring pattern
  const responseDistribution = week4Q1Responses.map(
    (response) => response[OPTION_PERCENTAGE_INDEX] || 0,
  );
  const [
    weekFourQ1OptionOne,
    weekFourQ1OptionTwo,
    weekFourQ1OptionThree,
    weekFourQ1OptionFour,
    weekFourQ1OptionFive,
  ] = responseDistribution;

  // Identify top recommendation by sorting responses by percentage
  const sortedResponses = [...week4Q1Responses].sort(
    (a, b) => (b[OPTION_PERCENTAGE_INDEX] || 0) - (a[OPTION_PERCENTAGE_INDEX] || 0),
  );

  const recommendationOne = sortedResponses[0]?.[1] || "";

  return {
    weekFourQ1OptionOne,
    weekFourQ1OptionTwo,
    weekFourQ1OptionThree,
    weekFourQ1OptionFour,
    weekFourQ1OptionFive,
    recommendationOne,
  };
};

/**
 * Processes Week 4 Question 2 responses and identifies secondary recommendation
 */
export const processWeek4Question2Analysis = (week4Query: any[]): IWeek4AnalysisResult => {
  const week4Q2Responses = week4Question2Responses(week4Query);

  const responseDistribution = week4Q2Responses.map(
    (response) => response[OPTION_PERCENTAGE_INDEX] || 0,
  );
  const [
    weekFourQ2OptionOne,
    weekFourQ2OptionTwo,
    weekFourQ2OptionThree,
    weekFourQ2OptionFour,
    weekFourQ2OptionFive,
  ] = responseDistribution;

  const sortedResponses = [...week4Q2Responses].sort(
    (a, b) => (b[OPTION_PERCENTAGE_INDEX] || 0) - (a[OPTION_PERCENTAGE_INDEX] || 0),
  );

  const recommendationTwo = sortedResponses[0]?.[1] || "";

  return {
    weekFourQ2OptionOne,
    weekFourQ2OptionTwo,
    weekFourQ2OptionThree,
    weekFourQ2OptionFour,
    weekFourQ2OptionFive,
    recommendationTwo,
  };
};

/**
 * Extracts the primary recommendation from Week 4 Question 3
 */
export const processWeek4Question3Analysis = (week4Query: any[]): IWeek4AnalysisResult => {
  const week4Q3Responses = week4Question3Responses(week4Query);

  const sortedResponses = [...week4Q3Responses].sort(
    (a, b) => (b[OPTION_PERCENTAGE_INDEX] || 0) - (a[OPTION_PERCENTAGE_INDEX] || 0),
  );

  const recommendationThree = sortedResponses[0]?.[1] || "";

  return { recommendationThree };
};

/**
 * Extracts the primary recommendation from Week 4 Question 4
 */
export const processWeek4Question4Analysis = (week4Query: any[]): IWeek4AnalysisResult => {
  const week4Q4Responses = week4Question4Responses(week4Query);

  const sortedResponses = [...week4Q4Responses].sort(
    (a, b) => (b[OPTION_PERCENTAGE_INDEX] || 0) - (a[OPTION_PERCENTAGE_INDEX] || 0),
  );

  const recommendationFour = sortedResponses[0]?.[1] || "";

  return { recommendationFour };
};

/**
 * Processes Week 4 Question 5 response distribution (final satisfaction metrics)
 */
export const processWeek4Question5Analysis = (week4Query: any[]): IWeek4AnalysisResult => {
  const week4Q5Responses = week4Question5Responses(week4Query);

  const [, weekFourQ5OptionOne = 0] = week4Q5Responses[0] || [];
  const [, weekFourQ5OptionTwo = 0] = week4Q5Responses[1] || [];
  const [, weekFourQ5OptionThree = 0] = week4Q5Responses[2] || [];
  const [, weekFourQ5OptionFour = 0] = week4Q5Responses[3] || [];
  const [, weekFourQ5OptionFive = 0] = week4Q5Responses[4] || [];

  return {
    weekFourQ5OptionOne,
    weekFourQ5OptionTwo,
    weekFourQ5OptionThree,
    weekFourQ5OptionFour,
    weekFourQ5OptionFive,
  };
};

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

/**
 * Constructs the comprehensive final response object for report generation
 *
 * @param analysisResults - Combined results from all weekly analyses
 * @param schoolName - Name of the school being analyzed
 * @returns Complete data structure ready for PDF generation
 */
export const buildFinalResponseObject = (
  analysisResults: any,
  schoolName: string,
): IFinalResponseChapter1 => {
  const currentYear = new Date().getFullYear();

  return {
    year: currentYear,
    schoolName,
    averageAll: analysisResults.week1.schoolAverage,
    averageSchool: analysisResults.week1.filterSchoolAverage,
    totalStudentsPercentage: analysisResults.week1.totalStudentsPercentage,

    // Week 1 Question 5 responses
    weekOneQ5OptionOne: analysisResults.week1.weekOneQ5OptionOne,
    weekOneQ5OptionTwo: analysisResults.week1.weekOneQ5OptionTwo,
    weekOneQ5OptionThree: analysisResults.week1.weekOneQ5OptionThree,
    weekOneQ5OptionFour: analysisResults.week1.weekOneQ5OptionFour,
    weekOneQ5OptionFive: analysisResults.week1.weekOneQ5OptionFive,

    // Week 2 top responses
    cheerOne: analysisResults.week2.cheerOne,
    cheerTwo: analysisResults.week2.cheerTwo,
    fearOne: analysisResults.week2.fearOne,
    fearTwo: analysisResults.week2.fearTwo,

    // Week 2 Questions 6 & 7 responses
    weekTwoQ6OptionOne: analysisResults.week2.weekTwoQ6OptionOne,
    weekTwoQ6OptionTwo: analysisResults.week2.weekTwoQ6OptionTwo,
    weekTwoQ6OptionThree: analysisResults.week2.weekTwoQ6OptionThree,
    weekTwoQ6OptionFour: analysisResults.week2.weekTwoQ6OptionFour,
    weekTwoQ6OptionFive: analysisResults.week2.weekTwoQ6OptionFive,
    weekTwoQ7OptionOne: analysisResults.week2.weekTwoQ7OptionOne,
    weekTwoQ7OptionTwo: analysisResults.week2.weekTwoQ7OptionTwo,
    weekTwoQ7OptionThree: analysisResults.week2.weekTwoQ7OptionThree,
    weekTwoQ7OptionFour: analysisResults.week2.weekTwoQ7OptionFour,
    weekTwoQ7OptionFive: analysisResults.week2.weekTwoQ7OptionFive,

    // Week 4 Question 1 responses
    weekFourQ1OptionOne: analysisResults.week4.weekFourQ1OptionOne,
    weekFourQ1OptionTwo: analysisResults.week4.weekFourQ1OptionTwo,
    weekFourQ1OptionThree: analysisResults.week4.weekFourQ1OptionThree,
    weekFourQ1OptionFour: analysisResults.week4.weekFourQ1OptionFour,
    weekFourQ1OptionFive: analysisResults.week4.weekFourQ1OptionFive,

    // Week 4 Question 2 responses
    weekFourQ2OptionOne: analysisResults.week4.weekFourQ2OptionOne,
    weekFourQ2OptionTwo: analysisResults.week4.weekFourQ2OptionTwo,
    weekFourQ2OptionThree: analysisResults.week4.weekFourQ2OptionThree,
    weekFourQ2OptionFour: analysisResults.week4.weekFourQ2OptionFour,
    weekFourQ2OptionFive: analysisResults.week4.weekFourQ2OptionFive,

    // Week 4 Question 5 responses
    weekFourQ5OptionOne: analysisResults.week4.weekFourQ5OptionOne,
    weekFourQ5OptionTwo: analysisResults.week4.weekFourQ5OptionTwo,
    weekFourQ5OptionThree: analysisResults.week4.weekFourQ5OptionThree,
    weekFourQ5OptionFour: analysisResults.week4.weekFourQ5OptionFour,
    weekFourQ5OptionFive: analysisResults.week4.weekFourQ5OptionFive,

    // Week 4 recommendations
    recommendationOne: analysisResults.week4.recommendationOne,
    recommendationTwo: analysisResults.week4.recommendationTwo,
    recommendationThree: analysisResults.week4.recommendationThree,
    recommendationFour: analysisResults.week4.recommendationFour,
  };
};
