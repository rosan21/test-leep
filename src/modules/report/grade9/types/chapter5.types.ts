// ============================================================================
// WEEK 18 RESPONSE TYPES
// ============================================================================

export interface IWeek18Q1Response {
  weekEighteenQ1OptionOne: number;
  weekEighteenQ1OptionTwo: number;
  weekEighteenQ1OptionThree: number;
  weekEighteenQ1OptionFour: number;
  weekEighteenQ1OptionFive: number;
}

export interface IWeek18Q2Response {
  weekEighteenQ2OptionOne: number;
  weekEighteenQ2OptionTwo: number;
  weekEighteenQ2OptionThree: number;
  weekEighteenQ2OptionFour: number;
  weekEighteenQ2OptionFive: number;
}

export interface IWeek18Q5Response {
  weekEighteenQ5OptionOne: number;
  weekEighteenQ5OptionTwo: number;
  weekEighteenQ5OptionThree: number;
  weekEighteenQ5OptionFour: number;
  weekEighteenQ5OptionFive: number;
}

export interface IWeek18Q7Response {
  weekEighteenQ7OptionOne: number;
  weekEighteenQ7OptionTwo: number;
  weekEighteenQ7OptionThree: number;
  weekEighteenQ7OptionFour: number;
  weekEighteenQ7OptionFive: number;
}

// ============================================================================
// WEEK 19 RESPONSE TYPES
// ============================================================================

export interface IWeek19Q1Response {
  weekNineteenQ1OptionOne: number;
  weekNineteenQ1OptionTwo: number;
  weekNineteenQ1OptionThree: number;
  weekNineteenQ1OptionFour: number;
  weekNineteenQ1OptionFive: number;
}

export interface IWeek19Q2Response {
  weekNineteenQ2OptionOne: number;
  weekNineteenQ2OptionTwo: number;
  weekNineteenQ2OptionThree: number;
  weekNineteenQ2OptionFour: number;
  weekNineteenQ2OptionFive: number;
}

export interface IWeek19Q6Response {
  weekNineteenQ6OptionOne: number;
  weekNineteenQ6OptionTwo: number;
  weekNineteenQ6OptionThree: number;
  weekNineteenQ6OptionFour: number;
  weekNineteenQ6OptionFive: number;
}

// ============================================================================
// WEEK 20 RESPONSE TYPES
// ============================================================================

export interface IWeek20Q1Response {
  weekTwentyQ1OptionOne: number;
  weekTwentyQ1OptionTwo: number;
  weekTwentyQ1OptionThree: number;
  weekTwentyQ1OptionFour: number;
  weekTwentyQ1OptionFive: number;
}

export interface IWeek20Q5Response {
  weekTwentyQ5OptionOne: number;
  weekTwentyQ5OptionTwo: number;
  weekTwentyQ5OptionThree: number;
  weekTwentyQ5OptionFour: number;
  weekTwentyQ5OptionFive: number;
}

// ============================================================================
// WEEK 21 RESPONSE TYPES
// ============================================================================

export interface IWeek21Q1Response {
  weekTwentyOneQ1OptionOne: number;
  weekTwentyOneQ1OptionTwo: number;
  weekTwentyOneQ1OptionThree: number;
  weekTwentyOneQ1OptionFour: number;
  weekTwentyOneQ1OptionFive: number;
  recommendationOne: string;
}

export interface IWeek21Q2Response {
  recommendationTwo: string;
}

export interface IWeek21Q3Response {
  recommendationThree: string;
}

export interface IWeek21Q4Response {
  recommendationFour: string;
}

