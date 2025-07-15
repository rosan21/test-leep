// ============================================================================
// Property Types required for Chapter 2 component analysis
// ============================================================================

/**
 * Properties required for Week 5 component analysis
 */
export interface IWeek5Q1Response {
  weekFiveQ1OptionOne: number;
  weekFiveQ1OptionTwo: number;
  weekFiveQ1OptionThree: number;
  weekFiveQ1OptionFour: number;
  weekFiveQ1OptionFive: number;
}

export interface IWeek5Q2Response {
  weekFiveQ2OptionOne: number;
  weekFiveQ2OptionTwo: number;
  weekFiveQ2OptionThree: number;
  weekFiveQ2OptionFour: number;
  weekFiveQ2OptionFive: number;
}

/**
 * Week 6 analysis result structure
 */
export interface IWeek6Q1AnalysisResult {
  weekSixQ1MostResponse: string;
  weekSixQ1MostResponsePercentage: number;
}

export interface IWeek6Q2AnalysisResult {
  weekSixQ2MostResponse: string;
  weekSixQ2MostResponsePercentage: number;
}

export interface IWeek6Q3AnalysisResult {
  uncommitted: number;
  notSure: number;
  committed: number;
}

/**
 * Week 8 analysis result structure
 */
export interface IWeek8Q1TotalPercentage {
  weekEightQ1TotalPercentage: number;
}

export interface IWeek8Q2TotalPercentage {
  weekEightQ2TotalPercentage: number;
}

export interface IWeek8Q6TotalPercentage {
  weekEightQ6TotalPercentage: number;
}

/**
 * Week 9 analysis result structure
 */
export interface IWeek9Q1AnalysisResult {
  recommendationOne: string;
}

export interface IWeek9Q2AnalysisResult {
  weekNineQ2OptionOne: number;
  weekNineQ2OptionTwo: number;
  weekNineQ2OptionThree: number;
  weekNineQ2OptionFour: number;
  weekNineQ2OptionFive: number;
  recommendationTwo: string;
}

export interface IWeek9Q3AnalysisResult {
  recommendationThree: string;
}

export interface IWeek9Q7TotalResponse {
  weekNineQ7OptionOne: number;
  weekNineQ7OptionTwo: number;
  weekNineQ7OptionThree: number;
  weekNineQ7OptionFour: number;
  weekNineQ7OptionFive: number;
}

/**
 * Represents the final response data for the second chapter of the survey program.
 * Focuses on weeks 5-9, capturing detailed feedback, specific question responses,
 * and recommendations based on insights gathered during these weeks.
 */
export interface IFinalResponseChapter2 {
  year: number;
  schoolName: string;
  section: string | null | undefined;
  teacherName?: string;

  weekFiveQ1OptionOne: number | string;
  weekFiveQ1OptionTwo: number | string;
  weekFiveQ1OptionThree: number | string;
  weekFiveQ1OptionFour: number | string;
  weekFiveQ1OptionFive: number | string;

  weekFiveQ2OptionOne: number | string;
  weekFiveQ2OptionTwo: number | string;
  weekFiveQ2OptionThree: number | string;
  weekFiveQ2OptionFour: number | string;
  weekFiveQ2OptionFive: number | string;

  weekSixQ1MostResponse: number | string;
  weekSixQ1MostResponsePercentage: number | string;
  weekSixQ2MostResponse: number | string;
  weekSixQ2MostResponsePercentage: number | string;

  uncommitted: number | string;
  notSure: number | string;
  committed: number | string;

  weekEightQ1TotalPercentage: number | string;
  weekEightQ2TotalPercentage: number | string;
  weekEightQ6TotalPercentage: number | string;

  weekNineQ2OptionOne: number | string;
  weekNineQ2OptionTwo: number | string;
  weekNineQ2OptionThree: number | string;
  weekNineQ2OptionFour: number | string;
  weekNineQ2OptionFive: number | string;

  weekNineQ7OptionOne: number | string;
  weekNineQ7OptionTwo: number | string;
  weekNineQ7OptionThree: number | string;
  weekNineQ7OptionFour: number | string;
  weekNineQ7OptionFive: number | string;

  recommendationOne: string;
  recommendationTwo: string;
  recommendationThree: string;
}
