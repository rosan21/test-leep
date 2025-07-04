// ============================================================================
// TYPE IMPORTS
// ============================================================================
import { ISurveyResponse } from "../../../../../shared/types/survey-response.types";

/**
 * Processes responses for Week 8, Question 1 of the survey.
 * This function counts the number of responses for each level of satisfaction with the program
 * and returns an array of tuples containing the option and its corresponding percentage.
 * @param responses - Array of survey responses for Week 8
 * @returns Array of tuples where each tuple contains the option string and its percentage of total responses
 */
export const week8Question1Responses = (responses: ISurveyResponse[]): [string, number][] => {
  const options = [
    "a) No, not really",
    "b) Yes, Below Averge",
    "c) It was Average",
    "d) Yes, above average",
    "e) Yes, it definitely was",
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
 * Processes responses for Week 8, Question 2 of the survey.
 * This function counts the number of responses for each level of preparedness
 * and returns an array of tuples containing the option and its corresponding percentage.
 * @param responses - Array of survey responses for Week 8
 * @returns Array of tuples where each tuple contains the option string and its percentage of total responses
 */
export const week8Question2Responses = (responses: ISurveyResponse[]): [string, number][] => {
  const options = [
    "a) Not at all",
    "b) Well and somewhat prepared",
    "c) Neutral - I am not better or worse off",
    "d) Yes, it was above average",
    "e) Very well",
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
 * Processes responses for Week 8, Question 3 of the survey.
 * This function counts the number of responses for each level of understanding of the program
 * and returns an array of tuples containing the option and its corresponding percentage.
 * @param responses - Array of survey responses for Week 8
 * @returns Array of tuples where each tuple contains the option string and its percentage of total responses
 */
export const week8Question6Responses = (responses: ISurveyResponse[]): [string, number][] => {
  const options = [
    "a) Yes, definitely",
    "b) Yes, sort",
    "c) Average",
    "d) Below Average",
    "e) No, not really my concerns/questions were not addressed",
  ];

  const counts: { [key: string]: number } = {};

  // Initialize counts to zero for each option
  options.forEach((option) => (counts[option] = 0));

  // Count the responses for Question 5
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
