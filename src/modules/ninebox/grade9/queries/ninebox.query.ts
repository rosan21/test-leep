import { nineBoxConfig } from "@/modules/ninebox/utils/constants";
import { getChapterData, validateChapters } from "@/modules/ninebox/utils/chapter.util";

/**
 * Generates a dynamic SQL query for the Nine Box report based on selected chapters.
 * Uses NEW database structure (wp_omn_*)
 * @param chapters - Array of chapter numbers to include in the report
 * @returns SQL query string
 */
export function generateNineBoxQuery(chapters: number[]): string {
  // Validate chapters first
  validateChapters(chapters);
  const chapterData = getChapterData(chapters);
  const { allForms, allQuestion3Fields, allQuestion4Fields, weekColumns } = chapterData;

  // Calculate 70% minimum response thresholds
  const minResponsesQ3 = Math.ceil(allQuestion3Fields.length * 0.7);
  const minResponsesQ4 = Math.ceil(allQuestion4Fields.length * 0.7);

  // Generate week column selections
  const weekSelections = weekColumns
    .map(
      (col) =>
        `        ${col.q3Select} AS "${col.week} Question 3 Response",\n        ${col.q4Select} AS "${col.week} Question 4 Response"`,
    )
    .join(",\n");

  // Generate form and field lists for conditions
  const formIdList = allForms.join(", ");
  const q3FieldList = allQuestion3Fields.join(", ");
  const q4FieldList = allQuestion4Fields.join(", ");

  return `
  SELECT 
      u.ID AS "User ID",
      u.user_login AS "Name",
      u.user_email AS "Email", 
  
      -- Week responses for selected chapters
  ${weekSelections},
      
      -- Total counts for Question 3 responses across ALL SELECTED CHAPTERS (DYNAMIC)
      SUM(CASE 
              WHEN s.form_id IN (${formIdList}) 
                   AND a.field_id IN (${q3FieldList}) 
                   AND LEFT(a.value, 1) = 'a' 
              THEN 1 
              ELSE 0 
          END) AS "Q3_Count_a",
      SUM(CASE 
              WHEN s.form_id IN (${formIdList}) 
                   AND a.field_id IN (${q3FieldList}) 
                   AND LEFT(a.value, 1) = 'b' 
              THEN 1 
              ELSE 0 
          END) AS "Q3_Count_b",
      SUM(CASE 
              WHEN s.form_id IN (${formIdList}) 
                   AND a.field_id IN (${q3FieldList}) 
                   AND LEFT(a.value, 1) = 'c' 
              THEN 1 
              ELSE 0 
          END) AS "Q3_Count_c",
      SUM(CASE 
              WHEN s.form_id IN (${formIdList}) 
                   AND a.field_id IN (${q3FieldList}) 
                   AND LEFT(a.value, 1) = 'd' 
              THEN 1 
              ELSE 0 
          END) AS "Q3_Count_d",
      SUM(CASE 
              WHEN s.form_id IN (${formIdList}) 
                   AND a.field_id IN (${q3FieldList}) 
                   AND LEFT(a.value, 1) = 'e' 
              THEN 1 
              ELSE 0 
          END) AS "Q3_Count_e",
  
      -- Total counts for Question 4 responses across ALL SELECTED CHAPTERS (DYNAMIC)
      SUM(CASE 
              WHEN s.form_id IN (${formIdList}) 
                   AND a.field_id IN (${q4FieldList}) 
                   AND LEFT(a.value, 1) = 'a' 
              THEN 1 
              ELSE 0 
          END) AS "Q4_Count_a",
      SUM(CASE 
              WHEN s.form_id IN (${formIdList}) 
                   AND a.field_id IN (${q4FieldList}) 
                   AND LEFT(a.value, 1) = 'b' 
              THEN 1 
              ELSE 0 
          END) AS "Q4_Count_b",
      SUM(CASE 
              WHEN s.form_id IN (${formIdList}) 
                   AND a.field_id IN (${q4FieldList}) 
                   AND LEFT(a.value, 1) = 'c' 
              THEN 1 
              ELSE 0 
          END) AS "Q4_Count_c",
      SUM(CASE 
              WHEN s.form_id IN (${formIdList}) 
                   AND a.field_id IN (${q4FieldList}) 
                   AND LEFT(a.value, 1) = 'd' 
              THEN 1 
              ELSE 0 
          END) AS "Q4_Count_d",
      SUM(CASE 
              WHEN s.form_id IN (${formIdList}) 
                   AND a.field_id IN (${q4FieldList}) 
                   AND LEFT(a.value, 1) = 'e' 
              THEN 1 
              ELSE 0 
          END) AS "Q4_Count_e",
  
      -- School Engagement logic across ALL SELECTED CHAPTERS (DYNAMIC)
      CASE 
          -- Check if user has at least 70% of required Q3 responses
          WHEN SUM(CASE 
                      WHEN s.form_id IN (${formIdList}) 
                           AND a.field_id IN (${q3FieldList}) 
                           AND a.value IS NOT NULL
                           AND LEFT(a.value, 1) IN ('a', 'b', 'c', 'd', 'e')
                      THEN 1 
                      ELSE 0 
                  END) < ${minResponsesQ3}
          THEN NULL
          WHEN SUM(CASE 
                      WHEN s.form_id IN (${formIdList}) 
                           AND a.field_id IN (${q3FieldList}) 
                           AND LEFT(a.value, 1) = 'e' 
                      THEN 1 
                      ELSE 0 
                  END) > 
               GREATEST(
                   SUM(CASE 
                           WHEN s.form_id IN (${formIdList}) 
                                AND a.field_id IN (${q3FieldList}) 
                                AND LEFT(a.value, 1) IN ('c', 'd') 
                           THEN 1 
                           ELSE 0 
                       END),
                   SUM(CASE 
                           WHEN s.form_id IN (${formIdList}) 
                                AND a.field_id IN (${q3FieldList}) 
                                AND LEFT(a.value, 1) IN ('a', 'b') 
                           THEN 1 
                           ELSE 0 
                       END)
               ) 
          THEN 'A'
          WHEN SUM(CASE 
                      WHEN s.form_id IN (${formIdList}) 
                           AND a.field_id IN (${q3FieldList}) 
                           AND LEFT(a.value, 1) IN ('c', 'd') 
                      THEN 1 
                      ELSE 0 
                  END) >= 
               SUM(CASE 
                      WHEN s.form_id IN (${formIdList}) 
                           AND a.field_id IN (${q3FieldList}) 
                           AND LEFT(a.value, 1) IN ('a', 'b') 
                      THEN 1 
                      ELSE 0 
                  END) 
          THEN 'B'
          ELSE 'C'
      END AS "School Engagement",
  
      -- Social-Emotional Learning logic across ALL SELECTED CHAPTERS (DYNAMIC)
      CASE 
          -- Check if user has at least 70% of required Q4 responses
          WHEN SUM(CASE 
                      WHEN s.form_id IN (${formIdList}) 
                           AND a.field_id IN (${q4FieldList}) 
                           AND a.value IS NOT NULL
                           AND LEFT(a.value, 1) IN ('a', 'b', 'c', 'd', 'e')
                      THEN 1 
                      ELSE 0 
                  END) < ${minResponsesQ4}
          THEN NULL
          WHEN SUM(CASE 
                      WHEN s.form_id IN (${formIdList}) 
                           AND a.field_id IN (${q4FieldList}) 
                           AND LEFT(a.value, 1) = 'e' 
                      THEN 1 
                      ELSE 0 
                  END) > 
               GREATEST(
                   SUM(CASE 
                           WHEN s.form_id IN (${formIdList}) 
                                AND a.field_id IN (${q4FieldList}) 
                                AND LEFT(a.value, 1) IN ('c', 'd') 
                           THEN 1 
                           ELSE 0 
                       END),
                   SUM(CASE 
                           WHEN s.form_id IN (${formIdList}) 
                                AND a.field_id IN (${q4FieldList}) 
                                AND LEFT(a.value, 1) IN ('a', 'b') 
                           THEN 1 
                           ELSE 0 
                       END)
               ) 
          THEN 2
          WHEN SUM(CASE 
                      WHEN s.form_id IN (${formIdList}) 
                           AND a.field_id IN (${q4FieldList}) 
                           AND LEFT(a.value, 1) IN ('c', 'd') 
                      THEN 1 
                      ELSE 0 
                  END) >= 
               SUM(CASE 
                      WHEN s.form_id IN (${formIdList}) 
                           AND a.field_id IN (${q4FieldList}) 
                           AND LEFT(a.value, 1) IN ('a', 'b') 
                      THEN 1 
                      ELSE 0 
                  END) 
          THEN 1
          ELSE 0
      END AS "Social-Emotional Learning",
  
      -- Coordinates column (DYNAMIC - uses the same logic as above)
      CASE
          -- Check if user has at least 70% of required responses for both Q3 and Q4
          WHEN SUM(CASE 
                      WHEN s.form_id IN (${formIdList}) 
                           AND a.field_id IN (${q3FieldList}) 
                           AND a.value IS NOT NULL
                           AND LEFT(a.value, 1) IN ('a', 'b', 'c', 'd', 'e')
                      THEN 1 
                      ELSE 0 
                  END) < ${minResponsesQ3}
               OR SUM(CASE 
                      WHEN s.form_id IN (${formIdList}) 
                           AND a.field_id IN (${q4FieldList}) 
                           AND a.value IS NOT NULL
                           AND LEFT(a.value, 1) IN ('a', 'b', 'c', 'd', 'e')
                      THEN 1 
                      ELSE 0 
                  END) < ${minResponsesQ4}
          THEN NULL
          ELSE CONCAT(
              CASE 
                  WHEN SUM(CASE 
                          WHEN s.form_id IN (${formIdList}) 
                               AND a.field_id IN (${q3FieldList}) 
                               AND LEFT(a.value, 1) = 'e' 
                          THEN 1 
                          ELSE 0 
                      END) > 
                   GREATEST(
                       SUM(CASE 
                               WHEN s.form_id IN (${formIdList}) 
                                    AND a.field_id IN (${q3FieldList}) 
                                    AND LEFT(a.value, 1) IN ('c', 'd') 
                               THEN 1 
                               ELSE 0 
                           END),
                       SUM(CASE 
                               WHEN s.form_id IN (${formIdList}) 
                                    AND a.field_id IN (${q3FieldList}) 
                                    AND LEFT(a.value, 1) IN ('a', 'b') 
                               THEN 1 
                               ELSE 0 
                           END)
                   ) 
              THEN 'A'
              WHEN SUM(CASE 
                          WHEN s.form_id IN (${formIdList}) 
                               AND a.field_id IN (${q3FieldList}) 
                               AND LEFT(a.value, 1) IN ('c', 'd') 
                          THEN 1 
                          ELSE 0 
                      END) >= 
                   SUM(CASE 
                          WHEN s.form_id IN (${formIdList}) 
                               AND a.field_id IN (${q3FieldList}) 
                               AND LEFT(a.value, 1) IN ('a', 'b') 
                          THEN 1 
                          ELSE 0 
                      END) 
              THEN 'B'
              ELSE 'C'
          END,
          CASE 
              WHEN SUM(CASE 
                          WHEN s.form_id IN (${formIdList}) 
                               AND a.field_id IN (${q4FieldList}) 
                               AND LEFT(a.value, 1) = 'e' 
                          THEN 1 
                          ELSE 0 
                      END) > 
                   GREATEST(
                       SUM(CASE 
                               WHEN s.form_id IN (${formIdList}) 
                                    AND a.field_id IN (${q4FieldList}) 
                                    AND LEFT(a.value, 1) IN ('c', 'd') 
                               THEN 1 
                               ELSE 0 
                           END),
                       SUM(CASE 
                               WHEN s.form_id IN (${formIdList}) 
                                    AND a.field_id IN (${q4FieldList}) 
                                    AND LEFT(a.value, 1) IN ('a', 'b') 
                               THEN 1 
                               ELSE 0 
                           END)
                   ) 
              THEN '2'
              WHEN SUM(CASE 
                          WHEN s.form_id IN (${formIdList}) 
                               AND a.field_id IN (${q4FieldList}) 
                               AND LEFT(a.value, 1) IN ('c', 'd') 
                          THEN 1 
                          ELSE 0 
                      END) >= 
                   SUM(CASE 
                          WHEN s.form_id IN (${formIdList}) 
                               AND a.field_id IN (${q4FieldList}) 
                               AND LEFT(a.value, 1) IN ('a', 'b') 
                          THEN 1 
                          ELSE 0 
                      END) 
              THEN '1'
              ELSE '0'
          END
          )
      END AS "Coordinates",
  
      -- Additional metadata
      '${chapters.join(",")}' AS "Selected Chapters"
  FROM 
      ${nineBoxConfig.tables.users} u
  LEFT JOIN 
      ${nineBoxConfig.tables.submissions} s ON u.ID = s.submitted_by AND s.form_id IN (${formIdList})
  LEFT JOIN 
      ${nineBoxConfig.tables.answers} a ON s.id = a.submission_id
  
  -- Getting first record per user for school, grade, and section (if multiple exist, we take the one with the lowest ID)
  LEFT JOIN (
      SELECT user_id, school_id
      FROM ${nineBoxConfig.tables.userSchools}
      WHERE (user_id, id) IN (
          SELECT user_id, MIN(id)
          FROM ${nineBoxConfig.tables.userSchools}
          GROUP BY user_id
      )
  ) us ON u.ID = us.user_id

  LEFT JOIN (
      SELECT user_id, grade_id
      FROM ${nineBoxConfig.tables.userGrades}
      WHERE (user_id, id) IN (
          SELECT user_id, MIN(id)
          FROM ${nineBoxConfig.tables.userGrades}
          GROUP BY user_id
      )
  ) ug ON u.ID = ug.user_id

  LEFT JOIN (
      SELECT user_id, section_id
      FROM ${nineBoxConfig.tables.userSections}
      WHERE (user_id, id) IN (
          SELECT user_id, MIN(id)
          FROM ${nineBoxConfig.tables.userSections}
          GROUP BY user_id
      )
  ) usec ON u.ID = usec.user_id
  
  WHERE 
      us.school_id = ?
      AND ug.grade_id = ${nineBoxConfig.meta.gradeId}
      AND (? IS NULL OR usec.section_id = ?)
  GROUP BY 
      u.ID, u.user_login, u.user_email
  ORDER BY 
      u.ID;
  `;
}
