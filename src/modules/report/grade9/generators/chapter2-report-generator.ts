// ============================================================================
// TYPE IMPORTS
// ============================================================================
import { IFinalResponseChapter2 } from "../types";

// ============================================================================
// TEMPLATE IMPORTS
// ============================================================================
import { getChapterTwoHtmlTemplate } from "../../../../assets/templates/report/grade9/chapter2/chapter2.template";

// ============================================================================
// UTILS IMPORTS
// ============================================================================
import { generateFooter } from "../utils/footer.utils";

/**
 * Generates the HTML document for Chapter 2 of the report.
 * @param params Object containing all the necessary data for the report.
 * @returns HTML string representing the complete report.
 */
export const chapterTwoDocumentGenerator = ({
  year,
  schoolName,
  section,
  teacherName,

  weekFiveQ1OptionOne,
  weekFiveQ1OptionTwo,
  weekFiveQ1OptionThree,
  weekFiveQ1OptionFour,
  weekFiveQ1OptionFive,
  weekFiveQ2OptionOne,
  weekFiveQ2OptionTwo,
  weekFiveQ2OptionThree,
  weekFiveQ2OptionFour,
  weekFiveQ2OptionFive,
  weekSixQ1MostResponse,
  weekSixQ1MostResponsePercentage,
  weekSixQ2MostResponse,
  weekSixQ2MostResponsePercentage,
  uncommitted,
  notSure,
  committed,
  weekEightQ1TotalPercentage,
  weekEightQ2TotalPercentage,
  weekEightQ6TotalPercentage,
  weekNineQ2OptionOne,
  weekNineQ2OptionTwo,
  weekNineQ2OptionThree,
  weekNineQ2OptionFour,
  weekNineQ2OptionFive,
  weekNineQ7OptionOne,
  weekNineQ7OptionTwo,
  weekNineQ7OptionThree,
  weekNineQ7OptionFour,
  weekNineQ7OptionFive,
  recommendationOne,
  recommendationTwo,
  recommendationThree,
}: IFinalResponseChapter2): string => {
  const params = {
    year,
    schoolName,
    section,
    teacherName,
    weekFiveQ1OptionOne,
    weekFiveQ1OptionTwo,
    weekFiveQ1OptionThree,
    weekFiveQ1OptionFour,
    weekFiveQ1OptionFive,
    weekFiveQ2OptionOne,
    weekFiveQ2OptionTwo,
    weekFiveQ2OptionThree,
    weekFiveQ2OptionFour,
    weekFiveQ2OptionFive,
    weekSixQ1MostResponse,
    weekSixQ1MostResponsePercentage,
    weekSixQ2MostResponse,
    weekSixQ2MostResponsePercentage,
    uncommitted,
    notSure,
    committed,
    weekEightQ1TotalPercentage,
    weekEightQ2TotalPercentage,
    weekEightQ6TotalPercentage,
    weekNineQ2OptionOne,
    weekNineQ2OptionTwo,
    weekNineQ2OptionThree,
    weekNineQ2OptionFour,
    weekNineQ2OptionFive,
    weekNineQ7OptionOne,
    weekNineQ7OptionTwo,
    weekNineQ7OptionThree,
    weekNineQ7OptionFour,
    weekNineQ7OptionFive,
    recommendationOne,
    recommendationTwo,
    recommendationThree,
  };

  return getChapterTwoHtmlTemplate(params, generateFooter);
};
