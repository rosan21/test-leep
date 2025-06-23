import { SurveyResponse } from "../../../../types/surveyResponse";

export const week12Question1Responses = (
  responses: SurveyResponse[]
): [string, number][] => {
  const options = [
    "a) Not very gritty, I tend to give up easily",
    "b) I struggle to stay motivated when things get tough",
    "c) I try my best to persevere, but sometimes it's hard",
    "d) I am quite resilient and persistent",
    "e) I am extremely gritty and never back down from challenges",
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
  const totalResponses = Object.values(counts).reduce(
    (sum, count) => sum + count,
    0
  );

  // Convert counts to an array of key-value pairs with percentages
  return options.map((option) => {
    const count = counts[option];
    const percentage = totalResponses > 0 ? (count / totalResponses) * 100 : 0;
    return [option, Math.round(percentage * 100) / 100]; // Rounds to 2 decimal places
  });
};

export const week12Question5Responses = (
    responses: SurveyResponse[]
  ): [string, number][] => {
    const options = [
      "a) I feel defeated and give up easily",
      "b) I get upset but eventually move on and try again",
      "c) I reflect on what went wrong and learn from my mistakes",
      "d) I use setbacks as motivation to work harder and improve",
      "e) I see failures as opportunities for growth and embrace them",
    ];
  
    const counts: { [key: string]: number } = {};
  
    // Initialize counts to zero for each option
    options.forEach((option) => (counts[option] = 0));
  
    
    responses.forEach((response) => {
      const answer = response["Question 5 Response"];
      if (answer && counts.hasOwnProperty(answer)) {
        counts[answer]++;
      }
    });
  
    // Total number of responses
    const totalResponses = Object.values(counts).reduce(
      (sum, count) => sum + count,
      0
    );
  
    // Convert counts to an array of key-value pairs with percentages
    return options.map((option) => {
      const count = counts[option];
      const percentage = totalResponses > 0 ? (count / totalResponses) * 100 : 0;
      return [option, Math.round(percentage * 100) / 100]; // Rounds to 2 decimal places
    });
  };