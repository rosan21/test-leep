// ============================================================================
// TYPE IMPORTS
// ============================================================================
import {
  IWeek1ComponentProps,
  IWeek1AnalysisResponse,
  IWeek2QuestionResponse,
  IWeek3QuestionResponse,
  IWeek4QuestionResponse,
  IFinalResponseChapter1,
  IAnalysisResult,
} from "@/modules/report/grade10/types";

// ============================================================================
// PROCESSOR IMPORTS
// ============================================================================
import {
  // Week 1 processors
  week1Question1Responses,
  week1Question5Responses,
  week1Question7Responses,
  week1Question8Responses,
  week1Question9Responses,
  calculateAverageConfidence,
  calculateParticipationPercentage,
  // Week 2 processors
  week2Question2Responses,
  week2Question5Responses,
  week2Question7Responses,
  week2Question8Responses,
  // Week 3 processors
  week3Question2Responses,
  week3Question5Responses,
  week3Question6Responses,
  // Week 4 processors
  week4Question1Responses,
  week4Question2Responses,
  week4Question3Responses,
  week4Question4Responses,
  week4Question8Responses,
  week4Question9Responses,
  week4Question10Responses,
} from "@/modules/report/grade10/response-processors/chapter1";

// ============================================================================
// WEEK 1 ANALYSIS FUNCTIONS
// ============================================================================

/**
 * Processes Week 1 survey data and calculates comprehensive analytics
 *
 * @param props - Contains all required query results for Week 1 analysis
 * @returns Processed Week 1 analytics including averages and response distributions
 */
export const processWeek1Analysis = ({
  week1QueryAll,
  week1FilterQuery,
  totalStudentsQuery,
  totalStudentsSurveyQuery,
}: IWeek1ComponentProps): IWeek1AnalysisResponse => {
  // Calculate confidence metrics for all schools vs specific school
  const overallConfidenceResponses = week1Question1Responses(week1QueryAll);
  const schoolConfidenceResponses = week1Question1Responses(week1FilterQuery);

  const schoolAverage = calculateAverageConfidence(overallConfidenceResponses);
  const filterSchoolAverage = calculateAverageConfidence(schoolConfidenceResponses);

  // Process Question 5 response distribution
  const week1Q1Responses = week1Question1Responses(week1FilterQuery);
  const week1Q5Responses = week1Question5Responses(week1FilterQuery);
  const week1Q7Responses = week1Question7Responses(week1FilterQuery);
  const week1Q8Responses = week1Question8Responses(week1FilterQuery);
  const week1Q9Responses = week1Question9Responses(week1FilterQuery);

  const [, weekOneQ1OptionOne = 0] = week1Q1Responses[0] || [];
  const [, weekOneQ1OptionTwo = 0] = week1Q1Responses[1] || [];
  const [, weekOneQ1OptionThree = 0] = week1Q1Responses[2] || [];
  const [, weekOneQ1OptionFour = 0] = week1Q1Responses[3] || [];
  const [, weekOneQ1OptionFive = 0] = week1Q1Responses[4] || [];

  const [, weekOneQ5OptionOne = 0] = week1Q5Responses[0] || [];
  const [, weekOneQ5OptionTwo = 0] = week1Q5Responses[1] || [];
  const [, weekOneQ5OptionThree = 0] = week1Q5Responses[2] || [];
  const [, weekOneQ5OptionFour = 0] = week1Q5Responses[3] || [];
  const [, weekOneQ5OptionFive = 0] = week1Q5Responses[4] || [];

  const [, weekOneQ7OptionOne = 0] = week1Q7Responses[0] || [];
  const [, weekOneQ7OptionTwo = 0] = week1Q7Responses[1] || [];
  const [, weekOneQ7OptionThree = 0] = week1Q7Responses[2] || [];
  const [, weekOneQ7OptionFour = 0] = week1Q7Responses[3] || [];
  const [, weekOneQ7OptionFive = 0] = week1Q7Responses[4] || [];

  const [, weekOneQ8OptionOne = 0] = week1Q8Responses[0] || [];
  const [, weekOneQ8OptionTwo = 0] = week1Q8Responses[1] || [];
  const [, weekOneQ8OptionThree = 0] = week1Q8Responses[2] || [];
  const [, weekOneQ8OptionFour = 0] = week1Q8Responses[3] || [];
  const [, weekOneQ8OptionFive = 0] = week1Q8Responses[4] || [];

  const [, weekOneQ9OptionOne = 0] = week1Q9Responses[0] || [];
  const [, weekOneQ9OptionTwo = 0] = week1Q9Responses[1] || [];
  const [, weekOneQ9OptionThree = 0] = week1Q9Responses[2] || [];
  const [, weekOneQ9OptionFour = 0] = week1Q9Responses[3] || [];
  const [, weekOneQ9OptionFive = 0] = week1Q9Responses[4] || [];

  // Calculate participation metrics
  const totalStudentsPercentage = calculateParticipationPercentage(
    totalStudentsQuery,
    totalStudentsSurveyQuery,
  );

  return {
    schoolAverage,
    filterSchoolAverage,
    // question 1 options
    weekOneQ1OptionOne,
    weekOneQ1OptionTwo,
    weekOneQ1OptionThree,
    weekOneQ1OptionFour,
    weekOneQ1OptionFive,
    // question 5 options
    weekOneQ5OptionOne,
    weekOneQ5OptionTwo,
    weekOneQ5OptionThree,
    weekOneQ5OptionFour,
    weekOneQ5OptionFive,
    // question 7 options
    weekOneQ7OptionOne,
    weekOneQ7OptionTwo,
    weekOneQ7OptionThree,
    weekOneQ7OptionFour,
    weekOneQ7OptionFive,
    // question 8 options
    weekOneQ8OptionOne,
    weekOneQ8OptionTwo,
    weekOneQ8OptionThree,
    weekOneQ8OptionFour,
    weekOneQ8OptionFive,
    // question 9 options
    weekOneQ9OptionOne,
    weekOneQ9OptionTwo,
    weekOneQ9OptionThree,
    weekOneQ9OptionFour,
    weekOneQ9OptionFive,
    //
    totalStudentsPercentage,
  };
};

