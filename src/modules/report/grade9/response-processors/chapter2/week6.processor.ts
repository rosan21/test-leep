// ============================================================================
// TYPE IMPORTS
// ============================================================================
import { ISurveyResponse } from "../../../../../shared/types/survey-response.types";

/**
 * Processes responses for Week 6, Question 1 of the survey.
 * This function counts the number of responses for each engagement option
 * and returns an array of tuples containing the option and its corresponding percentage.
 * @param responses - Array of survey responses for Week 6
 * @returns Array of tuples where each tuple contains the option string and its percentage of total responses
 */
export const week6Question1Responses = (responses: ISurveyResponse[]): [string, number][] => {
  const options = [
    "a) Sports teams and other social clubs",
    "b) Volunteer opportunities within school",
    "c) Building relationships with Teacher and Staff",
    "d) Initiate my own projects and propose them to school",
    "e) Other or none identified as of yet",
  ];

  const counts: { [key: string]: number } = {};

  // Initialize counts to zero for each option
  options.forEach((option) => (counts[option] = 0));

  // Count the responses for Question 5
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
 * Processes responses for Week 6, Question 2 of the survey.
 * This function counts the number of responses for each engagement option
 * and returns an array of tuples containing the option and its corresponding percentage.
 * @param responses - Array of survey responses for Week 6
 * @returns Array of tuples where each tuple contains the option string and its percentage of total responses
 */
export const week6Question2Responses = (responses: ISurveyResponse[]): [string, number][] => {
  const options = [
    "a) Sports teams and other social clubs",
    "b) Volunteer opportunities within school",
    "c) Building relationships with Teacher and Staff",
    "d) Initiate my own projects and propose them to school",
    "e) Other or none identified as of yet",
  ];

  const counts: { [key: string]: number } = {};

  // Initialize counts to zero for each option
  options.forEach((option) => (counts[option] = 0));

  // Count the responses for Question 5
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
 * Processes responses for Week 6, Question 3 of the survey.
 * This function counts the number of responses for each level of commitment
 * and returns an array of tuples containing the option and its corresponding percentage.
 * @param responses - Array of survey responses for Week 6
 * @returns Array of tuples where each tuple contains the option string and its percentage of total responses
 */
export const week6Question3Responses = (responses: ISurveyResponse[]): [string, number][] => {
  const options = [
    "a) Extremely Uncommitted",
    "b) Not very committed",
    "c) I am not sure how committed I am",
    "d) I am committed",
    "e) There is no doubt I am committed to completing",
  ];

  const counts: { [key: string]: number } = {};

  // Initialize counts to zero for each option
  options.forEach((option) => (counts[option] = 0));

  // Count the responses for Question 5
  responses.forEach((response) => {
    const answer = response["Question 3 Response"];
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
