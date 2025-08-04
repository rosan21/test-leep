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
  question5: {
    field: "Question 5 Response" as keyof ISurveyResponse,
    options: [
      "a) Very confident",
      "b) Mostly confident",
      "c) Sometimes confident",
      "d) Rarely confident",
      "e) Not confident at all",
    ],
  },
  question6: {
    field: "Question 6 Response" as keyof ISurveyResponse,
    options: [
      "a) Distractions like phone, friends, or games",
      "b) I forget what I need to do",
      "c) I don’t understand the assignment",
      "d) I get bored or lose focus",
      "e) I don’t know",
    ],
  },
  question7: {
    field: "Question 7 Response" as keyof ISurveyResponse,
    options: [
      "a) Someone to check in and help me stay on track",
      "b) A schedule I can follow with breaks and reminders",
      "c) Tips and examples from other students",
      "d) I’m not sure — I need help figuring it out",
      "e) More workshops to help me with this",
    ],
  },
};

// ============================================================================
// IMPLEMENTATION OF WEEK 2 QUESTION PROCESSORS
// ============================================================================
export const week4Question5Responses = (responses: ISurveyResponse[]): [string, number][] => {
  const config = SURVEY_QUESTIONS.question5;
  return processSurveyQuestion(responses, config.field, config.options);
};

export const week4Question6Responses = (responses: ISurveyResponse[]): [string, number][] => {
  const config = SURVEY_QUESTIONS.question6;
  return processSurveyQuestion(responses, config.field, config.options);
};

export const week4Question7Responses = (responses: ISurveyResponse[]): [string, number][] => {
  const config = SURVEY_QUESTIONS.question7;
  return processSurveyQuestion(responses, config.field, config.options);
};
