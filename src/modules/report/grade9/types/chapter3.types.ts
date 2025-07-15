// ============================================================================
// WEEK 10&11 RESPONSE TYPES
// ============================================================================

/**
 * Interface for Week 10&11 Question 1 response data
 */
export interface IWeek10and11Q1Response {
  weekTenAndElevenQ1OptionOne: number;
  weekTenAndElevenQ1OptionTwo: number;
  weekTenAndElevenQ1OptionThree: number;
  weekTenAndElevenQ1OptionFour: number;
  weekTenAndElevenQ1OptionFive: number;
}

/**
 * Interface for Week 10&11 Question 2 response data
 */
export interface IWeek10and11Q2Response {
  weekTenAndElevenQ2OptionOne: number;
  weekTenAndElevenQ2OptionTwo: number;
  weekTenAndElevenQ2OptionThree: number;
  weekTenAndElevenQ2OptionFour: number;
  weekTenAndElevenQ2OptionFive: number;
}

/**
 * Interface for Week 10&11 Question 6 response data
 */
export interface IWeek10and11Q6Response {
  weekTenAndElevenQ6OptionOne: number;
  weekTenAndElevenQ6OptionTwo: number;
  weekTenAndElevenQ6OptionThree: number;
  weekTenAndElevenQ6OptionFour: number;
  weekTenAndElevenQ6OptionFive: number;
}

// ============================================================================
// WEEK 12 RESPONSE TYPES
// ============================================================================

/**
 * Interface for Week 12 Question 1 response data
 */
export interface IWeek12Q1Response {
  weekTwelveQ1OptionOne: number;
  weekTwelveQ1OptionTwo: number;
  weekTwelveQ1OptionThree: number;
  weekTwelveQ1OptionFour: number;
  weekTwelveQ1OptionFive: number;
}

/**
 * Interface for Week 12 Question 5 response data
 */
export interface IWeek12Q5Response {
  weekTwelveQ5OptionOne: number;
  weekTwelveQ5OptionTwo: number;
  weekTwelveQ5OptionThree: number;
  weekTwelveQ5OptionFour: number;
  weekTwelveQ5OptionFive: number;
}

// ============================================================================
// WEEK 13&14 ANALYSIS RESULT TYPES
// ============================================================================

/**
 * Interface for Week 13&14 Question 1 analysis result
 * Includes both option counts and recommendation
 */
export interface IWeek13and14Q1AnalysisResult {
  weekThirteenAndFourteenQ1OptionOne: number;
  weekThirteenAndFourteenQ1OptionTwo: number;
  weekThirteenAndFourteenQ1OptionThree: number;
  weekThirteenAndFourteenQ1OptionFour: number;
  weekThirteenAndFourteenQ1OptionFive: number;
  recommendationOne: string;
}

/**
 * Interface for Week 13&14 Question 2 analysis result
 * Includes both option counts and recommendation
 */
export interface IWeek13and14Q2AnalysisResult {
  weekThirteenAndFourteenQ2OptionOne: number;
  weekThirteenAndFourteenQ2OptionTwo: number;
  weekThirteenAndFourteenQ2OptionThree: number;
  weekThirteenAndFourteenQ2OptionFour: number;
  weekThirteenAndFourteenQ2OptionFive: number;
  recommendationTwo: string;
}

/**
 * Interface for Week 13&14 Question 3 analysis result
 * Includes both option counts and recommendation
 */
export interface IWeek13and14Q3AnalysisResult {
  weekThirteenAndFourteenQ3OptionOne: number;
  weekThirteenAndFourteenQ3OptionTwo: number;
  weekThirteenAndFourteenQ3OptionThree: number;
  weekThirteenAndFourteenQ3OptionFour: number;
  weekThirteenAndFourteenQ3OptionFive: number;
  recommendationThree: string;
}

/**
 * Interface for Week 13&14 Question 8 response data
 */
export interface IWeek13and14Q8Response {
  weekThirteenAndFourteenQ8OptionOne: number;
  weekThirteenAndFourteenQ8OptionTwo: number;
  weekThirteenAndFourteenQ8OptionThree: number;
  weekThirteenAndFourteenQ8OptionFour: number;
  weekThirteenAndFourteenQ8OptionFive: number;
}

/**
 * Interface for consolidated analysis results across weeks 10-14
 * This interface aggregates all question responses and recommendations
 */
