// ============================================================================
// TYPE IMPORTS
// ============================================================================
import { ISurveyResponse } from "../../../../../shared/types/survey-response.types";

/**
 * Processes responses for Week 10 and 11, Question 1 of the survey.
 * This function counts the number of responses for each stage of change option
 * and returns an array of tuples containing the option and its corresponding percentage.
 * @param responses - Array of survey responses for Week 10 and 11
 * @returns Array of tuples where each tuple contains the option string and its percentage of total responses
 */
export const week10and11Question1Responses = (responses: ISurveyResponse[]): [string, number][] => {
  const options = [
    "a) Pre Contemplation",
    "b) Contemplation",
    "c) Preparation",
    "d) Action",
    "e) Maintenance",
  ];

  const counts: { [key: string]: number } = {};

  // Initialize counts to zero for each option
  options.forEach((option) => (counts[option] = 0));

  responses.forEach((response) => {
    const answer = response["Question 1 Response"];
    if (answer && counts.hasOwnProperty(answer)) {
      counts[answer]++;
    }
  });

  // Total number of responses
  const totalResponses = Object.values(counts).reduce((sum, count) => sum + count, 0);

  // Convert counts to an array of key-value pairs with percentages
  return options.map((option) => {
    const count = counts[option];
    const percentage = totalResponses > 0 ? (count / totalResponses) * 100 : 0;
    return [option, Math.round(percentage * 100) / 100]; // Rounds to 2 decimal places
  });
};

/**
 * Processes responses for Week 10 and 11, Question 2 of the survey.
 * This function counts the number of responses for each emotional response to change option
 * and returns an array of tuples containing the option and its corresponding percentage.
 * @param responses - Array of survey responses for Week 10 and 11
 * @returns Array of tuples where each tuple contains the option string and its percentage of total responses
 */
export const week10and11Question2Responses = (responses: ISurveyResponse[]): [string, number][] => {
  const options = [
    "a) Anxious and uncomfortable since I am unsure about what to expect",
    "b) Overwhelmed and in need of support from others",
    "c) Indifferent and unbothered  since change doesn’t bother you much",
    "d) Confident and prepared to face the change head on",
    "e) Excited and ready for new opportunities change brings",
  ];

  const counts: { [key: string]: number } = {};

  // Initialize counts to zero for each option
  options.forEach((option) => (counts[option] = 0));

  responses.forEach((response) => {
    const answer = response["Question 2 Response"];
    if (answer && counts.hasOwnProperty(answer)) {
      counts[answer]++;
    }
  });

  // Total number of responses
  const totalResponses = Object.values(counts).reduce((sum, count) => sum + count, 0);

  // Convert counts to an array of key-value pairs with percentages
  return options.map((option) => {
    const count = counts[option];
    const percentage = totalResponses > 0 ? (count / totalResponses) * 100 : 0;
    return [option, Math.round(percentage * 100) / 100]; // Rounds to 2 decimal places
  });
};

/**
 * Processes responses for Week 10 and 11, Question 3 of the survey.
 * This function counts the number of responses for each prioritization strategy option
 * and returns an array of tuples containing the option and its corresponding percentage.
 * @param responses - Array of survey responses for Week 10 and 11
 * @returns Array of tuples where each tuple contains the option string and its percentage of total responses
 */
export const week10and11Question6Responses = (responses: ISurveyResponse[]): [string, number][] => {
  const options = [
    "a) Overwhelmed and finding it difficult to handle",
    "b) Struggling to adapt and cope with the changes",
    "c) Neutral, not experiencing significant changes",
    "d) Mostly positive, with some minor concerns",
    "e) Excited and motivated to embrace new opportunities",
  ];

  const counts: { [key: string]: number } = {};

  // Initialize counts to zero for each option
  options.forEach((option) => (counts[option] = 0));

  responses.forEach((response) => {
    const answer = response["Question 6 Response"];
    if (answer && counts.hasOwnProperty(answer)) {
      counts[answer]++;
    }
  });

  // Total number of responses
  const totalResponses = Object.values(counts).reduce((sum, count) => sum + count, 0);

  // Convert counts to an array of key-value pairs with percentages
  return options.map((option) => {
    const count = counts[option];
    const percentage = totalResponses > 0 ? (count / totalResponses) * 100 : 0;
    return [option, Math.round(percentage * 100) / 100]; // Rounds to 2 decimal places
  });
};
