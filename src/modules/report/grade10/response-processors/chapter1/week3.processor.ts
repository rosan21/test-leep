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
  question2: {
    field: "Question 2 Response" as keyof ISurveyResponse,
    options: ["a) Never", "b) Not really", "c) Sometimes", "d) Yes", "e) Always"],
  },

  question5: {
    field: "Question 5 Response" as keyof ISurveyResponse,
    options: [
      "a) I stay upset",
      "b) Takes a long time",
      "c) I try",
      "d) I recover",
      "e) I bounce back fast",
    ],
  },

  question6: {
    field: "Question 6 Response" as keyof ISurveyResponse,
    options: [
      "a) I just stop",
      "b) Not really",
      "c) Sometimes",
      "d) I try",
      "e) I always bounce back",
    ],
  },
};

// ============================================================================
// IMPLEMENTATION OF WEEK 3 QUESTION PROCESSORS
// ============================================================================

export const week3Question2Responses = (responses: ISurveyResponse[]): [string, number][] => {
  const config = SURVEY_QUESTIONS.question2;
  return processSurveyQuestion(responses, config.field, config.options);
};

export const week3Question5Responses = (responses: ISurveyResponse[]): [string, number][] => {
  const config = SURVEY_QUESTIONS.question5;
  return processSurveyQuestion(responses, config.field, config.options);
};

export const week3Question6Responses = (responses: ISurveyResponse[]): [string, number][] => {
  const config = SURVEY_QUESTIONS.question6;
  return processSurveyQuestion(responses, config.field, config.options);
};
