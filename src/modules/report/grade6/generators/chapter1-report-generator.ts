// ============================================================================
// TYPE IMPORTS
// ============================================================================
import { IFinalResponseChapter1 } from "../types";

// ============================================================================
// TEMPLATE IMPORTS
// ============================================================================
import { getChapterOneHtmlTemplate } from "../../../../assets/templates/report/grade6/chapter1/chapter1.template";

/**
 * Generates the HTML document for Chapter 1 of the report.
 * @param params Object containing all the necessary data for the report.
 * @returns HTML string representing the complete report.
 */
export const chapterOneDocumentGenerator = ({
  year,
  schoolName,
  section,
  teacherName,

  // Week 1
  averageAll,
  averageSchool,
  totalStudentsPercentage,

  // Week 1 Question 1 responses
  weekOneQ1OptionOne,
  weekOneQ1OptionTwo,
  weekOneQ1OptionThree,
  weekOneQ1OptionFour,
  weekOneQ1OptionFive,

  // Week 1 Question 5 responses
  weekOneQ5OptionOne,
  weekOneQ5OptionTwo,
  weekOneQ5OptionThree,
  weekOneQ5OptionFour,
  weekOneQ5OptionFive,

  // Week 2 Question 1 responses
  weekTwoQ1OptionOne,
  weekTwoQ1OptionTwo,
  weekTwoQ1OptionThree,
  weekTwoQ1OptionFour,
  weekTwoQ1OptionFive,

  // Week 2 Question 3 responses
  weekTwoQ3OptionOne,
  weekTwoQ3OptionTwo,
  weekTwoQ3OptionThree,
  weekTwoQ3OptionFour,
  weekTwoQ3OptionFive,

  // Week 2 Questions 6 responses
  weekTwoQ6OptionOne,
  weekTwoQ6OptionTwo,
  weekTwoQ6OptionThree,
  weekTwoQ6OptionFour,
  weekTwoQ6OptionFive,

  // Week 2 Questions 7 responses
  weekTwoQ7OptionOne,
  weekTwoQ7OptionTwo,
  weekTwoQ7OptionThree,
  weekTwoQ7OptionFour,
  weekTwoQ7OptionFive,

  // Week 3 Question 6 responses
  weekThreeQ6OptionOne,
  weekThreeQ6OptionTwo,
  weekThreeQ6OptionThree,
  weekThreeQ6OptionFour,
  weekThreeQ6OptionFive,

  // Week 3 Question 7 responses
  weekThreeQ7OptionOne,
  weekThreeQ7OptionTwo,
  weekThreeQ7OptionThree,
  weekThreeQ7OptionFour,
  weekThreeQ7OptionFive,

  // Week 3 Question 8 responses
  weekThreeQ8OptionOne,
  weekThreeQ8OptionTwo,
  weekThreeQ8OptionThree,
  weekThreeQ8OptionFour,
  weekThreeQ8OptionFive,

  // Week 4 Question 5 responses
  weekFourQ5OptionOne,
  weekFourQ5OptionTwo,
  weekFourQ5OptionThree,
  weekFourQ5OptionFour,
  weekFourQ5OptionFive,

  // Week 4 Question 6 responses
  weekFourQ6OptionOne,
  weekFourQ6OptionTwo,
  weekFourQ6OptionThree,
  weekFourQ6OptionFour,
  weekFourQ6OptionFive,

  // Week 4 Question 7 responses
  weekFourQ7OptionOne,
  weekFourQ7OptionTwo,
  weekFourQ7OptionThree,
  weekFourQ7OptionFour,
  weekFourQ7OptionFive,

  // Recommendations
  // recommendationOne,
  // recommendationTwo,
  // recommendationThree,
  // recommendationFour,
}: IFinalResponseChapter1): string => {
  const params = {
    year,
    schoolName,
    section,
    teacherName,

    // Week 1
    averageAll,
    averageSchool,
    totalStudentsPercentage,

    // Week 1 Question 1 responses
    weekOneQ1OptionOne,
    weekOneQ1OptionTwo,
    weekOneQ1OptionThree,
    weekOneQ1OptionFour,
    weekOneQ1OptionFive,

    // Week 1 Question 5 responses
    weekOneQ5OptionOne,
    weekOneQ5OptionTwo,
    weekOneQ5OptionThree,
    weekOneQ5OptionFour,
    weekOneQ5OptionFive,

    // Week 2 Question 1 responses
    weekTwoQ1OptionOne,
    weekTwoQ1OptionTwo,
    weekTwoQ1OptionThree,
    weekTwoQ1OptionFour,
    weekTwoQ1OptionFive,

    // Week 2 Question 3 responses
    weekTwoQ3OptionOne,
    weekTwoQ3OptionTwo,
    weekTwoQ3OptionThree,
    weekTwoQ3OptionFour,
    weekTwoQ3OptionFive,

    // Week 2 Questions 6 responses
    weekTwoQ6OptionOne,
    weekTwoQ6OptionTwo,
    weekTwoQ6OptionThree,
    weekTwoQ6OptionFour,
    weekTwoQ6OptionFive,

    // Week 2 Questions 7 responses
    weekTwoQ7OptionOne,
    weekTwoQ7OptionTwo,
    weekTwoQ7OptionThree,
    weekTwoQ7OptionFour,
    weekTwoQ7OptionFive,

    // Week 3 Question 6 responses
    weekThreeQ6OptionOne,
    weekThreeQ6OptionTwo,
    weekThreeQ6OptionThree,
    weekThreeQ6OptionFour,
    weekThreeQ6OptionFive,

    // Week 3 Question 7 responses
    weekThreeQ7OptionOne,
    weekThreeQ7OptionTwo,
    weekThreeQ7OptionThree,
    weekThreeQ7OptionFour,
    weekThreeQ7OptionFive,

    // Week 3 Question 8 responses
    weekThreeQ8OptionOne,
    weekThreeQ8OptionTwo,
    weekThreeQ8OptionThree,
    weekThreeQ8OptionFour,
    weekThreeQ8OptionFive,

    // Week 4 Question 5 responses
    weekFourQ5OptionOne,
    weekFourQ5OptionTwo,
    weekFourQ5OptionThree,
    weekFourQ5OptionFour,
    weekFourQ5OptionFive,

    // Week 4 Question 6 responses
    weekFourQ6OptionOne,
    weekFourQ6OptionTwo,
    weekFourQ6OptionThree,
    weekFourQ6OptionFour,
    weekFourQ6OptionFive,

    // Week 4 Question 7 responses
    weekFourQ7OptionOne,
    weekFourQ7OptionTwo,
    weekFourQ7OptionThree,
    weekFourQ7OptionFour,
    weekFourQ7OptionFive,

    // Recommendations
    // recommendationOne,
    // recommendationTwo,
    // recommendationThree,
    // recommendationFour,
  };

  return getChapterOneHtmlTemplate(params);
};
