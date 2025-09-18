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
  schoolAverage: number | string;
  filterSchoolAverage: number;
  totalStudentsPercentage: number;
  // question 1 options
  weekOneQ1OptionOne: number;
  weekOneQ1OptionTwo: number;
  weekOneQ1OptionThree: number;
  weekOneQ1OptionFour: number;
  weekOneQ1OptionFive: number;
  // question 5 options
  weekOneQ5OptionOne: number;
  weekOneQ5OptionTwo: number;
  weekOneQ5OptionThree: number;
  weekOneQ5OptionFour: number;
  weekOneQ5OptionFive: number;
}

/**
 * Top two options result structure
 */
export interface IWeek2QuestionResponse {
  // question 1 options
  weekTwoQ1OptionOne: number | string;
  weekTwoQ1OptionTwo: number | string;
  weekTwoQ1OptionThree: number | string;
  weekTwoQ1OptionFour: number | string;
  weekTwoQ1OptionFive: number | string;
  // question 3 options
  weekTwoQ3OptionOne: number | string;
  weekTwoQ3OptionTwo: number | string;
  weekTwoQ3OptionThree: number | string;
  weekTwoQ3OptionFour: number | string;
  weekTwoQ3OptionFive: number | string;
  // question 6 options
  weekTwoQ6OptionOne: number | string;
  weekTwoQ6OptionTwo: number | string;
  weekTwoQ6OptionThree: number | string;
  weekTwoQ6OptionFour: number | string;
  weekTwoQ6OptionFive: number | string;
  // question 7 options
  weekTwoQ7OptionOne: number | string;
  weekTwoQ7OptionTwo: number | string;
  weekTwoQ7OptionThree: number | string;
  weekTwoQ7OptionFour: number | string;
  weekTwoQ7OptionFive: number | string;
}

/**
 * Week 3 Question response structure
 */
export interface IWeek3QuestionResponse {
  // question 6 options
  weekThreeQ6OptionOne: number | string;
  weekThreeQ6OptionTwo: number | string;
  weekThreeQ6OptionThree: number | string;
  weekThreeQ6OptionFour: number | string;
  weekThreeQ6OptionFive: number | string;
  // question 7 options
  weekThreeQ7OptionOne: number | string;
  weekThreeQ7OptionTwo: number | string;
  weekThreeQ7OptionThree: number | string;
  weekThreeQ7OptionFour: number | string;
  weekThreeQ7OptionFive: number | string;
  // question 8 options
  weekThreeQ8OptionOne: number | string;
  weekThreeQ8OptionTwo: number | string;
  weekThreeQ8OptionThree: number | string;
  weekThreeQ8OptionFour: number | string;
  weekThreeQ8OptionFive: number | string;
}

/**
 * Week 4 analysis result structure
 */
export interface IWeek4QuestionResponse {
  // question 5 options
  weekFourQ5OptionOne: number | string;
  weekFourQ5OptionTwo: number | string;
  weekFourQ5OptionThree: number | string;
  weekFourQ5OptionFour: number | string;
  weekFourQ5OptionFive: number | string;
  // question 6 options
  weekFourQ6OptionOne: number | string;
  weekFourQ6OptionTwo: number | string;
  weekFourQ6OptionThree: number | string;
  weekFourQ6OptionFour: number | string;
  weekFourQ6OptionFive: number | string;
  // question 7 options
  weekFourQ7OptionOne: number | string;
  weekFourQ7OptionTwo: number | string;
  weekFourQ7OptionThree: number | string;
  weekFourQ7OptionFour: number | string;
  weekFourQ7OptionFive: number | string;
  // recommendations
  recommendationOne?: string;
  recommendationTwo?: string;
  recommendationThree?: string;
  recommendationFour?: string;
}

export interface IAnalysisResult {
  week1: IWeek1AnalysisResult;
  week2: IWeek2QuestionResponse;
  week3: IWeek3QuestionResponse;
  week4: IWeek4QuestionResponse;
}

