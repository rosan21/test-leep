import { SurveyResponse } from "../../../../types/surveyResponse";

export const week8Question1Responses = (
    responses: SurveyResponse[]
  ): [string, number][] => {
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
  
  export const week8Question2Responses = (
      responses: SurveyResponse[]
    ): [string, number][] => {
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
  
    export const week8Question6Responses = (
      responses: SurveyResponse[]
    ): [string, number][] => {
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