export interface IConsolidatedAnalysisResults {
  week10and11: {
    weekTenAndElevenQ1OptionOne: number;
    weekTenAndElevenQ1OptionTwo: number;
    weekTenAndElevenQ1OptionThree: number;
    weekTenAndElevenQ1OptionFour: number;
    weekTenAndElevenQ1OptionFive: number;
    weekTenAndElevenQ2OptionOne: number;
    weekTenAndElevenQ2OptionTwo: number;
    weekTenAndElevenQ2OptionThree: number;
    weekTenAndElevenQ2OptionFour: number;
    weekTenAndElevenQ2OptionFive: number;
    weekTenAndElevenQ6OptionOne: number;
    weekTenAndElevenQ6OptionTwo: number;
    weekTenAndElevenQ6OptionThree: number;
    weekTenAndElevenQ6OptionFour: number;
    weekTenAndElevenQ6OptionFive: number;
  };
  week12: {
    weekTwelveQ1OptionOne: number;
    weekTwelveQ1OptionTwo: number;
    weekTwelveQ1OptionThree: number;
    weekTwelveQ1OptionFour: number;
    weekTwelveQ1OptionFive: number;
    weekTwelveQ5OptionOne: number;
    weekTwelveQ5OptionTwo: number;
    weekTwelveQ5OptionThree: number;
    weekTwelveQ5OptionFour: number;
    weekTwelveQ5OptionFive: number;
  };
  week13and14: {
    weekThirteenAndFourteenQ1OptionOne: number;
    weekThirteenAndFourteenQ1OptionTwo: number;
    weekThirteenAndFourteenQ1OptionThree: number;
    weekThirteenAndFourteenQ1OptionFour: number;
    weekThirteenAndFourteenQ1OptionFive: number;
    recommendationOne: string;
    weekThirteenAndFourteenQ2OptionOne: number;
    weekThirteenAndFourteenQ2OptionTwo: number;
    weekThirteenAndFourteenQ2OptionThree: number;
    weekThirteenAndFourteenQ2OptionFour: number;
    weekThirteenAndFourteenQ2OptionFive: number;
    recommendationTwo: string;
    weekThirteenAndFourteenQ3OptionOne: number;
    weekThirteenAndFourteenQ3OptionTwo: number;
    weekThirteenAndFourteenQ3OptionThree: number;
    weekThirteenAndFourteenQ3OptionFour: number;
    weekThirteenAndFourteenQ3OptionFive: number;
    recommendationThree: string;
    weekThirteenAndFourteenQ8OptionOne: number;
    weekThirteenAndFourteenQ8OptionTwo: number;
    weekThirteenAndFourteenQ8OptionThree: number;
    weekThirteenAndFourteenQ8OptionFour: number;
    weekThirteenAndFourteenQ8OptionFive: number;
  };
}

/**
 * Represents the final response data for the third chapter of the survey program.
 * Covers weeks 10-14, focusing on detailed feedback, specific questions, and
 * recommendations based on the insights gathered during these weeks.
 */
export interface IFinalResponseChapter3 {
  year: number;
  schoolName: string;
  section: string | null | undefined;
  teacherName?: string;

  // Week 10&11 Responses
  weekTenAndElevenQ1OptionOne: number | string;
  weekTenAndElevenQ1OptionTwo: number | string;
  weekTenAndElevenQ1OptionThree: number | string;
  weekTenAndElevenQ1OptionFour: number | string;
  weekTenAndElevenQ1OptionFive: number | string;

  // Week 10&11 Question 2 Responses
  weekTenAndElevenQ2OptionOne: number | string;
  weekTenAndElevenQ2OptionTwo: number | string;
  weekTenAndElevenQ2OptionThree: number | string;
  weekTenAndElevenQ2OptionFour: number | string;
  weekTenAndElevenQ2OptionFive: number | string;

  // Week 10&11 Question 6 Responses
  weekTenAndElevenQ6OptionOne: number | string;
  weekTenAndElevenQ6OptionTwo: number | string;
  weekTenAndElevenQ6OptionThree: number | string;
  weekTenAndElevenQ6OptionFour: number | string;
  weekTenAndElevenQ6OptionFive: number | string;

  // Week 12 Q1 Responses
  weekTwelveQ1OptionOne: number | string;
  weekTwelveQ1OptionTwo: number | string;
  weekTwelveQ1OptionThree: number | string;
  weekTwelveQ1OptionFour: number | string;
  weekTwelveQ1OptionFive: number | string;

  // Week 12 Q5 Responses
  weekTwelveQ5OptionOne: number | string;
  weekTwelveQ5OptionTwo: number | string;
  weekTwelveQ5OptionThree: number | string;
  weekTwelveQ5OptionFour: number | string;
  weekTwelveQ5OptionFive: number | string;

  // Week 13&14 Question 1 Responses
  weekThirteenAndFourteenQ1OptionOne: number | string;
  weekThirteenAndFourteenQ1OptionTwo: number | string;
  weekThirteenAndFourteenQ1OptionThree: number | string;
  weekThirteenAndFourteenQ1OptionFour: number | string;
  weekThirteenAndFourteenQ1OptionFive: number | string;

  // Week 13&14 Question 1 Responses
  weekThirteenAndFourteenQ2OptionOne: number | string;
  weekThirteenAndFourteenQ2OptionTwo: number | string;
  weekThirteenAndFourteenQ2OptionThree: number | string;
  weekThirteenAndFourteenQ2OptionFour: number | string;
  weekThirteenAndFourteenQ2OptionFive: number | string;

  // Week 13&14 Question 3 Responses
  weekThirteenAndFourteenQ3OptionOne: number | string;
  weekThirteenAndFourteenQ3OptionTwo: number | string;
  weekThirteenAndFourteenQ3OptionThree: number | string;
  weekThirteenAndFourteenQ3OptionFour: number | string;
  weekThirteenAndFourteenQ3OptionFive: number | string;

  // Week 13&14 Question 8 Responses
  weekThirteenAndFourteenQ8OptionOne: number | string;
  weekThirteenAndFourteenQ8OptionTwo: number | string;
  weekThirteenAndFourteenQ8OptionThree: number | string;
  weekThirteenAndFourteenQ8OptionFour: number | string;
  weekThirteenAndFourteenQ8OptionFive: number | string;

  // Recommendations
  recommendationOne: string;
  recommendationTwo: string;
  recommendationThree: string;
}