/**
 * Represents the comprehensive final response data for the first chapter of the survey program.
 */
export interface IFinalResponseChapter1 {
  year: number;
  schoolName: string;
  section: string | null | undefined;
  teacherName: string;

  // Week 1
  averageAll: number | string;
  averageSchool: number | string;
  totalStudentsPercentage: number | string;

  // Week 1 Question 1 responses
  weekOneQ1OptionOne: number | string;
  weekOneQ1OptionTwo: number | string;
  weekOneQ1OptionThree: number | string;
  weekOneQ1OptionFour: number | string;
  weekOneQ1OptionFive: number | string;

  // Week 1 Question 5 responses
  weekOneQ5OptionOne: number | string;
  weekOneQ5OptionTwo: number | string;
  weekOneQ5OptionThree: number | string;
  weekOneQ5OptionFour: number | string;
  weekOneQ5OptionFive: number | string;

  // Week 2 Question 1 responses
  weekTwoQ1OptionOne: number | string;
  weekTwoQ1OptionTwo: number | string;
  weekTwoQ1OptionThree: number | string;
  weekTwoQ1OptionFour: number | string;
  weekTwoQ1OptionFive: number | string;

  // Week 2 Question 3 responses
  weekTwoQ3OptionOne: number | string;
  weekTwoQ3OptionTwo: number | string;
  weekTwoQ3OptionThree: number | string;
  weekTwoQ3OptionFour: number | string;
  weekTwoQ3OptionFive: number | string;

  // Week 2 Questions 6 responses
  weekTwoQ6OptionOne: number | string;
  weekTwoQ6OptionTwo: number | string;
  weekTwoQ6OptionThree: number | string;
  weekTwoQ6OptionFour: number | string;
  weekTwoQ6OptionFive: number | string;

  // Week 2 Questions 7 responses
  weekTwoQ7OptionOne: number | string;
  weekTwoQ7OptionTwo: number | string;
  weekTwoQ7OptionThree: number | string;
  weekTwoQ7OptionFour: number | string;
  weekTwoQ7OptionFive: number | string;

  // Week 3 Question 6 responses
  weekThreeQ6OptionOne: number | string;
  weekThreeQ6OptionTwo: number | string;
  weekThreeQ6OptionThree: number | string;
  weekThreeQ6OptionFour: number | string;
  weekThreeQ6OptionFive: number | string;

  // Week 3 Question 7 responses
  weekThreeQ7OptionOne: number | string;
  weekThreeQ7OptionTwo: number | string;
  weekThreeQ7OptionThree: number | string;
  weekThreeQ7OptionFour: number | string;
  weekThreeQ7OptionFive: number | string;

  // Week 3 Question 8 responses
  weekThreeQ8OptionOne: number | string;
  weekThreeQ8OptionTwo: number | string;
  weekThreeQ8OptionThree: number | string;
  weekThreeQ8OptionFour: number | string;
  weekThreeQ8OptionFive: number | string;

  // Week 4 Question 5 responses
  weekFourQ5OptionOne: number | string;
  weekFourQ5OptionTwo: number | string;
  weekFourQ5OptionThree: number | string;
  weekFourQ5OptionFour: number | string;
  weekFourQ5OptionFive: number | string;

  // Week 4 Question 6 responses
  weekFourQ6OptionOne: number | string;
  weekFourQ6OptionTwo: number | string;
  weekFourQ6OptionThree: number | string;
  weekFourQ6OptionFour: number | string;
  weekFourQ6OptionFive: number | string;

  // Week 4 Question 7 responses
  weekFourQ7OptionOne: number | string;
  weekFourQ7OptionTwo: number | string;
  weekFourQ7OptionThree: number | string;
  weekFourQ7OptionFour: number | string;
  weekFourQ7OptionFive: number | string;

  // Recommendations
  recommendationOne?: string;
  recommendationTwo?: string;
  recommendationThree?: string;
  recommendationFour?: string;
}
