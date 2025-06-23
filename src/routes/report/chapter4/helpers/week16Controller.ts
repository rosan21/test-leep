import {SurveyResponse} from "../../../../types/surveyResponse"

export const week16Question1Responses = (
  responses: SurveyResponse[]
): [string, number][] => {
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

export const week16Question2Responses = (
  responses: SurveyResponse[]
): [string, number][] => {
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

export const week16Question6Responses = (
    responses: SurveyResponse[]
  ): [string, number][] => {
    const options = [
      "a) Poor",
      "b) Below Average",
      "c) Average",
      "d) Above Average",
      "e) Excellent",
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