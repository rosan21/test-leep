// ============================================================================
// TYPES IMPORTS
// ============================================================================
import { NineBoxConfig } from "@/modules/ninebox/types/ninebox-response.types";

export const nineBoxConfig: NineBoxConfig = {
  tables: {
    items: "wp_frm_items",
    itemMetas: "wp_frm_item_metas",
    userMeta: "wp_usermeta",
    users: "wp_users",
  },
  chapters: {
    1: {
      forms: {
        week1: { formId: 4, fields: { question3: 25, question4: 28 } },
        week2: { formId: 5, fields: { question3: 51, question4: 54 } },
        week3: { formId: 6, fields: { question3: 80, question4: 83 } },
        week4: { formId: 7, fields: { question3: 103, question4: 106 } },
      },
    },
    2: {
      forms: {
        week5: { formId: 8, fields: { question3: 129, question4: 132 } },
        week6: { formId: 9, fields: { question3: 158, question4: 161 } },
        week8: { formId: 10, fields: { question3: 184, question4: 187 } },
        week9: { formId: 11, fields: { question3: 213, question4: 216 } },
      },
    },
    3: {
      forms: {
        week10and11: { formId: 12, fields: { question3: 247, question4: 250 } },
        week12: { formId: 13, fields: { question3: 279, question4: 282 } },
        week13and14: { formId: 14, fields: { question3: 311, question4: 314 } },
      },
    },
    4: {
      forms: {
        week15: { formId: 15, fields: { question3: 346, question4: 349 } },
        week16: { formId: 16, fields: { question3: 381, question4: 384 } },
        week17: { formId: 17, fields: { question3: 407, question4: 410 } },
      },
    },
    5: {
      forms: {
        week18: { formId: 25, fields: { question3: 478, question4: 481 } },
        week19: { formId: 26, fields: { question3: 510, question4: 513 } },
        week20: { formId: 27, fields: { question3: 539, question4: 542 } },
        week21: { formId: 28, fields: { question3: 568, question4: 571 } },
      },
    },
  },
  metaKeys: {
    grades: "grades",
    schoolName: "school_name",
  },
  gradeValue: "grade-9",
} as const;
