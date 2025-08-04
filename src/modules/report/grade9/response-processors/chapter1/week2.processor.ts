// ============================================================================
// TYPE IMPORTS
// ============================================================================
import { ISurveyResponse } from "../../../../../shared/types";

// ============================================================================
// UTILS IMPORTS
// ============================================================================
import { processSurveyQuestion } from "../../../utils/survey-question-processor.util";

const SURVEY_QUESTIONS = {
  question1: {
    field: "Question 1 Response" as keyof ISurveyResponse,
    options: [
      "a) Meeting new people / Exposure to new things",
      "b) One step closer to future success / Independence and freedom",
      "c) Starting over and fresh / new activities",
      "d) Personal Growth",
      "e) Not excited or for other reasons",
    ],
  },
  question2: {
    field: "Question 2 Response" as keyof ISurveyResponse,
    options: [
      "a) Work is harder / Failing",
      "b) New and larger environment / Meeting new people",
      "c) Bullying or peer pressure / Fighting and getting suspended",
      "d) New teachers and expectations / closer to being an adult",
      "e) No fear at all",
    ],
  },
  question6: {
    field: "Question 6 Response" as keyof ISurveyResponse,
    options: [
      "a) Family members or guardians",
      "b) Friends or peers attending the same school",
      "c) Inspirational teachers, mentors, school staff",
      "d) Personal goals and aspirations",
      "e) personal experiences or challenges",
    ],
  },
  question7: {
    field: "Question 7 Response" as keyof ISurveyResponse,
    options: [
      "a) Family members or guardians",
      "b) Friends or peers attending the same school",
      "c) Inspirational teachers, mentors, school staff",
      "d) Personal goals and aspirations",
      "e) personal experiences or challenges",
    ],
  },
};

export const week2Question1Responses = (responses: ISurveyResponse[]): [string, number][] => {
  const config = SURVEY_QUESTIONS.question1;
  return processSurveyQuestion(responses, config.field, config.options, "counts");
};

export const week2Question2Responses = (responses: ISurveyResponse[]): [string, number][] => {
  const config = SURVEY_QUESTIONS.question2;
  return processSurveyQuestion(responses, config.field, config.options, "counts");
};

export const week2Question6Responses = (responses: ISurveyResponse[]): [string, number][] => {
  const config = SURVEY_QUESTIONS.question6;
  return processSurveyQuestion(responses, config.field, config.options);
};

export const week2Question7Responses = (responses: ISurveyResponse[]): [string, number][] => {
  const config = SURVEY_QUESTIONS.question7;
  return processSurveyQuestion(responses, config.field, config.options);
};
