// ============================================================================
// TYPE IMPORTS
// ============================================================================
import { IFinalResponseChapter3 } from "../types";

// ============================================================================
// TEMPLATE IMPORTS
// ============================================================================
import { getChapterThreeHtmlTemplate } from "../../../../assets/templates/report/grade9/chapter3/chapter3.template";

// ============================================================================
// UTILS IMPORTS
// ============================================================================
import { generateFooter } from "../utils/footer.utils";

/**
 * Generates the HTML document for Chapter 3 of the report.
 * @param params Object containing all the necessary data for the report.
 * @returns HTML string representing the complete report.
 */
export const chapterThreeDocumentGenerator = ({
  year,
  schoolName,
  section,
  teacherName,

  // Week 10&11 Responses
  weekTenAndElevenQ1OptionOne,
  weekTenAndElevenQ1OptionTwo,
  weekTenAndElevenQ1OptionThree,
  weekTenAndElevenQ1OptionFour,
  weekTenAndElevenQ1OptionFive,

  // Week 10&11 Question 2 Responses
  weekTenAndElevenQ2OptionOne,
  weekTenAndElevenQ2OptionTwo,
  weekTenAndElevenQ2OptionThree,
  weekTenAndElevenQ2OptionFour,
  weekTenAndElevenQ2OptionFive,

  // Week 10&11 Question 6 Responses
  weekTenAndElevenQ6OptionOne,
  weekTenAndElevenQ6OptionTwo,
  weekTenAndElevenQ6OptionThree,
  weekTenAndElevenQ6OptionFour,
  weekTenAndElevenQ6OptionFive,

  // Week 12 Q1 Responses
  weekTwelveQ1OptionOne,
  weekTwelveQ1OptionTwo,
  weekTwelveQ1OptionThree,
  weekTwelveQ1OptionFour,
  weekTwelveQ1OptionFive,

  // Week 12 Q5 Responses
  weekTwelveQ5OptionOne,
  weekTwelveQ5OptionTwo,
  weekTwelveQ5OptionThree,
  weekTwelveQ5OptionFour,
  weekTwelveQ5OptionFive,

  // Week 13&14 Question 1 Responses
  weekThirteenAndFourteenQ1OptionOne,
  weekThirteenAndFourteenQ1OptionTwo,
  weekThirteenAndFourteenQ1OptionThree,
  weekThirteenAndFourteenQ1OptionFour,
  weekThirteenAndFourteenQ1OptionFive,

  // Week 13&14 Question 2 Responses
  weekThirteenAndFourteenQ2OptionOne,
  weekThirteenAndFourteenQ2OptionTwo,
  weekThirteenAndFourteenQ2OptionThree,
  weekThirteenAndFourteenQ2OptionFour,
  weekThirteenAndFourteenQ2OptionFive,

  // Week 13&14 Question 3 Responses
  weekThirteenAndFourteenQ3OptionOne,
  weekThirteenAndFourteenQ3OptionTwo,
  weekThirteenAndFourteenQ3OptionThree,
  weekThirteenAndFourteenQ3OptionFour,
  weekThirteenAndFourteenQ3OptionFive,

  // Week 13&14 Question 8 Responses
  weekThirteenAndFourteenQ8OptionOne,
  weekThirteenAndFourteenQ8OptionTwo,
  weekThirteenAndFourteenQ8OptionThree,
  weekThirteenAndFourteenQ8OptionFour,
  weekThirteenAndFourteenQ8OptionFive,

  // Recommendations
  recommendationOne,
  recommendationTwo,
  recommendationThree,
}: IFinalResponseChapter3): string => {
  const params = {
    year,
    schoolName,
    section,
    teacherName,
    weekTenAndElevenQ1OptionOne,
    weekTenAndElevenQ1OptionTwo,
    weekTenAndElevenQ1OptionThree,
    weekTenAndElevenQ1OptionFour,
    weekTenAndElevenQ1OptionFive,
    weekTenAndElevenQ2OptionOne,
    weekTenAndElevenQ2OptionTwo,
    weekTenAndElevenQ2OptionThree,
    weekTenAndElevenQ2OptionFour,
    weekTenAndElevenQ2OptionFive,
    weekTenAndElevenQ6OptionOne,
    weekTenAndElevenQ6OptionTwo,
    weekTenAndElevenQ6OptionThree,
    weekTenAndElevenQ6OptionFour,
    weekTenAndElevenQ6OptionFive,
    weekTwelveQ1OptionOne,
    weekTwelveQ1OptionTwo,
    weekTwelveQ1OptionThree,
    weekTwelveQ1OptionFour,
    weekTwelveQ1OptionFive,
    weekTwelveQ5OptionOne,
    weekTwelveQ5OptionTwo,
    weekTwelveQ5OptionThree,
    weekTwelveQ5OptionFour,
    weekTwelveQ5OptionFive,
    weekThirteenAndFourteenQ1OptionOne,
    weekThirteenAndFourteenQ1OptionTwo,
    weekThirteenAndFourteenQ1OptionThree,
    weekThirteenAndFourteenQ1OptionFour,
    weekThirteenAndFourteenQ1OptionFive,
    weekThirteenAndFourteenQ2OptionOne,
    weekThirteenAndFourteenQ2OptionTwo,
    weekThirteenAndFourteenQ2OptionThree,
    weekThirteenAndFourteenQ2OptionFour,
    weekThirteenAndFourteenQ2OptionFive,
    weekThirteenAndFourteenQ3OptionOne,
    weekThirteenAndFourteenQ3OptionTwo,
    weekThirteenAndFourteenQ3OptionThree,
    weekThirteenAndFourteenQ3OptionFour,
    weekThirteenAndFourteenQ3OptionFive,
    weekThirteenAndFourteenQ8OptionOne,
    weekThirteenAndFourteenQ8OptionTwo,
    weekThirteenAndFourteenQ8OptionThree,
    weekThirteenAndFourteenQ8OptionFour,
    weekThirteenAndFourteenQ8OptionFive,
    recommendationOne,
    recommendationTwo,
    recommendationThree,
  };

  return getChapterThreeHtmlTemplate(params, generateFooter);
};
