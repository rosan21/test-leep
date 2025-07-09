// ============================================================================
// WEEK 15 RESPONSE TYPES
// ============================================================================

export interface IWeek15Q1Response {
  weekFifteenQ1OptionOne: number;
  weekFifteenQ1OptionTwo: number;
  weekFifteenQ1OptionThree: number;
  weekFifteenQ1OptionFour: number;
  weekFifteenQ1OptionFive: number;
}

export interface IWeek15Q5Response {
  weekFifteenQ5OptionOne: number;
  weekFifteenQ5OptionTwo: number;
  weekFifteenQ5OptionThree: number;
  weekFifteenQ5OptionFour: number;
  weekFifteenQ5OptionFive: number;
}

// ============================================================================
// WEEK 16 RESPONSE TYPES
// ============================================================================

export interface IWeek16Q1Response {
  weekSixteenQ1OptionOne: number;
  weekSixteenQ1OptionTwo: number;
  weekSixteenQ1OptionThree: number;
  weekSixteenQ1OptionFour: number;
  weekSixteenQ1OptionFive: number;
}

export interface IWeek16Q2Response {
  weekSixteenQ2OptionOne: number;
  weekSixteenQ2OptionTwo: number;
  weekSixteenQ2OptionThree: number;
  weekSixteenQ2OptionFour: number;
  weekSixteenQ2OptionFive: number;
}

export interface IWeek16Q6Response {
  weekSixteenQ6OptionOne: number;
  weekSixteenQ6OptionTwo: number;
  weekSixteenQ6OptionThree: number;
  weekSixteenQ6OptionFour: number;
  weekSixteenQ6OptionFive: number;
}

// ============================================================================
// WEEK 17 ANALYSIS RESULT TYPES
// ============================================================================

export interface IWeek17Q1AnalysisResult {
  weekSeventeenQ1OptionOne: number;
  weekSeventeenQ1OptionTwo: number;
  weekSeventeenQ1OptionThree: number;
  weekSeventeenQ1OptionFour: number;
  weekSeventeenQ1OptionFive: number;
  recommendationOne: string;
}

export interface IWeek17Q2AnalysisResult {
  recommendationTwo: string;
}

export interface IWeek17Q3AnalysisResult {
  weekSeventeenQ3OptionOne: number;
  weekSeventeenQ3OptionTwo: number;
  weekSeventeenQ3OptionThree: number;
  weekSeventeenQ3OptionFour: number;
  weekSeventeenQ3OptionFive: number;
  recommendationThree: string;
}

export interface IWeek17Q5AnalysisResult {
  recommendationFour: string;
}

export interface IWeek17Q6Response {
  weekSeventeenQ6OptionOne: number;
  weekSeventeenQ6OptionTwo: number;
  weekSeventeenQ6OptionThree: number;
  weekSeventeenQ6OptionFour: number;
  weekSeventeenQ6OptionFive: number;
}

export interface IConsolidatedAnalysisResultsChapter4 {
  week15: {
    weekFifteenQ1OptionOne: number;
    weekFifteenQ1OptionTwo: number;
    weekFifteenQ1OptionThree: number;
    weekFifteenQ1OptionFour: number;
    weekFifteenQ1OptionFive: number;
    weekFifteenQ5OptionOne: number;
    weekFifteenQ5OptionTwo: number;
    weekFifteenQ5OptionThree: number;
    weekFifteenQ5OptionFour: number;
    weekFifteenQ5OptionFive: number;
  };
  week16: {
    weekSixteenQ1OptionOne: number;
    weekSixteenQ1OptionTwo: number;
    weekSixteenQ1OptionThree: number;
    weekSixteenQ1OptionFour: number;
    weekSixteenQ1OptionFive: number;
    weekSixteenQ2OptionOne: number;
    weekSixteenQ2OptionTwo: number;
    weekSixteenQ2OptionThree: number;
    weekSixteenQ2OptionFour: number;
    weekSixteenQ2OptionFive: number;
    weekSixteenQ6OptionOne: number;
    weekSixteenQ6OptionTwo: number;
    weekSixteenQ6OptionThree: number;
    weekSixteenQ6OptionFour: number;
    weekSixteenQ6OptionFive: number;
  };
  week17: {
    weekSeventeenQ1OptionOne: number;
    weekSeventeenQ1OptionTwo: number;
    weekSeventeenQ1OptionThree: number;
    weekSeventeenQ1OptionFour: number;
    weekSeventeenQ1OptionFive: number;
    weekSeventeenQ3OptionOne: number;
    weekSeventeenQ3OptionTwo: number;
    weekSeventeenQ3OptionThree: number;
    weekSeventeenQ3OptionFour: number;
    weekSeventeenQ3OptionFive: number;
    weekSeventeenQ6OptionOne: number;
    weekSeventeenQ6OptionTwo: number;
    weekSeventeenQ6OptionThree: number;
    weekSeventeenQ6OptionFour: number;
    weekSeventeenQ6OptionFive: number;
    recommendationOne: string;
    recommendationTwo: string;
    recommendationThree: string;
    recommendationFour: string;
  };
}

export interface IFinalResponseChapter4 {
  year: number;
  schoolName: string;
  teacherName?: string; // Optional, default to "LEEP Teacher" if not provided

  // Week 15 Responses
  weekFifteenQ1OptionOne: number | string;
  weekFifteenQ1OptionTwo: number | string;
  weekFifteenQ1OptionThree: number | string;
  weekFifteenQ1OptionFour: number | string;
  weekFifteenQ1OptionFive: number | string;
  weekFifteenQ5OptionOne: number | string;
  weekFifteenQ5OptionTwo: number | string;
  weekFifteenQ5OptionThree: number | string;
  weekFifteenQ5OptionFour: number | string;
  weekFifteenQ5OptionFive: number | string;

  // Week 16 Responses
  weekSixteenQ1OptionOne: number | string;
  weekSixteenQ1OptionTwo: number | string;
  weekSixteenQ1OptionThree: number | string;
  weekSixteenQ1OptionFour: number | string;
  weekSixteenQ1OptionFive: number | string;
  weekSixteenQ2OptionOne: number | string;
  weekSixteenQ2OptionTwo: number | string;
  weekSixteenQ2OptionThree: number | string;
  weekSixteenQ2OptionFour: number | string;
  weekSixteenQ2OptionFive: number | string;
  weekSixteenQ6OptionOne: number | string;
  weekSixteenQ6OptionTwo: number | string;
  weekSixteenQ6OptionThree: number | string;
  weekSixteenQ6OptionFour: number | string;
  weekSixteenQ6OptionFive: number | string;

  // Week 17 Responses
  weekSeventeenQ1OptionOne: number | string;
  weekSeventeenQ1OptionTwo: number | string;
  weekSeventeenQ1OptionThree: number | string;
  weekSeventeenQ1OptionFour: number | string;
  weekSeventeenQ1OptionFive: number | string;
  weekSeventeenQ3OptionOne: number | string;
  weekSeventeenQ3OptionTwo: number | string;
  weekSeventeenQ3OptionThree: number | string;
  weekSeventeenQ3OptionFour: number | string;
  weekSeventeenQ3OptionFive: number | string;
  weekSeventeenQ6OptionOne: number | string;
  weekSeventeenQ6OptionTwo: number | string;
  weekSeventeenQ6OptionThree: number | string;
  weekSeventeenQ6OptionFour: number | string;
  weekSeventeenQ6OptionFive: number | string;

  // Recommendations
  recommendationOne: string;
  recommendationTwo: string;
  recommendationThree: string;
  recommendationFour: string;
}
