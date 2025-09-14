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
export interface IWeek1AnalysisResponse {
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
  // question 7 options
  weekOneQ7OptionOne: number;
  weekOneQ7OptionTwo: number;
  weekOneQ7OptionThree: number;
  weekOneQ7OptionFour: number;
  weekOneQ7OptionFive: number;
  // question 8 options
  weekOneQ8OptionOne: number;
  weekOneQ8OptionTwo: number;
  weekOneQ8OptionThree: number;
  weekOneQ8OptionFour: number;
  weekOneQ8OptionFive: number;
  // question 9 options
  weekOneQ9OptionOne: number;
  weekOneQ9OptionTwo: number;
  weekOneQ9OptionThree: number;
  weekOneQ9OptionFour: number;
  weekOneQ9OptionFive: number;
}

/**
 * Top two options result structure
 */
export interface IWeek2QuestionResponse {
  // question 2 options
  weekTwoQ2OptionOne: number | string;
  weekTwoQ2OptionTwo: number | string;
  weekTwoQ2OptionThree: number | string;
  weekTwoQ2OptionFour: number | string;
  weekTwoQ2OptionFive: number | string;
  // question 5 options
  weekTwoQ5OptionOne: number | string;
  weekTwoQ5OptionTwo: number | string;
  weekTwoQ5OptionThree: number | string;
  weekTwoQ5OptionFour: number | string;
  weekTwoQ5OptionFive: number | string;
  // question 7 options
  weekTwoQ7OptionOne: number | string;
  weekTwoQ7OptionTwo: number | string;
  weekTwoQ7OptionThree: number | string;
  weekTwoQ7OptionFour: number | string;
  weekTwoQ7OptionFive: number | string;
  // question 8 options
  weekTwoQ8OptionOne: number | string;
  weekTwoQ8OptionTwo: number | string;
  weekTwoQ8OptionThree: number | string;
  weekTwoQ8OptionFour: number | string;
  weekTwoQ8OptionFive: number | string;
}

/**
 * Week 3 Question response structure
 */
export interface IWeek3QuestionResponse {
  // question 2 options
  weekThreeQ2OptionOne: number | string;
  weekThreeQ2OptionTwo: number | string;
  weekThreeQ2OptionThree: number | string;
  weekThreeQ2OptionFour: number | string;
  weekThreeQ2OptionFive: number | string;
  // question 5 options
  weekThreeQ5OptionOne: number | string;
  weekThreeQ5OptionTwo: number | string;
  weekThreeQ5OptionThree: number | string;
  weekThreeQ5OptionFour: number | string;
  weekThreeQ5OptionFive: number | string;
  // question 6 options
  weekThreeQ6OptionOne: number | string;
  weekThreeQ6OptionTwo: number | string;
  weekThreeQ6OptionThree: number | string;
  weekThreeQ6OptionFour: number | string;
  weekThreeQ6OptionFive: number | string;
}

/**
 * Week 4 analysis result structure
 */
export interface IWeek4QuestionResponse {
  // question 1 options
  weekFourQ1OptionOne: number | string;
  weekFourQ1OptionTwo: number | string;
  weekFourQ1OptionThree: number | string;
  weekFourQ1OptionFour: number | string;
  weekFourQ1OptionFive: number | string;
  // question 8 options
  weekFourQ8OptionOne: number | string;
  weekFourQ8OptionTwo: number | string;
  weekFourQ8OptionThree: number | string;
  weekFourQ8OptionFour: number | string;
  weekFourQ8OptionFive: number | string;
  // question 9 options
  weekFourQ9OptionOne: number | string;
  weekFourQ9OptionTwo: number | string;
  weekFourQ9OptionThree: number | string;
  weekFourQ9OptionFour: number | string;
  weekFourQ9OptionFive: number | string;
  // question 10 options
  weekFourQ10OptionOne: number | string;
  weekFourQ10OptionTwo: number | string;
  weekFourQ10OptionThree: number | string;
  weekFourQ10OptionFour: number | string;
  weekFourQ10OptionFive: number | string;
}

export interface IAnalysisResult {
  week1: IWeek1AnalysisResponse;
  week2: IWeek2QuestionResponse;
  week3: IWeek3QuestionResponse;
  week4: IWeek4QuestionResponse;
  recommendations: {
    recommendationOne: string;
    recommendationTwo: string;
    recommendationThree: string;
    recommendationFour: string;
  };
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

