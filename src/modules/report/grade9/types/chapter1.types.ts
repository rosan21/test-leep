// ============================================================================
// Property Types required for Chapter 1 component analysis
// ============================================================================

/**
 * Properties required for Week 1 component analysis
 */
export interface IWeek1ComponentProps {
  week1QueryAll: any[];
  week1FilterQuery: any[];
  totalStudentsQuery: any[];
  totalStudentsSurveyQuery: any[];
}

/**
 * Week 1 analysis results
 */
export interface IWeek1AnalysisResult {
  schoolAverage: number;
  filterSchoolAverage: number;
  weekOneQ5OptionOne: number;
  weekOneQ5OptionTwo: number;
  weekOneQ5OptionThree: number;
  weekOneQ5OptionFour: number;
  weekOneQ5OptionFive: number;
  totalStudentsPercentage: number;
}

/**
 * Top two options result structure
 */
export interface ITopTwoOptionsResult {
  [key: string]: string;
}

/**
 * Week 2 Question 6 & 7 response structure
 */
export interface IWeek2QuestionResponse {
  weekTwoQ6OptionOne?: number;
  weekTwoQ6OptionTwo?: number;
  weekTwoQ6OptionThree?: number;
  weekTwoQ6OptionFour?: number;
  weekTwoQ6OptionFive?: number;

  weekTwoQ7OptionOne?: number;
  weekTwoQ7OptionTwo?: number;
  weekTwoQ7OptionThree?: number;
  weekTwoQ7OptionFour?: number;
  weekTwoQ7OptionFive?: number;
}

/**
 * Week 4 analysis result structure
 */
export interface IWeek4AnalysisResult {
  // Q1
  weekFourQ1OptionOne?: number;
  weekFourQ1OptionTwo?: number;
  weekFourQ1OptionThree?: number;
  weekFourQ1OptionFour?: number;
  weekFourQ1OptionFive?: number;
  // Q2
  weekFourQ2OptionOne?: number;
  weekFourQ2OptionTwo?: number;
  weekFourQ2OptionThree?: number;
  weekFourQ2OptionFour?: number;
  weekFourQ2OptionFive?: number;
  // Q5
  weekFourQ5OptionOne?: number;
  weekFourQ5OptionTwo?: number;
  weekFourQ5OptionThree?: number;
  weekFourQ5OptionFour?: number;
  weekFourQ5OptionFive?: number;
  // recommendations
  recommendationOne?: string;
  recommendationTwo?: string;
  recommendationThree?: string;
  recommendationFour?: string;
}

/**
 * Represents the comprehensive final response data for the first chapter of the survey program.
 */
export interface IFinalResponseChapter1 {
  year: number;
  schoolName: string;
  teacherName?: string; // Optional, default to "LEEP Teacher" if not provided
  // Week 1
  averageAll: number | string;
  averageSchool: number | string;
  totalStudentsPercentage: number | string;
  weekOneQ5OptionOne: number | string;
  weekOneQ5OptionTwo: number | string;
  weekOneQ5OptionThree: number | string;
  weekOneQ5OptionFour: number | string;
  weekOneQ5OptionFive: number | string;
  // Week 2
  cheerOne: number | string;
  cheerTwo: number | string;
  fearOne: number | string;
  fearTwo: number | string;
  weekTwoQ6OptionOne: number | string;
  weekTwoQ6OptionTwo: number | string;
  weekTwoQ6OptionThree: number | string;
  weekTwoQ6OptionFour: number | string;
  weekTwoQ6OptionFive: number | string;
  weekTwoQ7OptionOne: number | string;
  weekTwoQ7OptionTwo: number | string;
  weekTwoQ7OptionThree: number | string;
  weekTwoQ7OptionFour: number | string;
  weekTwoQ7OptionFive: number | string;
  // Week 4
  weekFourQ1OptionOne: number | string;
  weekFourQ1OptionTwo: number | string;
  weekFourQ1OptionThree: number | string;
  weekFourQ1OptionFour: number | string;
  weekFourQ1OptionFive: number | string;
  weekFourQ2OptionOne: number | string;
  weekFourQ2OptionTwo: number | string;
  weekFourQ2OptionThree: number | string;
  weekFourQ2OptionFour: number | string;
  weekFourQ2OptionFive: number | string;
  weekFourQ5OptionOne: number | string;
  weekFourQ5OptionTwo: number | string;
  weekFourQ5OptionThree: number | string;
  weekFourQ5OptionFour: number | string;
  weekFourQ5OptionFive: number | string;
  // Recommendations
  recommendationOne: string;
  recommendationTwo: string;
  recommendationThree: string;
  recommendationFour: string;
}
