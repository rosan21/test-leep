// ============================================================================
// TYPE IMPORTS
// ============================================================================
import { ISurveyResponse } from "../../../../../shared/types";

// ============================================================================
// UTILS IMPORTS
// ============================================================================
import { processSurveyQuestion } from "../../../utils/survey-question-processor.util";

// ============================================================================
// CONFIGURATION
// ============================================================================
const SURVEY_QUESTIONS = {
  question6: {
    field: "Question 6 Response" as keyof ISurveyResponse,
    options: [
      "a) When I feel safe and respected",
      "b) When I know the person well",
      "c) When the topic is something I care about",
      "d) When I’m given time to think",
      "e) I’m still learning how to communicate better",
    ],
  },
  question7: {
    field: "Question 7 Response" as keyof ISurveyResponse,
    options: [
      "a) Speaking clearly so others understand me",
      "b) Listening to others without interrupting",
      "c) Working better in a group or team",
      "d) Explaining how I feel without getting upset",
      "e) All of the above",
    ],
  },
  question8: {
    field: "Question 8 Response" as keyof ISurveyResponse,
    options: [
      "a) I get to see my friends",
      "b) I like learning new things",
      "c) I enjoy my teachers and classes",
      "d) School environment and extracurricular activities",
      "e) I don't really like school, but I come anyway",
    ],
  },
};

// ============================================================================
// IMPLEMENTATION OF WEEK 2 QUESTION PROCESSORS
// ============================================================================
export const week3Question6Responses = (responses: ISurveyResponse[]): [string, number][] => {
  const config = SURVEY_QUESTIONS.question6;
  return processSurveyQuestion(responses, config.field, config.options);
};

export const week3Question7Responses = (responses: ISurveyResponse[]): [string, number][] => {
  const config = SURVEY_QUESTIONS.question7;
  return processSurveyQuestion(responses, config.field, config.options);
};

export const week3Question8Responses = (responses: ISurveyResponse[]): [string, number][] => {
  const config = SURVEY_QUESTIONS.question8;
  return processSurveyQuestion(responses, config.field, config.options);
};