  // Week 1 Question 7 responses
  weekOneQ7OptionOne: number | string;
  weekOneQ7OptionTwo: number | string;
  weekOneQ7OptionThree: number | string;
  weekOneQ7OptionFour: number | string;
  weekOneQ7OptionFive: number | string;

  // Week 1 Question 8 responses
  weekOneQ8OptionOne: number | string;
  weekOneQ8OptionTwo: number | string;
  weekOneQ8OptionThree: number | string;
  weekOneQ8OptionFour: number | string;
  weekOneQ8OptionFive: number | string;

  // Week 1 Question 9 responses
  weekOneQ9OptionOne: number | string;
  weekOneQ9OptionTwo: number | string;
  weekOneQ9OptionThree: number | string;
  weekOneQ9OptionFour: number | string;
  weekOneQ9OptionFive: number | string;

  // Week 2 Question 2 responses
  weekTwoQ2OptionOne: number | string;
  weekTwoQ2OptionTwo: number | string;
  weekTwoQ2OptionThree: number | string;
  weekTwoQ2OptionFour: number | string;
  weekTwoQ2OptionFive: number | string;

  // Week 2 Question 5 responses
  weekTwoQ5OptionOne: number | string;
  weekTwoQ5OptionTwo: number | string;
  weekTwoQ5OptionThree: number | string;
  weekTwoQ5OptionFour: number | string;
  weekTwoQ5OptionFive: number | string;

  // Week 2 Questions 7 responses
  weekTwoQ7OptionOne: number | string;
  weekTwoQ7OptionTwo: number | string;
  weekTwoQ7OptionThree: number | string;
  weekTwoQ7OptionFour: number | string;
  weekTwoQ7OptionFive: number | string;

  // Week 2 Questions 8 responses
  weekTwoQ8OptionOne: number | string;
  weekTwoQ8OptionTwo: number | string;
  weekTwoQ8OptionThree: number | string;
  weekTwoQ8OptionFour: number | string;
  weekTwoQ8OptionFive: number | string;

  // Week 3 Question 2 responses
  weekThreeQ2OptionOne: number | string;
  weekThreeQ2OptionTwo: number | string;
  weekThreeQ2OptionThree: number | string;
  weekThreeQ2OptionFour: number | string;
  weekThreeQ2OptionFive: number | string;

  // Week 3 Question 5 responses
  weekThreeQ5OptionOne: number | string;
  weekThreeQ5OptionTwo: number | string;
  weekThreeQ5OptionThree: number | string;
  weekThreeQ5OptionFour: number | string;
  weekThreeQ5OptionFive: number | string;

  // Week 3 Question 6 responses
  weekThreeQ6OptionOne: number | string;
  weekThreeQ6OptionTwo: number | string;
  weekThreeQ6OptionThree: number | string;
  weekThreeQ6OptionFour: number | string;
  weekThreeQ6OptionFive: number | string;

  // Week 4 Question 1 responses
  weekFourQ1OptionOne: number | string;
  weekFourQ1OptionTwo: number | string;
  weekFourQ1OptionThree: number | string;
  weekFourQ1OptionFour: number | string;
  weekFourQ1OptionFive: number | string;

  // Week 4 Question 8 responses
  weekFourQ8OptionOne: number | string;
  weekFourQ8OptionTwo: number | string;
  weekFourQ8OptionThree: number | string;
  weekFourQ8OptionFour: number | string;
  weekFourQ8OptionFive: number | string;

  // Week 4 Question 9 responses
  weekFourQ9OptionOne: number | string;
  weekFourQ9OptionTwo: number | string;
  weekFourQ9OptionThree: number | string;
  weekFourQ9OptionFour: number | string;
  weekFourQ9OptionFive: number | string;

  // Week 4 Question 10 responses
  weekFourQ10OptionOne: number | string;
  weekFourQ10OptionTwo: number | string;
  weekFourQ10OptionThree: number | string;
  weekFourQ10OptionFour: number | string;
  weekFourQ10OptionFive: number | string;

  // Recommendations
  recommendationOne: string;
  recommendationTwo: string;
  recommendationThree: string;
  recommendationFour: string;
}
