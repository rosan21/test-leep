// ============================================================================
// TYPE IMPORTS
// ============================================================================
import { ISurveyResponse } from "../../../../../shared/types/survey-response.types";

/**
 * Processes responses for Week 9, Question 1 of the survey.
 * This function counts the number of responses for each sense of belonging option
 * and returns an array of tuples containing the option, its recommendation, and its corresponding percentage.
 * @param responses - Array of survey responses for Week 9
 * @returns Array of tuples where each tuple contains the option string, recommendation string, and percentage of total responses
 */
export const week9Question1Responses = (
  responses: ISurveyResponse[],
): [string, string, number][] => {
  const options = [
    "a) No, not really",
    "b) Below Average",
    "c) Average",
    "d) Yes, above average",
    "e) Yes, definitely",
  ];

  const recommendations = [
    "Implement a buddy system where existing students are paired with new newcomers to provide guidance and support during their transition period",
    "LEEP student- lead forum or focus groups to gather feedback and insights on the factors contributing to this below average rating for belonging within high school community",
    "LEEP student- lead forum or focus groups to gather feedback and insights on the factors contributing to this below average rating for belonging within high school community",
    "Maintain and enhance the strong sense of belonging by establishing a peer-led Ambassador program where enthusiastic students can welcome newcomers and ensure they feel valued and connected",
    "Maintain and enhance the strong sense of belonging by establishing a peer-led Ambassador program where enthusiastic students can welcome newcomers and ensure they feel valued and connected",
  ];

  const counts: { [key: string]: number } = {};

  // Initialize counts to zero for each option
  options.forEach((option) => (counts[option] = 0));

  // Count the responses for Question 1
  responses.forEach((response) => {
    const answer = response["Question 1 Response"];
    if (answer && counts.hasOwnProperty(answer)) {
      counts[answer]++;
    }
  });

  // Total number of responses
  const totalResponses = Object.values(counts).reduce((sum, count) => sum + count, 0);

  // Convert counts to an array of key-value pairs with percentages and recommendations
  return options.map((option, index) => {
    const count = counts[option];
    const percentage = totalResponses > 0 ? (count / totalResponses) * 100 : 0;
    const recommendation = recommendations[index]; // Get the corresponding recommendation
    return [option, recommendation, Math.round(percentage * 100) / 100]; // Return as an array
  });
};

/**
 * Processes responses for Week 9, Question 2 of the survey.
 * This function counts the number of responses for each clarity of available resources option
 * and returns an array of tuples containing the option, its recommendation, and its corresponding percentage.
 * @param responses - Array of survey responses for Week 9
 * @returns Array of tuples where each tuple contains the option string, recommendation string, and percentage of total responses
 */
export const week9Question2Responses = (
  responses: ISurveyResponse[],
): [string, string, number][] => {
  const options = [
    "a) No, not really",
    "b) Below Average",
    "c) Average",
    "d) Yes, above average",
    "e) Yes, definitely clear",
  ];

  const recommendations = [
    "Implement follow up training session for students and teachers to familiarize them with available resources",
    "Create an engaging 'Resource Discovery' week where students explore different school support services",
    "Create an engaging 'Resource Discovery' week where students explore different school support services ",
    "Establish a student - led 'Resource Ambassadors' program to actively promote and guide peers toward valuable resources ",
    "Establish a student - led 'Resource Ambassadors' program to actively promote and guide peers toward valuable resources ",
  ];

  const counts: { [key: string]: number } = {};

  // Initialize counts to zero for each option
  options.forEach((option) => (counts[option] = 0));

  // Count the responses for Question 1
  responses.forEach((response) => {
    const answer = response["Question 2 Response"];
    if (answer && counts.hasOwnProperty(answer)) {
      counts[answer]++;
    }
  });

  // Total number of responses
  const totalResponses = Object.values(counts).reduce((sum, count) => sum + count, 0);

  // Convert counts to an array of key-value pairs with percentages and recommendations
  return options.map((option, index) => {
    const count = counts[option];
    const percentage = totalResponses > 0 ? (count / totalResponses) * 100 : 0;
    const recommendation = recommendations[index]; // Get the corresponding recommendation
    return [option, recommendation, Math.round(percentage * 100) / 100]; // Return as an array
  });
};