// ============================================================================
// WEEK 2 ANALYSIS FUNCTIONS
// ============================================================================

/**
 * Processes Week 2 Question 2 response distribution
 *
 * @param week2Query - Raw Week 2 survey data
 * @returns Complete response count breakdown for all five options
 */
export const processWeek2Question2Responses = (
  week2Query: any[],
): Partial<IWeek2QuestionResponse> => {
  const week2Q2Responses = week2Question2Responses(week2Query);

  // Safely extract response counts with fallback values
  const [, weekTwoQ2OptionOne = 0] = week2Q2Responses[0] || [];
  const [, weekTwoQ2OptionTwo = 0] = week2Q2Responses[1] || [];
  const [, weekTwoQ2OptionThree = 0] = week2Q2Responses[2] || [];
  const [, weekTwoQ2OptionFour = 0] = week2Q2Responses[3] || [];
  const [, weekTwoQ2OptionFive = 0] = week2Q2Responses[4] || [];

  return {
    weekTwoQ2OptionOne,
    weekTwoQ2OptionTwo,
    weekTwoQ2OptionThree,
    weekTwoQ2OptionFour,
    weekTwoQ2OptionFive,
  };
};

/**
 * Processes Week 2 Question 5 response distribution
 *
 * @param week2Query - Raw Week 2 survey data
 * @returns Complete response count breakdown for all five options
 */
export const processWeek2Question5Responses = (
  week2Query: any[],
): Partial<IWeek2QuestionResponse> => {
  const week2Q5Responses = week2Question5Responses(week2Query);

  // Safely extract response counts with fallback values
  const [, weekTwoQ5OptionOne = 0] = week2Q5Responses[0] || [];
  const [, weekTwoQ5OptionTwo = 0] = week2Q5Responses[1] || [];
  const [, weekTwoQ5OptionThree = 0] = week2Q5Responses[2] || [];
  const [, weekTwoQ5OptionFour = 0] = week2Q5Responses[3] || [];
  const [, weekTwoQ5OptionFive = 0] = week2Q5Responses[4] || [];

  return {
    weekTwoQ5OptionOne,
    weekTwoQ5OptionTwo,
    weekTwoQ5OptionThree,
    weekTwoQ5OptionFour,
    weekTwoQ5OptionFive,
  };
};