export interface IConsolidatedAnalysisResultsChapter5 {
  week18: {
    weekEighteenQ1OptionOne: number;
    weekEighteenQ1OptionTwo: number;
    weekEighteenQ1OptionThree: number;
    weekEighteenQ1OptionFour: number;
    weekEighteenQ1OptionFive: number;
    weekEighteenQ2OptionOne: number;
    weekEighteenQ2OptionTwo: number;
    weekEighteenQ2OptionThree: number;
    weekEighteenQ2OptionFour: number;
    weekEighteenQ2OptionFive: number;
    weekEighteenQ5OptionOne: number;
    weekEighteenQ5OptionTwo: number;
    weekEighteenQ5OptionThree: number;
    weekEighteenQ5OptionFour: number;
    weekEighteenQ5OptionFive: number;
    weekEighteenQ7OptionOne: number;
    weekEighteenQ7OptionTwo: number;
    weekEighteenQ7OptionThree: number;
    weekEighteenQ7OptionFour: number;
    weekEighteenQ7OptionFive: number;
  };
  week19: {
    weekNineteenQ1OptionOne: number;
    weekNineteenQ1OptionTwo: number;
    weekNineteenQ1OptionThree: number;
    weekNineteenQ1OptionFour: number;
    weekNineteenQ1OptionFive: number;
    weekNineteenQ2OptionOne: number;
    weekNineteenQ2OptionTwo: number;
    weekNineteenQ2OptionThree: number;
    weekNineteenQ2OptionFour: number;
    weekNineteenQ2OptionFive: number;
    weekNineteenQ6OptionOne: number;
    weekNineteenQ6OptionTwo: number;
    weekNineteenQ6OptionThree: number;
    weekNineteenQ6OptionFour: number;
    weekNineteenQ6OptionFive: number;
  };
  week20: {
    weekTwentyQ1OptionOne: number;
    weekTwentyQ1OptionTwo: number;
    weekTwentyQ1OptionThree: number;
    weekTwentyQ1OptionFour: number;
    weekTwentyQ1OptionFive: number;
    weekTwentyQ5OptionOne: number;
    weekTwentyQ5OptionTwo: number;
    weekTwentyQ5OptionThree: number;
    weekTwentyQ5OptionFour: number;
    weekTwentyQ5OptionFive: number;
  };
  week21: {
    weekTwentyOneQ1OptionOne: number;
    weekTwentyOneQ1OptionTwo: number;
    weekTwentyOneQ1OptionThree: number;
    weekTwentyOneQ1OptionFour: number;
    weekTwentyOneQ1OptionFive: number;
    recommendationOne: string;
    recommendationTwo: string;
    recommendationThree: string;
    recommendationFour: string;
  };
}

export interface IFinalResponseChapter5 {
  year: number;
  schoolName: string;
  section: string | null | undefined;
  teacherName: string;

  // Week 18 Responses
  weekEighteenQ1OptionOne: number | string;
  weekEighteenQ1OptionTwo: number | string;
  weekEighteenQ1OptionThree: number | string;
  weekEighteenQ1OptionFour: number | string;
  weekEighteenQ1OptionFive: number | string;
  weekEighteenQ2OptionOne: number | string;
  weekEighteenQ2OptionTwo: number | string;
  weekEighteenQ2OptionThree: number | string;
  weekEighteenQ2OptionFour: number | string;
  weekEighteenQ2OptionFive: number | string;
  weekEighteenQ5OptionOne: number | string;
  weekEighteenQ5OptionTwo: number | string;
  weekEighteenQ5OptionThree: number | string;
  weekEighteenQ5OptionFour: number | string;
  weekEighteenQ5OptionFive: number | string;
  weekEighteenQ7OptionOne: number | string;
  weekEighteenQ7OptionTwo: number | string;
  weekEighteenQ7OptionThree: number | string;
  weekEighteenQ7OptionFour: number | string;
  weekEighteenQ7OptionFive: number | string;

  // Week 19 Responses
  weekNineteenQ1OptionOne: number | string;
  weekNineteenQ1OptionTwo: number | string;
  weekNineteenQ1OptionThree: number | string;
  weekNineteenQ1OptionFour: number | string;
  weekNineteenQ1OptionFive: number | string;
  weekNineteenQ2OptionOne: number | string;
  weekNineteenQ2OptionTwo: number | string;
  weekNineteenQ2OptionThree: number | string;
  weekNineteenQ2OptionFour: number | string;
  weekNineteenQ2OptionFive: number | string;
  weekNineteenQ6OptionOne: number | string;
  weekNineteenQ6OptionTwo: number | string;
  weekNineteenQ6OptionThree: number | string;
  weekNineteenQ6OptionFour: number | string;
  weekNineteenQ6OptionFive: number | string;

  // Week 20 Responses
  weekTwentyQ1OptionOne: number | string;
  weekTwentyQ1OptionTwo: number | string;
  weekTwentyQ1OptionThree: number | string;
  weekTwentyQ1OptionFour: number | string;
  weekTwentyQ1OptionFive: number | string;
  weekTwentyQ5OptionOne: number | string;
  weekTwentyQ5OptionTwo: number | string;
  weekTwentyQ5OptionThree: number | string;
  weekTwentyQ5OptionFour: number | string;
  weekTwentyQ5OptionFive: number | string;

  // Week 21 Responses
  weekTwentyOneQ1OptionOne: number | string;
  weekTwentyOneQ1OptionTwo: number | string;
  weekTwentyOneQ1OptionThree: number | string;
  weekTwentyOneQ1OptionFour: number | string;
  weekTwentyOneQ1OptionFive: number | string;

  // Recommendations
  recommendationOne: string;
  recommendationTwo: string;
  recommendationThree: string;
  recommendationFour: string;
}
