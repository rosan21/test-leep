// ============================================================================
// TYPES IMPORTS
// ============================================================================
import { NineBoxConfig } from "@/modules/ninebox/types/ninebox-response.types";

/**
 * NineBox configuration for Grade 9
 *
 * This configuration uses the NEW database structure (wp_omn_*)
 * with correct Form IDs and Field IDs for Chapters 1-3 (Weeks 1-14)
 *
 * To add new weeks:
 * 1. Add the week entry to the appropriate chapter
 * 2. Use the correct formId and field IDs from the week query
 * 3. No code changes needed - system auto-detects and includes it
 */
export const nineBoxConfig: NineBoxConfig = {
  // Database tables (NEW structure)
  tables: {
    submissions: "wp_omn_form_submissions",
    answers: "wp_omn_form_submission_answers",
    userMeta: "wp_usermeta",
    users: "wp_users",
    schools: "wp_omn_schools",
    grades: "wp_omn_grade",
    sections: "wp_omn_sections",
    userSchools: "wp_user_schools",
    userGrades: "wp_user_grades",
    userSections: "wp_user_sections",
  },

  // Chapter and week configuration
  chapters: {
    1: {
      forms: {
        week1: { formId: 1, fields: { question3: 5, question4: 7 } },
        week2: { formId: 2, fields: { question3: 14, question4: 16 } },
        week3: { formId: 3, fields: { question3: 27, question4: 29 } },
        week4: { formId: 4, fields: { question3: 34, question4: 36 } },
      },
    },
    2: {
      forms: {
        week5: { formId: 5, fields: { question3: 43, question4: 45 } },
        week6: { formId: 6, fields: { question3: 54, question4: 56 } },
        week8: { formId: 7, fields: { question3: 63, question4: 65 } },
        week9: { formId: 8, fields: { question3: 74, question4: 76 } },
      },
    },
    3: {
      forms: {
        week10and11: { formId: 9, fields: { question3: 87, question4: 89 } },
        week12: { formId: 10, fields: { question3: 100, question4: 102 } },
        week13and14: { formId: 11, fields: { question3: 111, question4: 113 } },
      },
    },
    4: {
      forms: {
        week15: { formId: 12, fields: { question3: 126, question4: 128 } },
        week16: { formId: 13, fields: { question3: 135, question4: 137 } },
        week17: { formId: 14, fields: { question3: 146, question4: 148 } },
      },
    },
    5: {
      forms: {
        week18: { formId: 16, fields: { question3: 157, question4: 159 } },
        week19: { formId: 17, fields: { question3: 170, question4: 172 } },
        week20: { formId: 18, fields: { question3: 181, question4: 183 } },
        week21: { formId: 19, fields: { question3: 192, question4: 194 } },
      },
    },
  },

  // Metadata configuration
  meta: {
    gradeId: 6, // Grade 9 is represented as grade_id = 6 in wp_omn_grade
    argumentsKey: "arguments", // JSON metadata key in wp_usermeta
    schoolIdKey: "school_id",
    sectionKey: "section",
  },
} as const;
