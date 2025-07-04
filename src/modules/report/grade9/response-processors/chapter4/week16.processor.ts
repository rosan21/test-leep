// ============================================================================
// TYPE IMPORTS
// ============================================================================
import { ISurveyResponse } from "../../../../../shared/types/survey-response.types";

/**
 * Processes responses for Week 16, Question 1 of the survey.
 * This function counts the number of responses for each teamwork preference option
 * and returns an array of tuples containing the option and its corresponding percentage.
 * @param responses - Array of survey responses for Week 16
 * @returns Array of tuples where each tuple contains the option string and its percentage of total responses
 */
export const week16Question1Responses = (responses: ISurveyResponse[]): [string, number][] => {
  const options = [
    "a) Love it, great team player",
    "b) Generally enjoy, but prefer solo work",
    "c) Neutral, it depends on the group",
    "d) Dislike, prefer solo work",
    "e) Hate it, prefer solo work always",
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
 * Processes responses for Week 16, Question 2 of the survey.
 * This function counts the number of responses for each confidence level option
 * and returns an array of tuples containing the option and its corresponding percentage.
 * @param responses - Array of survey responses for Week 16
 * @returns Array of tuples where each tuple contains the option string and its percentage of total responses
 */
export const week16Question2Responses = (responses: ISurveyResponse[]): [string, number][] => {
  const options = [
    "a) Poorly",
    "b) Not very well",
    "c) Moderately",
    "d) Well",
    "e) Extremely well",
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
 * Processes responses for Week 16, Question 3 of the survey.
 * This function counts the number of responses for each option regarding setbacks
 * and returns an array of tuples containing the option and its corresponding percentage.
 * @param responses - Array of survey responses for Week 16
 * @returns Array of tuples where each tuple contains the option string and its percentage of total responses
 */
export const week16Question6Responses = (responses: ISurveyResponse[]): [string, number][] => {
  const options = ["a) Poor", "b) Below Average", "c) Average", "d) Above Average", "e) Excellent"];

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
