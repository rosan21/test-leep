// ============================================================================
// TYPE IMPORTS
// ============================================================================
import { ISurveyResponse } from "../../../../../shared/types/survey-response.types";

/**
 * Processes responses for Week 17, Question 1 of the survey.
 * This function counts the number of responses for each option and returns an array of tuples
 * containing the option, a recommendation based on the response, and the percentage of responses.
 * @param responses - Array of survey responses for Week 17
 * @returns Array of tuples where each tuple contains the option string, recommendation, and percentage of responses
 */
export const week17Question1Responses = (
  responses: ISurveyResponse[],
): [string, string, number][] => {
  const options = [
    "a) Not at all",
    "b) To some extent",
    "c) Moderately - average",
    "d) To a great extent",
    "e) Significantly",
  ];

  const recommendations = [
    "Expand Practical Applications: Link project management skills to personal goals, like organizing a school event or planning for college.",
    "Create Collaborative Opportunities: Offer cross-class or multi-group projects to enhance teamwork and innovation",
    "Create Collaborative Opportunities: Offer cross-class or multi-group projects to enhance teamwork and innovation",
    "Develop a Project Showcase: Allow students to present their projects to peers, teachers, or even the community to build pride and visibility.",
    "Develop a Project Showcase: Allow students to present their projects to peers, teachers, or even the community to build pride and visibility.",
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
 * Processes responses for Week 17, Question 2 of the survey.
 * This function counts the number of responses for each option and returns an array of tuples
 * containing the option, a recommendation based on the response, and the percentage of responses.
 * @param responses - Array of survey responses for Week 17
 * @returns Array of tuples where each tuple contains the option string, recommendation, and percentage of responses
 */
export const week17Question2Responses = (
  responses: ISurveyResponse[],
): [string, string, number][] => {
  const options = [
    "a) Do not enhance and zero interest in learning more",
    "b) Enhance",
    "c) Neutral",
    "d) Minimally Enhance",
    "e) Greatly enhance and interested in learning more",
  ];

  const recommendations = [
    "Targeted Skill Building: Focus on the stages of project management where students feel the most uncertain, such as planning or execution.",
    "Introduce Advanced Scenarios: Provide complex, real-world project simulations to challenge their skills further.",
    "Reframe Challenges as Opportunities: Help students see setbacks as learning experiences and opportunities to grow resilience and adaptability",
    "Targeted Skill Building: Focus on the stages of project management where students feel the most uncertain, such as planning or execution.",
    "Introduce Advanced Scenarios: Provide complex, real-world project simulations to challenge their skills further.",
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
 * Processes responses for Week 17, Question 3 of the survey.
 * This function counts the number of responses for each motivation level option
 * and returns an array of tuples containing the option, a recommendation based on the response,
 * and the percentage of responses.
 * @param responses - Array of survey responses for Week 17
 * @returns Array of tuples where each tuple contains the option string, recommendation, and percentage of responses
 */
export const week17Question3Responses = (
  responses: ISurveyResponse[],
): [string, string, number][] => {
  const options = [
    "a) Not motivated",
    "b) Somewhat motivated",
    "c) Neutral",
    "d) Motivated",
    "e) Extremely motivated",
  ];

  const recommendations = [
    "Promote Long-Term Planning: Help students map out future projects to connect their current skills to future aspirations.",
    "Promote Long-Term Planning: Help students map out future projects to connect their current skills to future aspirations.",
    "Encourage Peer Mentorship: Have confident students guide their peers, sharing tips on managing tasks, time, and problem-solving.",
    "Encourage Peer Mentorship: Have confident students guide their peers, sharing tips on managing tasks, time, and problem-solving.",
    "Encourage Peer Mentorship: Have confident students guide their peers, sharing tips on managing tasks, time, and problem-solving.",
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
 * Processes responses for Week 17, Question 4 of the survey.
 * This function counts the number of responses for each option and returns an array of tuples
 * containing the option, a recommendation based on the response, and the percentage of responses.
 * @param responses - Array of survey responses for Week 17
 * @returns Array of tuples where each tuple contains the option string, recommendation, and percentage of responses
 */
export const week17Question5Responses = (
  responses: ISurveyResponse[],
): [string, string, number][] => {
  const options = [
    "a) Set clear goals and priorities",
    "b) Ask for help when needed",
    "c) Don't procrastinate, start early",
    "d) Break tasks into smaller steps",
    "e) Influencing project team to stay on task without being the boss",
  ];

  const recommendations = [
    "Use Real-Life Examples: Share relatable stories of how project management applies to everyday life to make the concepts more engaging.",
    "Provide More Support: Introduce step-by-step guides or templates to help students navigate challenging stages.",
    "Use Real-Life Examples: Share relatable stories of how project management applies to everyday life to make the concepts more engaging.",
    "Provide More Support: Introduce step-by-step guides or templates to help students navigate challenging stages.",
    "Use Real-Life Examples: Share relatable stories of how project management applies to everyday life to make the concepts more engaging.",
  ];

  const counts: { [key: string]: number } = {};

  // Initialize counts to zero for each option
  options.forEach((option) => (counts[option] = 0));

  // Count the responses for Question 1
  responses.forEach((response) => {
    const answer = response["Question 5 Response"];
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
 * Processes responses for Week 17, Question 6 of the survey.
 * This function counts the number of responses for each option regarding project management stages
 * and returns an array of tuples containing the option and its corresponding percentage.
 * @param responses - Array of survey responses for Week 17
 * @returns Array of tuples where each tuple contains the option string and its percentage of total responses
 */
export const week17Question6Responses = (responses: ISurveyResponse[]): [string, number][] => {
  const options = [
    "a) Initiation: Defining the project's purpose, goals , and scope",
    "b) Planning: Creating a detailed roadmap, assigning tasks, and setting timelines",
    "c) Execution: Implementing the project plan and collaborating with the team",
    "d) Monitoring and Control: Tracking progress, identifying issues, and making adjustments",
    "e) Closing: Wrapping up the project, evaluating outcomes, and reflecting on the experience",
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
