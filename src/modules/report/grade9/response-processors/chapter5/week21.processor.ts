// ============================================================================
// TYPE IMPORTS
// ============================================================================
import { ISurveyResponse } from "../../../../../shared/types";

export const week21Question1Responses = (
  responses: ISurveyResponse[],
): [string, string, number][] => {
  const options = [
    "a) Overwhelmed. Goal setting seems like a lot of work",
    "b) Indifferent. I'm not too concerned about setting goals",
    "c) Nervous. I'm not sure how to set specific goals yet",
    "d) Confident. I know setting SMART goals will help me succeed",
    "e) Excited! I love setting clear and achievable goals",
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

export const week21Question2Responses = (
  responses: ISurveyResponse[],
): [string, string, number][] => {
  const options = [
    "a) Uninterested. Achieving goals doesn't affect me much",
    "b) Relieved. It takes the pressure off my studies",
    "c) Motivated to set more goals and achieve even more",
    "d) Happy. It shows that hard work pays off",
    "e) Proud and accomplished. It boosts my confidence",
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

  // Count the responses for Question 2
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

export const week21Question3Responses = (
  responses: ISurveyResponse[],
): [string, string, number][] => {
  const options = [
    "a) Not motivated at all",
    "b) Slightly motivated",
    "c) Moderately motivated",
    "d) Very motivated",
    "e) Extremely Motivated",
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

  // Count the responses for Question 3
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

export const week21Question4Responses = (
  responses: ISurveyResponse[],
): [string, string, number][] => {
  const options = [
    "a) Strongly Disagree",
    "b) Disagree",
    "c) Neutral",
    "d) Agree",
    "e) Strongly Agree",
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

  // Count the responses for Question 4
  responses.forEach((response) => {
    const answer = response["Question 4 Response"];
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