/**
 * Processes Week 2 Question 7 response distribution
 *
 * @param week2Query - Raw Week 2 survey data
 * @returns Complete response count breakdown for all five options
 */
export const processWeek2Question7Responses = (
  week2Query: any[],
): Partial<IWeek2QuestionResponse> => {
  const week2Q7Responses = week2Question7Responses(week2Query);

  // Safely extract response counts with fallback values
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

/**
 * Processes Week 2 Question 8 response distribution
 *
 * @param week2Query - Raw Week 2 survey data
 * @returns Complete response count breakdown for all five options
 */
export const processWeek2Question8Responses = (
  week2Query: any[],
): Partial<IWeek2QuestionResponse> => {
  const week2Q8Responses = week2Question8Responses(week2Query);

  // Safely extract response counts with fallback values
  const [, weekTwoQ8OptionOne = 0] = week2Q8Responses[0] || [];
  const [, weekTwoQ8OptionTwo = 0] = week2Q8Responses[1] || [];
  const [, weekTwoQ8OptionThree = 0] = week2Q8Responses[2] || [];
  const [, weekTwoQ8OptionFour = 0] = week2Q8Responses[3] || [];
  const [, weekTwoQ8OptionFive = 0] = week2Q8Responses[4] || [];

  return {
    weekTwoQ8OptionOne,
    weekTwoQ8OptionTwo,
    weekTwoQ8OptionThree,
    weekTwoQ8OptionFour,
    weekTwoQ8OptionFive,
  };
};

// ============================================================================
// WEEK 3 ANALYSIS FUNCTIONS
// ============================================================================

/**
 * Processes Week 3 Question 2 response distribution
 *
 * @param week3Query - Raw Week 3 survey data
 * @returns Complete response count breakdown for all five options
 */
export const processWeek3Question2Responses = (
  week3Query: any[],
): Partial<IWeek3QuestionResponse> => {
  const week3Q2Responses = week3Question2Responses(week3Query);

  // Safely extract response counts with fallback values
  const [, weekThreeQ2OptionOne = 0] = week3Q2Responses[0] || [];
  const [, weekThreeQ2OptionTwo = 0] = week3Q2Responses[1] || [];
  const [, weekThreeQ2OptionThree = 0] = week3Q2Responses[2] || [];
  const [, weekThreeQ2OptionFour = 0] = week3Q2Responses[3] || [];
  const [, weekThreeQ2OptionFive = 0] = week3Q2Responses[4] || [];

  return {
    weekThreeQ2OptionOne,
    weekThreeQ2OptionTwo,
    weekThreeQ2OptionThree,
    weekThreeQ2OptionFour,
    weekThreeQ2OptionFive,
  };
};

/**
 * Processes Week 3 Question 5 response distribution
 *
 * @param week3Query - Raw Week 3 survey data
 * @returns Complete response count breakdown for all five options
 */
export const processWeek3Question5Responses = (
  week3Query: any[],
): Partial<IWeek3QuestionResponse> => {
  const week3Q5Responses = week3Question5Responses(week3Query);

  // Safely extract response counts with fallback values
  const [, weekThreeQ5OptionOne = 0] = week3Q5Responses[0] || [];
  const [, weekThreeQ5OptionTwo = 0] = week3Q5Responses[1] || [];
  const [, weekThreeQ5OptionThree = 0] = week3Q5Responses[2] || [];
  const [, weekThreeQ5OptionFour = 0] = week3Q5Responses[3] || [];
  const [, weekThreeQ5OptionFive = 0] = week3Q5Responses[4] || [];

  return {
    weekThreeQ5OptionOne,
    weekThreeQ5OptionTwo,
    weekThreeQ5OptionThree,
    weekThreeQ5OptionFour,
    weekThreeQ5OptionFive,
  };
};

/**
 * Processes Week 3 Question 6 response distribution
 *
 * @param week3Query - Raw Week 3 survey data
 * @returns Complete response count breakdown for all five options
 */
export const processWeek3Question6Responses = (
  week3Query: any[],
): Partial<IWeek3QuestionResponse> => {
  const week3Q6Responses = week3Question6Responses(week3Query);

  // Safely extract response counts with fallback values
  const [, weekThreeQ6OptionOne = 0] = week3Q6Responses[0] || [];
  const [, weekThreeQ6OptionTwo = 0] = week3Q6Responses[1] || [];
  const [, weekThreeQ6OptionThree = 0] = week3Q6Responses[2] || [];
  const [, weekThreeQ6OptionFour = 0] = week3Q6Responses[3] || [];
  const [, weekThreeQ6OptionFive = 0] = week3Q6Responses[4] || [];

  return {
    weekThreeQ6OptionOne,
    weekThreeQ6OptionTwo,
    weekThreeQ6OptionThree,
    weekThreeQ6OptionFour,
    weekThreeQ6OptionFive,
  };
};

// ============================================================================
// WEEK 4 ANALYSIS FUNCTIONS
// ============================================================================

/**
 * Processes Week 4 Question 1 response distribution
 *
 * @param week4Query - Raw Week 4 survey data
 * @returns Complete response count breakdown for all five options
 */
// export const processWeek4Question1Responses = (
//   week4Query: any[],
// ): Partial<IWeek4QuestionResponse> => {
//   const week4Q1Responses = week4Question1Responses(week4Query);

//   // Safely extract response counts with fallback values
//   const [, weekFourQ1OptionOne = 0] = week4Q1Responses[0] || [];
//   const [, weekFourQ1OptionTwo = 0] = week4Q1Responses[1] || [];
//   const [, weekFourQ1OptionThree = 0] = week4Q1Responses[2] || [];
//   const [, weekFourQ1OptionFour = 0] = week4Q1Responses[3] || [];
//   const [, weekFourQ1OptionFive = 0] = week4Q1Responses[4] || [];

//   return {
//     weekFourQ1OptionOne,
//     weekFourQ1OptionTwo,
//     weekFourQ1OptionThree,
//     weekFourQ1OptionFour,
//     weekFourQ1OptionFive,
//   };
// };

const OPTION_PERCENTAGE_INDEX = 2;

export const processWeek4Question1Analysis = (
  week4Query: any[],
): Partial<IWeek4QuestionResponse> => {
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

export const processWeek4Question2Analysis = (
  week4Query: any[],
): Partial<IWeek4QuestionResponse> => {
  const week4Q2Responses = week4Question2Responses(week4Query);

  const sortedResponses = [...week4Q2Responses].sort(
    (a, b) => (b[OPTION_PERCENTAGE_INDEX] || 0) - (a[OPTION_PERCENTAGE_INDEX] || 0),
  );

  const recommendationTwo = sortedResponses[0]?.[1] || "";

  return { recommendationTwo };
};

export const processWeek4Question3Analysis = (
  week4Query: any[],
): Partial<IWeek4QuestionResponse> => {
  const week4Q3Responses = week4Question3Responses(week4Query);

  const sortedResponses = [...week4Q3Responses].sort(
    (a, b) => (b[OPTION_PERCENTAGE_INDEX] || 0) - (a[OPTION_PERCENTAGE_INDEX] || 0),
  );

  const recommendationThree = sortedResponses[0]?.[1] || "";

  return { recommendationThree };
};

export const processWeek4Question4Analysis = (
  week4Query: any[],
): Partial<IWeek4QuestionResponse> => {
  const week4Q4Responses = week4Question4Responses(week4Query);

  const sortedResponses = [...week4Q4Responses].sort(
    (a, b) => (b[OPTION_PERCENTAGE_INDEX] || 0) - (a[OPTION_PERCENTAGE_INDEX] || 0),
  );

  const recommendationFour = sortedResponses[0]?.[1] || "";

  return { recommendationFour };
};

/**
 * Processes Week 4 Question 8 response distribution
 *
 * @param week4Query - Raw Week 4 survey data
 * @returns Complete response count breakdown for all five options
 */
export const processWeek4Question8Responses = (
  week4Query: any[],
): Partial<IWeek4QuestionResponse> => {
  const week4Q8Responses = week4Question8Responses(week4Query);

  // Safely extract response counts with fallback values
  const [, weekFourQ8OptionOne = 0] = week4Q8Responses[0] || [];
  const [, weekFourQ8OptionTwo = 0] = week4Q8Responses[1] || [];
  const [, weekFourQ8OptionThree = 0] = week4Q8Responses[2] || [];
  const [, weekFourQ8OptionFour = 0] = week4Q8Responses[3] || [];
  const [, weekFourQ8OptionFive = 0] = week4Q8Responses[4] || [];

  return {
    weekFourQ8OptionOne,
    weekFourQ8OptionTwo,
    weekFourQ8OptionThree,
    weekFourQ8OptionFour,
    weekFourQ8OptionFive,
  };
};

/**
 * Processes Week 4 Question 9 response distribution
 *
 * @param week4Query - Raw Week 4 survey data
 * @returns Complete response count breakdown for all five options
 */
export const processWeek4Question9Responses = (
  week4Query: any[],
): Partial<IWeek4QuestionResponse> => {
  const week4Q9Responses = week4Question9Responses(week4Query);

  // Safely extract response counts with fallback values
  const [, weekFourQ9OptionOne = 0] = week4Q9Responses[0] || [];
  const [, weekFourQ9OptionTwo = 0] = week4Q9Responses[1] || [];
  const [, weekFourQ9OptionThree = 0] = week4Q9Responses[2] || [];
  const [, weekFourQ9OptionFour = 0] = week4Q9Responses[3] || [];
  const [, weekFourQ9OptionFive = 0] = week4Q9Responses[4] || [];

  return {
    weekFourQ9OptionOne,
    weekFourQ9OptionTwo,
    weekFourQ9OptionThree,
    weekFourQ9OptionFour,
    weekFourQ9OptionFive,
  };
};

/**
 * Processes Week 4 Question 10 response distribution
 *
 * @param week4Query - Raw Week 4 survey data
 * @returns Complete response count breakdown for all five options
 */
export const processWeek4Question10Responses = (
  week4Query: any[],
): Partial<IWeek4QuestionResponse> => {
  const week4Q10Responses = week4Question10Responses(week4Query);

  // Safely extract response counts with fallback values
  const [, weekFourQ10OptionOne = 0] = week4Q10Responses[0] || [];
  const [, weekFourQ10OptionTwo = 0] = week4Q10Responses[1] || [];
  const [, weekFourQ10OptionThree = 0] = week4Q10Responses[2] || [];
  const [, weekFourQ10OptionFour = 0] = week4Q10Responses[3] || [];
  const [, weekFourQ10OptionFive = 0] = week4Q10Responses[4] || [];

  return {
    weekFourQ10OptionOne,
    weekFourQ10OptionTwo,
    weekFourQ10OptionThree,
    weekFourQ10OptionFour,
    weekFourQ10OptionFive,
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
  analysisResults: IAnalysisResult,
  schoolName: string,
  section: string | null | undefined,
  teacher_name: string,
): IFinalResponseChapter1 => {
  const currentYear = new Date().getFullYear();

  return {
    year: currentYear,
    schoolName,
    section,
    teacherName: teacher_name,

    averageAll: analysisResults.week1.schoolAverage,
    averageSchool: analysisResults.week1.filterSchoolAverage,
    totalStudentsPercentage: analysisResults.week1.totalStudentsPercentage,

    // Week 1 Question 1 responses
    weekOneQ1OptionOne: analysisResults.week1.weekOneQ1OptionOne,
    weekOneQ1OptionTwo: analysisResults.week1.weekOneQ1OptionTwo,
    weekOneQ1OptionThree: analysisResults.week1.weekOneQ1OptionThree,
    weekOneQ1OptionFour: analysisResults.week1.weekOneQ1OptionFour,
    weekOneQ1OptionFive: analysisResults.week1.weekOneQ1OptionFive,

    // Week 1 Question 5 responses
    weekOneQ5OptionOne: analysisResults.week1.weekOneQ5OptionOne,
    weekOneQ5OptionTwo: analysisResults.week1.weekOneQ5OptionTwo,
    weekOneQ5OptionThree: analysisResults.week1.weekOneQ5OptionThree,
    weekOneQ5OptionFour: analysisResults.week1.weekOneQ5OptionFour,
    weekOneQ5OptionFive: analysisResults.week1.weekOneQ5OptionFive,

    // Week 1 Question 7 responses
    weekOneQ7OptionOne: analysisResults.week1.weekOneQ7OptionOne,
    weekOneQ7OptionTwo: analysisResults.week1.weekOneQ7OptionTwo,
    weekOneQ7OptionThree: analysisResults.week1.weekOneQ7OptionThree,
    weekOneQ7OptionFour: analysisResults.week1.weekOneQ7OptionFour,
    weekOneQ7OptionFive: analysisResults.week1.weekOneQ7OptionFive,

    // Week 1 Question 8 responses
    weekOneQ8OptionOne: analysisResults.week1.weekOneQ8OptionOne,
    weekOneQ8OptionTwo: analysisResults.week1.weekOneQ8OptionTwo,
    weekOneQ8OptionThree: analysisResults.week1.weekOneQ8OptionThree,
    weekOneQ8OptionFour: analysisResults.week1.weekOneQ8OptionFour,
    weekOneQ8OptionFive: analysisResults.week1.weekOneQ8OptionFive,

    // Week 1 Question 9 responses
    weekOneQ9OptionOne: analysisResults.week1.weekOneQ9OptionOne,
    weekOneQ9OptionTwo: analysisResults.week1.weekOneQ9OptionTwo,
    weekOneQ9OptionThree: analysisResults.week1.weekOneQ9OptionThree,
    weekOneQ9OptionFour: analysisResults.week1.weekOneQ9OptionFour,
    weekOneQ9OptionFive: analysisResults.week1.weekOneQ9OptionFive,

    // Week 2 Question 2 responses
    weekTwoQ2OptionOne: analysisResults.week2.weekTwoQ2OptionOne,
    weekTwoQ2OptionTwo: analysisResults.week2.weekTwoQ2OptionTwo,
    weekTwoQ2OptionThree: analysisResults.week2.weekTwoQ2OptionThree,
    weekTwoQ2OptionFour: analysisResults.week2.weekTwoQ2OptionFour,
    weekTwoQ2OptionFive: analysisResults.week2.weekTwoQ2OptionFive,

    // Week 2 Question 5 responses
    weekTwoQ5OptionOne: analysisResults.week2.weekTwoQ5OptionOne,
    weekTwoQ5OptionTwo: analysisResults.week2.weekTwoQ5OptionTwo,
    weekTwoQ5OptionThree: analysisResults.week2.weekTwoQ5OptionThree,
    weekTwoQ5OptionFour: analysisResults.week2.weekTwoQ5OptionFour,
    weekTwoQ5OptionFive: analysisResults.week2.weekTwoQ5OptionFive,

    // Week 2 Questions 7 responses
    weekTwoQ7OptionOne: analysisResults.week2.weekTwoQ7OptionOne,
    weekTwoQ7OptionTwo: analysisResults.week2.weekTwoQ7OptionTwo,
    weekTwoQ7OptionThree: analysisResults.week2.weekTwoQ7OptionThree,
    weekTwoQ7OptionFour: analysisResults.week2.weekTwoQ7OptionFour,
    weekTwoQ7OptionFive: analysisResults.week2.weekTwoQ7OptionFive,

    // Week 2 Questions 8 responses
    weekTwoQ8OptionOne: analysisResults.week2.weekTwoQ8OptionOne,
    weekTwoQ8OptionTwo: analysisResults.week2.weekTwoQ8OptionTwo,
    weekTwoQ8OptionThree: analysisResults.week2.weekTwoQ8OptionThree,
    weekTwoQ8OptionFour: analysisResults.week2.weekTwoQ8OptionFour,
    weekTwoQ8OptionFive: analysisResults.week2.weekTwoQ8OptionFive,

    // Week 3 Question 2 responses
    weekThreeQ2OptionOne: analysisResults.week3.weekThreeQ2OptionOne,
    weekThreeQ2OptionTwo: analysisResults.week3.weekThreeQ2OptionTwo,
    weekThreeQ2OptionThree: analysisResults.week3.weekThreeQ2OptionThree,
    weekThreeQ2OptionFour: analysisResults.week3.weekThreeQ2OptionFour,
    weekThreeQ2OptionFive: analysisResults.week3.weekThreeQ2OptionFive,

    // Week 3 Question 5 responses
    weekThreeQ5OptionOne: analysisResults.week3.weekThreeQ5OptionOne,
    weekThreeQ5OptionTwo: analysisResults.week3.weekThreeQ5OptionTwo,
    weekThreeQ5OptionThree: analysisResults.week3.weekThreeQ5OptionThree,
    weekThreeQ5OptionFour: analysisResults.week3.weekThreeQ5OptionFour,
    weekThreeQ5OptionFive: analysisResults.week3.weekThreeQ5OptionFive,

    // Week 3 Question 6 responses
    weekThreeQ6OptionOne: analysisResults.week3.weekThreeQ6OptionOne,
    weekThreeQ6OptionTwo: analysisResults.week3.weekThreeQ6OptionTwo,
    weekThreeQ6OptionThree: analysisResults.week3.weekThreeQ6OptionThree,
    weekThreeQ6OptionFour: analysisResults.week3.weekThreeQ6OptionFour,
    weekThreeQ6OptionFive: analysisResults.week3.weekThreeQ6OptionFive,

    // Week 4 Question 1 responses
    weekFourQ1OptionOne: analysisResults.week4.weekFourQ1OptionOne,
    weekFourQ1OptionTwo: analysisResults.week4.weekFourQ1OptionTwo,
    weekFourQ1OptionThree: analysisResults.week4.weekFourQ1OptionThree,
    weekFourQ1OptionFour: analysisResults.week4.weekFourQ1OptionFour,
    weekFourQ1OptionFive: analysisResults.week4.weekFourQ1OptionFive,

    // Week 4 Question 8 responses
    weekFourQ8OptionOne: analysisResults.week4.weekFourQ8OptionOne,
    weekFourQ8OptionTwo: analysisResults.week4.weekFourQ8OptionTwo,
    weekFourQ8OptionThree: analysisResults.week4.weekFourQ8OptionThree,
    weekFourQ8OptionFour: analysisResults.week4.weekFourQ8OptionFour,
    weekFourQ8OptionFive: analysisResults.week4.weekFourQ8OptionFive,

    // Week 4 Question 9 responses
    weekFourQ9OptionOne: analysisResults.week4.weekFourQ9OptionOne,
    weekFourQ9OptionTwo: analysisResults.week4.weekFourQ9OptionTwo,
    weekFourQ9OptionThree: analysisResults.week4.weekFourQ9OptionThree,
    weekFourQ9OptionFour: analysisResults.week4.weekFourQ9OptionFour,
    weekFourQ9OptionFive: analysisResults.week4.weekFourQ9OptionFive,

    // Week 4 Question 10 responses
    weekFourQ10OptionOne: analysisResults.week4.weekFourQ10OptionOne,
    weekFourQ10OptionTwo: analysisResults.week4.weekFourQ10OptionTwo,
    weekFourQ10OptionThree: analysisResults.week4.weekFourQ10OptionThree,
    weekFourQ10OptionFour: analysisResults.week4.weekFourQ10OptionFour,
    weekFourQ10OptionFive: analysisResults.week4.weekFourQ10OptionFive,

    // Recommendations
    recommendationOne: analysisResults.week4.recommendationOne,
    recommendationTwo: analysisResults.week4.recommendationTwo,
    recommendationThree: analysisResults.week4.recommendationThree,
    recommendationFour: analysisResults.week4.recommendationFour,
  };
};