/**
 * Processes responses for Week 9, Question 3 of the survey.
 * This function counts the number of responses for each intrinsic motivation factor option
 * and returns an array of tuples containing the option, its recommendation, and its corresponding percentage.
 * @param responses - Array of survey responses for Week 9
 * @returns Array of tuples where each tuple contains the option string, recommendation string, and percentage of total responses
 */
export const week9Question3Responses = (
  responses: ISurveyResponse[],
): [string, string, number][] => {
  const options = [
    "a) External rewards like grades or praise",
    "b) The desire to prove your abilities to yourself",
    "c) The support and encouragement of friends, family and school community",
    "d) Setting and achieving personal goals",
    "e) The joy of learning and curiosity",
  ];

  const recommendations = [
    "Work with your LEEP Relationship Coach to create a culture in the school community where feedback and growth in addition to letter grades to foster intrinsic motivation",
    "Implement regular self assessment and reflection exercises, helping students set personal benchmarks and track their progress",
    "Create a mentorship circle program where students are paired with mentors from their schools community, including teachers, parents and older students",
    "Post SMART Goal LEEP workshop, provide regular check-ins to help them stay on track and celebrate their accomplishment",
    "Work with LEEP to foster a culture of inquiry and exploration",
  ];

  const counts: { [key: string]: number } = {};

  // Initialize counts to zero for each option
  options.forEach((option) => (counts[option] = 0));

  // Count the responses for Question 1
  responses.forEach((response) => {
    const answer = response["Question 3 Response"];
    if (answer && counts.hasOwnProperty(answer)) {
      counts[answer]++;
    }
  });

  // Total number of responses
  const totalResponses = Object.values(counts).reduce((sum, count) => sum + count, 0);

  // Convert counts to an array of key-value pairs with percentages and recommendations
  return options.map((option, index) => {
    const count = counts[option];
    const percentage = totalResponses > 0 ? (count / totalResponses) * 100 : 0;
    const recommendation = recommendations[index]; // Get the corresponding recommendation
    return [option, recommendation, Math.round(percentage * 100) / 100]; // Return as an array
  });
};

/**
 * Processes responses for Week 9, Question 4 of the survey.
 * This function counts the number of responses for each level of agreement with the statement
 * and returns an array of tuples containing the option and its corresponding percentage.
 * @param responses - Array of survey responses for Week 9
 * @returns Array of tuples where each tuple contains the option string and its percentage of total responses
 */
export const week9Question4Responses = (responses: ISurveyResponse[]): [string, number][] => {
  const options = [
    "a) Strongly Disagree",
    "b) Disagree",
    "c) Neutral",
    "d) Agree",
    "e) Strongly Agree",
  ];

  const counts: { [key: string]: number } = {};

  // Initialize counts to zero for each option
  options.forEach((option) => (counts[option] = 0));

  // Count the responses for Question 5
  responses.forEach((response) => {
    const answer = response["Question 4 Response"];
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
 * Processes responses for Week 9, Question 5 of the survey.
 * This function counts the number of responses for each level of confidence in academic performance
 * and returns an array of tuples containing the option and its corresponding percentage.
 * @param responses - Array of survey responses for Week 9
 * @returns Array of tuples where each tuple contains the option string and its percentage of total responses
 */
export const week9Question7Responses = (responses: ISurveyResponse[]): [string, number][] => {
  const options = ["a) Poor", "b) Below Average", "c) Average", "d) Above Average", "e) Excellent"];

  const counts: { [key: string]: number } = {};

  // Initialize counts to zero for each option
  options.forEach((option) => (counts[option] = 0));

  // Count the responses for Question 5
  responses.forEach((response) => {
    const answer = response["Question 7 Response"];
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
