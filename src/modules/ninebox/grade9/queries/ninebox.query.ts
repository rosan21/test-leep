import { nineBoxConfig } from "../../utils/constants";
import { getChapterData, validateChapters } from "../../utils/helpers";

/**
 * Generates a dynamic SQL query for the Nine Box report based on selected chapters.
 * @param chapters - Array of chapter numbers to include in the report
 * @returns SQL query string
 */
export function generateNineBoxQuery(chapters: number[]) {
  // Validate chapters first
  validateChapters(chapters);
  const chapterData = getChapterData(chapters);
  const { allForms, allQuestion3Fields, allQuestion4Fields, weekColumns } = chapterData;

  // Generate week column selections
  const weekSelections = weekColumns
    .map(
      (col) =>
        `${col.q3Select} AS "${col.week} Question 3 Response",\n${col.q4Select} AS "${col.week} Question 4 Response"`,
    )
    .join(",\n        ");

  // Generate form and field lists for conditions
  const formIdList = allForms.join(", ");
  const q3FieldList = allQuestion3Fields.join(", ");
  const q4FieldList = allQuestion4Fields.join(", ");

  return `
    SELECT 
        i.user_id AS "User ID",
        i.name AS "Name",
        u.user_email AS "Email", 

        -- Week responses for selected chapters
        ${weekSelections},
        
        -- Total counts for Question 3 responses across all selected chapters
        SUM(CASE 
                WHEN i.form_id IN (${formIdList}) 
                     AND fm.field_id IN (${q3FieldList}) 
                     AND LEFT(fm.meta_value, 1) = 'a' 
                THEN 1 
                ELSE 0 
            END) AS "Q3_Count_a",
        SUM(CASE 
                WHEN i.form_id IN (${formIdList}) 
                     AND fm.field_id IN (${q3FieldList}) 
                     AND LEFT(fm.meta_value, 1) = 'b' 
                THEN 1 
                ELSE 0 
            END) AS "Q3_Count_b",
        SUM(CASE 
                WHEN i.form_id IN (${formIdList}) 
                     AND fm.field_id IN (${q3FieldList}) 
                     AND LEFT(fm.meta_value, 1) = 'c' 
                THEN 1 
                ELSE 0 
            END) AS "Q3_Count_c",
        SUM(CASE 
                WHEN i.form_id IN (${formIdList}) 
                     AND fm.field_id IN (${q3FieldList}) 
                     AND LEFT(fm.meta_value, 1) = 'd' 
                THEN 1 
                ELSE 0 
            END) AS "Q3_Count_d",
        SUM(CASE 
                WHEN i.form_id IN (${formIdList}) 
                     AND fm.field_id IN (${q3FieldList}) 
                     AND LEFT(fm.meta_value, 1) = 'e' 
                THEN 1 
                ELSE 0 
            END) AS "Q3_Count_e",
    
        -- Total counts for Question 4 responses across all selected chapters
        SUM(CASE 
                WHEN i.form_id IN (${formIdList}) 
                     AND fm.field_id IN (${q4FieldList}) 
                     AND LEFT(fm.meta_value, 1) = 'a' 
                THEN 1 
                ELSE 0 
            END) AS "Q4_Count_a",
        SUM(CASE 
                WHEN i.form_id IN (${formIdList}) 
                     AND fm.field_id IN (${q4FieldList}) 
                     AND LEFT(fm.meta_value, 1) = 'b' 
                THEN 1 
                ELSE 0 
            END) AS "Q4_Count_b",
        SUM(CASE 
                WHEN i.form_id IN (${formIdList}) 
                     AND fm.field_id IN (${q4FieldList}) 
                     AND LEFT(fm.meta_value, 1) = 'c' 
                THEN 1 
                ELSE 0 
            END) AS "Q4_Count_c",
        SUM(CASE 
                WHEN i.form_id IN (${formIdList}) 
                     AND fm.field_id IN (${q4FieldList}) 
                     AND LEFT(fm.meta_value, 1) = 'd' 
                THEN 1 
                ELSE 0 
            END) AS "Q4_Count_d",
        SUM(CASE 
                WHEN i.form_id IN (${formIdList}) 
                     AND fm.field_id IN (${q4FieldList}) 
                     AND LEFT(fm.meta_value, 1) = 'e' 
                THEN 1 
                ELSE 0 
            END) AS "Q4_Count_e",
    
        -- School Engagement logic (same logic, but across all selected chapters)
        CASE 
            WHEN SUM(CASE 
                        WHEN i.form_id IN (${formIdList}) 
                             AND fm.field_id IN (${q3FieldList}) 
                             AND LEFT(fm.meta_value, 1) = 'e' 
                        THEN 1 
                        ELSE 0 
                    END) > 
                 GREATEST(
                     SUM(CASE 
                             WHEN i.form_id IN (${formIdList}) 
                                  AND fm.field_id IN (${q3FieldList}) 
                                  AND LEFT(fm.meta_value, 1) IN ('c', 'd') 
                             THEN 1 
                             ELSE 0 
                         END),
                     SUM(CASE 
                             WHEN i.form_id IN (${formIdList}) 
                                  AND fm.field_id IN (${q3FieldList}) 
                                  AND LEFT(fm.meta_value, 1) IN ('a', 'b') 
                             THEN 1 
                             ELSE 0 
                         END)
                 ) 
            THEN 'A'
            WHEN SUM(CASE 
                        WHEN i.form_id IN (${formIdList}) 
                             AND fm.field_id IN (${q3FieldList}) 
                             AND LEFT(fm.meta_value, 1) IN ('c', 'd') 
                        THEN 1 
                        ELSE 0 
                    END) >= 
                 SUM(CASE 
                        WHEN i.form_id IN (${formIdList}) 
                             AND fm.field_id IN (${q3FieldList}) 
                             AND LEFT(fm.meta_value, 1) IN ('a', 'b') 
                        THEN 1 
                        ELSE 0 
                    END) 
            THEN 'B'
            ELSE 'C'
        END AS "School Engagement",
    
        -- Social-Emotional Learning logic (same logic, but across all selected chapters)
        CASE 
            WHEN SUM(CASE 
                        WHEN i.form_id IN (${formIdList}) 
                             AND fm.field_id IN (${q4FieldList}) 
                             AND LEFT(fm.meta_value, 1) = 'e' 
                        THEN 1 
                        ELSE 0 
                    END) > 
                 GREATEST(
                     SUM(CASE 
                             WHEN i.form_id IN (${formIdList}) 
                                  AND fm.field_id IN (${q4FieldList}) 
                                  AND LEFT(fm.meta_value, 1) IN ('c', 'd') 
                             THEN 1 
                             ELSE 0 
                         END),
                     SUM(CASE 
                             WHEN i.form_id IN (${formIdList}) 
                                  AND fm.field_id IN (${q4FieldList}) 
                                  AND LEFT(fm.meta_value, 1) IN ('a', 'b') 
                             THEN 1 
                             ELSE 0 
                         END)
                 ) 
            THEN 2
            WHEN SUM(CASE 
                        WHEN i.form_id IN (${formIdList}) 
                             AND fm.field_id IN (${q4FieldList}) 
                             AND LEFT(fm.meta_value, 1) IN ('c', 'd') 
                        THEN 1 
                        ELSE 0 
                    END) >= 
                 SUM(CASE 
                        WHEN i.form_id IN (${formIdList}) 
                             AND fm.field_id IN (${q4FieldList}) 
                             AND LEFT(fm.meta_value, 1) IN ('a', 'b') 
                        THEN 1 
                        ELSE 0 
                    END) 
            THEN 1
            ELSE 0
        END AS "Social-Emotional Learning",
    
        -- Coordinates column (concatenation of School Engagement and Social-Emotional Learning)
        CONCAT(
            CASE 
                WHEN SUM(CASE 
                            WHEN i.form_id IN (${formIdList}) 
                                 AND fm.field_id IN (${q3FieldList}) 
                                 AND LEFT(fm.meta_value, 1) = 'e' 
                            THEN 1 
                            ELSE 0 
                        END) > 
                     GREATEST(
                         SUM(CASE 
                                 WHEN i.form_id IN (${formIdList}) 
                                      AND fm.field_id IN (${q3FieldList}) 
                                      AND LEFT(fm.meta_value, 1) IN ('c', 'd') 
                                 THEN 1 
                                 ELSE 0 
                             END),
                         SUM(CASE 
                                 WHEN i.form_id IN (${formIdList}) 
                                      AND fm.field_id IN (${q3FieldList}) 
                                      AND LEFT(fm.meta_value, 1) IN ('a', 'b') 
                                 THEN 1 
                                 ELSE 0 
                             END)
                     ) 
                THEN 'A'
                WHEN SUM(CASE 
                            WHEN i.form_id IN (${formIdList}) 
                                 AND fm.field_id IN (${q3FieldList}) 
                                 AND LEFT(fm.meta_value, 1) IN ('c', 'd') 
                            THEN 1 
                            ELSE 0 
                        END) >= 
                     SUM(CASE 
                            WHEN i.form_id IN (${formIdList}) 
                                 AND fm.field_id IN (${q3FieldList}) 
                                 AND LEFT(fm.meta_value, 1) IN ('a', 'b') 
                            THEN 1 
                            ELSE 0 
                        END) 
                THEN 'B'
                ELSE 'C'
            END,
            CASE 
                WHEN SUM(CASE 
                            WHEN i.form_id IN (${formIdList}) 
                                 AND fm.field_id IN (${q4FieldList}) 
                                 AND LEFT(fm.meta_value, 1) = 'e' 
                            THEN 1 
                            ELSE 0 
                        END) > 
                     GREATEST(
                         SUM(CASE 
                                 WHEN i.form_id IN (${formIdList}) 
                                      AND fm.field_id IN (${q4FieldList}) 
                                      AND LEFT(fm.meta_value, 1) IN ('c', 'd') 
                                 THEN 1 
                                 ELSE 0 
                             END),
                         SUM(CASE 
                                 WHEN i.form_id IN (${formIdList}) 
                                      AND fm.field_id IN (${q4FieldList}) 
                                      AND LEFT(fm.meta_value, 1) IN ('a', 'b') 
                                 THEN 1 
                                 ELSE 0 
                             END)
                     ) 
                THEN '2'
                WHEN SUM(CASE 
                            WHEN i.form_id IN (${formIdList}) 
                                 AND fm.field_id IN (${q4FieldList}) 
                                 AND LEFT(fm.meta_value, 1) IN ('c', 'd') 
                            THEN 1 
                            ELSE 0 
                        END) >= 
                     SUM(CASE 
                            WHEN i.form_id IN (${formIdList}) 
                                 AND fm.field_id IN (${q4FieldList}) 
                                 AND LEFT(fm.meta_value, 1) IN ('a', 'b') 
                            THEN 1 
                            ELSE 0 
                        END) 
                THEN '1'
                ELSE '0'
            END
        ) AS "Coordinates",

        -- Additional metadata
        '${chapters.join(",")}' AS "Selected Chapters"
    FROM 
        ${nineBoxConfig.tables.items} i
    JOIN 
        ${nineBoxConfig.tables.itemMetas} fm ON i.id = fm.item_id
    JOIN 
        ${nineBoxConfig.tables.users} u ON i.user_id = u.ID 
    WHERE 
        i.form_id IN (${formIdList})
        AND EXISTS (
            SELECT 1 
            FROM ${nineBoxConfig.tables.userMeta} um 
            WHERE um.user_id = i.user_id 
              AND um.meta_key = "${nineBoxConfig.metaKeys.schoolName}" 
              AND um.meta_value = ?
        )
        AND EXISTS (
            SELECT 1 
            FROM ${nineBoxConfig.tables.userMeta} um 
            WHERE um.user_id = i.user_id 
              AND um.meta_key = "${nineBoxConfig.metaKeys.grades}" 
              AND um.meta_value LIKE CONCAT("%", '${nineBoxConfig.gradeValue}', "%")
        )
    GROUP BY 
        i.user_id, i.name, u.user_email
    ORDER BY 
        i.user_id;
`;
}
