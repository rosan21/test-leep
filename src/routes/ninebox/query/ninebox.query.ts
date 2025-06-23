const nineBoxConfig = {
    tables: {
        items: 'wp_frm_items',
        itemMetas: 'wp_frm_item_metas',
        userMeta: 'wp_usermeta',
        users: 'wp_users'
    },
    forms: {
        week1: { formId: 4, fields: { question3: 25, question4: 28 } },
        week2: { formId: 5, fields: { question3: 51, question4: 54 } },
        week3: { formId: 6, fields: { question3: 80, question4: 83 } },
        week4: { formId: 7, fields: { question3: 103, question4: 106 } }
    },
    metaKeys: {
        grades: 'grades',
        schoolName: 'school_name'
    },
    gradeValue: 'grade-9'
};


export const nineBox = `
    SELECT 
        i.user_id AS "User ID",
        i.name AS "Name",
        u.user_email AS "Email", 

        -- Week 1
        MAX(CASE WHEN i.form_id = ${nineBoxConfig.forms.week1.formId} AND fm.field_id = ${nineBoxConfig.forms.week1.fields.question3} THEN LEFT(fm.meta_value, 1) END) AS "Week1 Question 3 Response",
        MAX(CASE WHEN i.form_id = ${nineBoxConfig.forms.week1.formId} AND fm.field_id = ${nineBoxConfig.forms.week1.fields.question4} THEN LEFT(fm.meta_value, 1) END) AS "Week1 Question 4 Response",
        
        -- Week 2
        MAX(CASE WHEN i.form_id = ${nineBoxConfig.forms.week2.formId} AND fm.field_id = ${nineBoxConfig.forms.week2.fields.question3} THEN LEFT(fm.meta_value, 1) END) AS "Week2 Question 3 Response",
        MAX(CASE WHEN i.form_id = ${nineBoxConfig.forms.week2.formId} AND fm.field_id = ${nineBoxConfig.forms.week2.fields.question4} THEN LEFT(fm.meta_value, 1) END) AS "Week2 Question 4 Response",
        
        -- Week 3
        MAX(CASE WHEN i.form_id = ${nineBoxConfig.forms.week3.formId} AND fm.field_id = ${nineBoxConfig.forms.week3.fields.question3} THEN LEFT(fm.meta_value, 1) END) AS "Week3 Question 3 Response",
        MAX(CASE WHEN i.form_id = ${nineBoxConfig.forms.week3.formId} AND fm.field_id = ${nineBoxConfig.forms.week3.fields.question4} THEN LEFT(fm.meta_value, 1) END) AS "Week3 Question 4 Response",
        
        -- Week 4
        MAX(CASE WHEN i.form_id = ${nineBoxConfig.forms.week4.formId} AND fm.field_id = ${nineBoxConfig.forms.week4.fields.question3} THEN LEFT(fm.meta_value, 1) END) AS "Week4 Question 3 Response",
        MAX(CASE WHEN i.form_id = ${nineBoxConfig.forms.week4.formId} AND fm.field_id = ${nineBoxConfig.forms.week4.fields.question4} THEN LEFT(fm.meta_value, 1) END) AS "Week4 Question 4 Response",
    
        -- Total counts for Question 3 responses
        SUM(CASE 
                WHEN i.form_id IN (${nineBoxConfig.forms.week1.formId}, ${nineBoxConfig.forms.week2.formId}, ${nineBoxConfig.forms.week3.formId}, ${nineBoxConfig.forms.week4.formId}) 
                     AND fm.field_id IN (${nineBoxConfig.forms.week1.fields.question3}, ${nineBoxConfig.forms.week2.fields.question3}, ${nineBoxConfig.forms.week3.fields.question3}, ${nineBoxConfig.forms.week4.fields.question3}) 
                     AND LEFT(fm.meta_value, 1) = 'a' 
                THEN 1 
                ELSE 0 
            END) AS "Q3_Count_a",
        SUM(CASE 
                WHEN i.form_id IN (${nineBoxConfig.forms.week1.formId}, ${nineBoxConfig.forms.week2.formId}, ${nineBoxConfig.forms.week3.formId}, ${nineBoxConfig.forms.week4.formId}) 
                     AND fm.field_id IN (${nineBoxConfig.forms.week1.fields.question3}, ${nineBoxConfig.forms.week2.fields.question3}, ${nineBoxConfig.forms.week3.fields.question3}, ${nineBoxConfig.forms.week4.fields.question3}) 
                     AND LEFT(fm.meta_value, 1) = 'b' 
                THEN 1 
                ELSE 0 
            END) AS "Q3_Count_b",
        SUM(CASE 
                WHEN i.form_id IN (${nineBoxConfig.forms.week1.formId}, ${nineBoxConfig.forms.week2.formId}, ${nineBoxConfig.forms.week3.formId}, ${nineBoxConfig.forms.week4.formId}) 
                     AND fm.field_id IN (${nineBoxConfig.forms.week1.fields.question3}, ${nineBoxConfig.forms.week2.fields.question3}, ${nineBoxConfig.forms.week3.fields.question3}, ${nineBoxConfig.forms.week4.fields.question3}) 
                     AND LEFT(fm.meta_value, 1) = 'c' 
                THEN 1 
                ELSE 0 
            END) AS "Q3_Count_c",
        SUM(CASE 
                WHEN i.form_id IN (${nineBoxConfig.forms.week1.formId}, ${nineBoxConfig.forms.week2.formId}, ${nineBoxConfig.forms.week3.formId}, ${nineBoxConfig.forms.week4.formId}) 
                     AND fm.field_id IN (${nineBoxConfig.forms.week1.fields.question3}, ${nineBoxConfig.forms.week2.fields.question3}, ${nineBoxConfig.forms.week3.fields.question3}, ${nineBoxConfig.forms.week4.fields.question3}) 
                     AND LEFT(fm.meta_value, 1) = 'd' 
                THEN 1 
                ELSE 0 
            END) AS "Q3_Count_d",
        SUM(CASE 
                WHEN i.form_id IN (${nineBoxConfig.forms.week1.formId}, ${nineBoxConfig.forms.week2.formId}, ${nineBoxConfig.forms.week3.formId}, ${nineBoxConfig.forms.week4.formId}) 
                     AND fm.field_id IN (${nineBoxConfig.forms.week1.fields.question3}, ${nineBoxConfig.forms.week2.fields.question3}, ${nineBoxConfig.forms.week3.fields.question3}, ${nineBoxConfig.forms.week4.fields.question3}) 
                     AND LEFT(fm.meta_value, 1) = 'e' 
                THEN 1 
                ELSE 0 
            END) AS "Q3_Count_e",
    
        -- Total counts for Question 4 responses
        SUM(CASE 
                WHEN i.form_id IN (${nineBoxConfig.forms.week1.formId}, ${nineBoxConfig.forms.week2.formId}, ${nineBoxConfig.forms.week3.formId}, ${nineBoxConfig.forms.week4.formId}) 
                     AND fm.field_id IN (${nineBoxConfig.forms.week1.fields.question4}, ${nineBoxConfig.forms.week2.fields.question4}, ${nineBoxConfig.forms.week3.fields.question4}, ${nineBoxConfig.forms.week4.fields.question4}) 
                     AND LEFT(fm.meta_value, 1) = 'a' 
                THEN 1 
                ELSE 0 
            END) AS "Q4_Count_a",
        SUM(CASE 
                WHEN i.form_id IN (${nineBoxConfig.forms.week1.formId}, ${nineBoxConfig.forms.week2.formId}, ${nineBoxConfig.forms.week3.formId}, ${nineBoxConfig.forms.week4.formId}) 
                     AND fm.field_id IN (${nineBoxConfig.forms.week1.fields.question4}, ${nineBoxConfig.forms.week2.fields.question4}, ${nineBoxConfig.forms.week3.fields.question4}, ${nineBoxConfig.forms.week4.fields.question4}) 
                     AND LEFT(fm.meta_value, 1) = 'b' 
                THEN 1 
                ELSE 0 
            END) AS "Q4_Count_b",
        SUM(CASE 
                WHEN i.form_id IN (${nineBoxConfig.forms.week1.formId}, ${nineBoxConfig.forms.week2.formId}, ${nineBoxConfig.forms.week3.formId}, ${nineBoxConfig.forms.week4.formId}) 
                     AND fm.field_id IN (${nineBoxConfig.forms.week1.fields.question4}, ${nineBoxConfig.forms.week2.fields.question4}, ${nineBoxConfig.forms.week3.fields.question4}, ${nineBoxConfig.forms.week4.fields.question4}) 
                     AND LEFT(fm.meta_value, 1) = 'c' 
                THEN 1 
                ELSE 0 
            END) AS "Q4_Count_c",
        SUM(CASE 
                WHEN i.form_id IN (${nineBoxConfig.forms.week1.formId}, ${nineBoxConfig.forms.week2.formId}, ${nineBoxConfig.forms.week3.formId}, ${nineBoxConfig.forms.week4.formId}) 
                     AND fm.field_id IN (${nineBoxConfig.forms.week1.fields.question4}, ${nineBoxConfig.forms.week2.fields.question4}, ${nineBoxConfig.forms.week3.fields.question4}, ${nineBoxConfig.forms.week4.fields.question4}) 
                     AND LEFT(fm.meta_value, 1) = 'd' 
                THEN 1 
                ELSE 0 
            END) AS "Q4_Count_d",
        SUM(CASE 
                WHEN i.form_id IN (${nineBoxConfig.forms.week1.formId}, ${nineBoxConfig.forms.week2.formId}, ${nineBoxConfig.forms.week3.formId}, ${nineBoxConfig.forms.week4.formId}) 
                     AND fm.field_id IN (${nineBoxConfig.forms.week1.fields.question4}, ${nineBoxConfig.forms.week2.fields.question4}, ${nineBoxConfig.forms.week3.fields.question4}, ${nineBoxConfig.forms.week4.fields.question4}) 
                     AND LEFT(fm.meta_value, 1) = 'e' 
                THEN 1 
                ELSE 0 
            END) AS "Q4_Count_e",
    
        -- School Engagement logic
        CASE 
            WHEN SUM(CASE 
                        WHEN i.form_id IN (${nineBoxConfig.forms.week1.formId}, ${nineBoxConfig.forms.week2.formId}, ${nineBoxConfig.forms.week3.formId}, ${nineBoxConfig.forms.week4.formId}) 
                             AND fm.field_id IN (${nineBoxConfig.forms.week1.fields.question3}, ${nineBoxConfig.forms.week2.fields.question3}, ${nineBoxConfig.forms.week3.fields.question3}, ${nineBoxConfig.forms.week4.fields.question3}) 
                             AND LEFT(fm.meta_value, 1) = 'e' 
                        THEN 1 
                        ELSE 0 
                    END) > 
                 GREATEST(
                     SUM(CASE 
                             WHEN i.form_id IN (${nineBoxConfig.forms.week1.formId}, ${nineBoxConfig.forms.week2.formId}, ${nineBoxConfig.forms.week3.formId}, ${nineBoxConfig.forms.week4.formId}) 
                                  AND fm.field_id IN (${nineBoxConfig.forms.week1.fields.question3}, ${nineBoxConfig.forms.week2.fields.question3}, ${nineBoxConfig.forms.week3.fields.question3}, ${nineBoxConfig.forms.week4.fields.question3}) 
                                  AND LEFT(fm.meta_value, 1) IN ('c', 'd') 
                             THEN 1 
                             ELSE 0 
                         END),
                     SUM(CASE 
                             WHEN i.form_id IN (${nineBoxConfig.forms.week1.formId}, ${nineBoxConfig.forms.week2.formId}, ${nineBoxConfig.forms.week3.formId}, ${nineBoxConfig.forms.week4.formId}) 
                                  AND fm.field_id IN (${nineBoxConfig.forms.week1.fields.question3}, ${nineBoxConfig.forms.week2.fields.question3}, ${nineBoxConfig.forms.week3.fields.question3}, ${nineBoxConfig.forms.week4.fields.question3}) 
                                  AND LEFT(fm.meta_value, 1) IN ('a', 'b') 
                             THEN 1 
                             ELSE 0 
                         END)
                 ) 
            THEN 'A'
            WHEN SUM(CASE 
                        WHEN i.form_id IN (${nineBoxConfig.forms.week1.formId}, ${nineBoxConfig.forms.week2.formId}, ${nineBoxConfig.forms.week3.formId}, ${nineBoxConfig.forms.week4.formId}) 
                             AND fm.field_id IN (${nineBoxConfig.forms.week1.fields.question3}, ${nineBoxConfig.forms.week2.fields.question3}, ${nineBoxConfig.forms.week3.fields.question3}, ${nineBoxConfig.forms.week4.fields.question3}) 
                             AND LEFT(fm.meta_value, 1) IN ('c', 'd') 
                        THEN 1 
                        ELSE 0 
                    END) >= 
                 SUM(CASE 
                        WHEN i.form_id IN (${nineBoxConfig.forms.week1.formId}, ${nineBoxConfig.forms.week2.formId}, ${nineBoxConfig.forms.week3.formId}, ${nineBoxConfig.forms.week4.formId}) 
                             AND fm.field_id IN (${nineBoxConfig.forms.week1.fields.question3}, ${nineBoxConfig.forms.week2.fields.question3}, ${nineBoxConfig.forms.week3.fields.question3}, ${nineBoxConfig.forms.week4.fields.question3}) 
                             AND LEFT(fm.meta_value, 1) IN ('a', 'b') 
                        THEN 1 
                        ELSE 0 
                    END) 
            THEN 'B'
            ELSE 'C'
        END AS "School Engagement",
    
        -- Social-Emotional Learning logic
        CASE 
            WHEN SUM(CASE 
                        WHEN i.form_id IN (${nineBoxConfig.forms.week1.formId}, ${nineBoxConfig.forms.week2.formId}, ${nineBoxConfig.forms.week3.formId}, ${nineBoxConfig.forms.week4.formId}) 
                             AND fm.field_id IN (${nineBoxConfig.forms.week1.fields.question4}, ${nineBoxConfig.forms.week2.fields.question4}, ${nineBoxConfig.forms.week3.fields.question4}, ${nineBoxConfig.forms.week4.fields.question4}) 
                             AND LEFT(fm.meta_value, 1) = 'e' 
                        THEN 1 
                        ELSE 0 
                    END) > 
                 GREATEST(
                     SUM(CASE 
                             WHEN i.form_id IN (${nineBoxConfig.forms.week1.formId}, ${nineBoxConfig.forms.week2.formId}, ${nineBoxConfig.forms.week3.formId}, ${nineBoxConfig.forms.week4.formId}) 
                                  AND fm.field_id IN (${nineBoxConfig.forms.week1.fields.question4}, ${nineBoxConfig.forms.week2.fields.question4}, ${nineBoxConfig.forms.week3.fields.question4}, ${nineBoxConfig.forms.week4.fields.question4}) 
                                  AND LEFT(fm.meta_value, 1) IN ('c', 'd') 
                             THEN 1 
                             ELSE 0 
                         END),
                     SUM(CASE 
                             WHEN i.form_id IN (${nineBoxConfig.forms.week1.formId}, ${nineBoxConfig.forms.week2.formId}, ${nineBoxConfig.forms.week3.formId}, ${nineBoxConfig.forms.week4.formId}) 
                                  AND fm.field_id IN (${nineBoxConfig.forms.week1.fields.question4}, ${nineBoxConfig.forms.week2.fields.question4}, ${nineBoxConfig.forms.week3.fields.question4}, ${nineBoxConfig.forms.week4.fields.question4}) 
                                  AND LEFT(fm.meta_value, 1) IN ('a', 'b') 
                             THEN 1 
                             ELSE 0 
                         END)
                 ) 
            THEN 2
            WHEN SUM(CASE 
                        WHEN i.form_id IN (${nineBoxConfig.forms.week1.formId}, ${nineBoxConfig.forms.week2.formId}, ${nineBoxConfig.forms.week3.formId}, ${nineBoxConfig.forms.week4.formId}) 
                             AND fm.field_id IN (${nineBoxConfig.forms.week1.fields.question4}, ${nineBoxConfig.forms.week2.fields.question4}, ${nineBoxConfig.forms.week3.fields.question4}, ${nineBoxConfig.forms.week4.fields.question4}) 
                             AND LEFT(fm.meta_value, 1) IN ('c', 'd') 
                        THEN 1 
                        ELSE 0 
                    END) >= 
                 SUM(CASE 
                        WHEN i.form_id IN (${nineBoxConfig.forms.week1.formId}, ${nineBoxConfig.forms.week2.formId}, ${nineBoxConfig.forms.week3.formId}, ${nineBoxConfig.forms.week4.formId}) 
                             AND fm.field_id IN (${nineBoxConfig.forms.week1.fields.question4}, ${nineBoxConfig.forms.week2.fields.question4}, ${nineBoxConfig.forms.week3.fields.question4}, ${nineBoxConfig.forms.week4.fields.question4}) 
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
                            WHEN i.form_id IN (${nineBoxConfig.forms.week1.formId}, ${nineBoxConfig.forms.week2.formId}, ${nineBoxConfig.forms.week3.formId}, ${nineBoxConfig.forms.week4.formId}) 
                                 AND fm.field_id IN (${nineBoxConfig.forms.week1.fields.question3}, ${nineBoxConfig.forms.week2.fields.question3}, ${nineBoxConfig.forms.week3.fields.question3}, ${nineBoxConfig.forms.week4.fields.question3}) 
                                 AND LEFT(fm.meta_value, 1) = 'e' 
                            THEN 1 
                            ELSE 0 
                        END) > 
                     GREATEST(
                         SUM(CASE 
                                 WHEN i.form_id IN (${nineBoxConfig.forms.week1.formId}, ${nineBoxConfig.forms.week2.formId}, ${nineBoxConfig.forms.week3.formId}, ${nineBoxConfig.forms.week4.formId}) 
                                      AND fm.field_id IN (${nineBoxConfig.forms.week1.fields.question3}, ${nineBoxConfig.forms.week2.fields.question3}, ${nineBoxConfig.forms.week3.fields.question3}, ${nineBoxConfig.forms.week4.fields.question3}) 
                                      AND LEFT(fm.meta_value, 1) IN ('c', 'd') 
                                 THEN 1 
                                 ELSE 0 
                             END),
                         SUM(CASE 
                                 WHEN i.form_id IN (${nineBoxConfig.forms.week1.formId}, ${nineBoxConfig.forms.week2.formId}, ${nineBoxConfig.forms.week3.formId}, ${nineBoxConfig.forms.week4.formId}) 
                                      AND fm.field_id IN (${nineBoxConfig.forms.week1.fields.question3}, ${nineBoxConfig.forms.week2.fields.question3}, ${nineBoxConfig.forms.week3.fields.question3}, ${nineBoxConfig.forms.week4.fields.question3}) 
                                      AND LEFT(fm.meta_value, 1) IN ('a', 'b') 
                                 THEN 1 
                                 ELSE 0 
                             END)
                     ) 
                THEN 'A'
                WHEN SUM(CASE 
                            WHEN i.form_id IN (${nineBoxConfig.forms.week1.formId}, ${nineBoxConfig.forms.week2.formId}, ${nineBoxConfig.forms.week3.formId}, ${nineBoxConfig.forms.week4.formId}) 
                                 AND fm.field_id IN (${nineBoxConfig.forms.week1.fields.question3}, ${nineBoxConfig.forms.week2.fields.question3}, ${nineBoxConfig.forms.week3.fields.question3}, ${nineBoxConfig.forms.week4.fields.question3}) 
                                 AND LEFT(fm.meta_value, 1) IN ('c', 'd') 
                            THEN 1 
                            ELSE 0 
                        END) >= 
                     SUM(CASE 
                            WHEN i.form_id IN (${nineBoxConfig.forms.week1.formId}, ${nineBoxConfig.forms.week2.formId}, ${nineBoxConfig.forms.week3.formId}, ${nineBoxConfig.forms.week4.formId}) 
                                 AND fm.field_id IN (${nineBoxConfig.forms.week1.fields.question3}, ${nineBoxConfig.forms.week2.fields.question3}, ${nineBoxConfig.forms.week3.fields.question3}, ${nineBoxConfig.forms.week4.fields.question3}) 
                                 AND LEFT(fm.meta_value, 1) IN ('a', 'b') 
                            THEN 1 
                            ELSE 0 
                        END) 
                THEN 'B'
                ELSE 'C'
            END,
            CASE 
                WHEN SUM(CASE 
                            WHEN i.form_id IN (${nineBoxConfig.forms.week1.formId}, ${nineBoxConfig.forms.week2.formId}, ${nineBoxConfig.forms.week3.formId}, ${nineBoxConfig.forms.week4.formId}) 
                                 AND fm.field_id IN (${nineBoxConfig.forms.week1.fields.question4}, ${nineBoxConfig.forms.week2.fields.question4}, ${nineBoxConfig.forms.week3.fields.question4}, ${nineBoxConfig.forms.week4.fields.question4}) 
                                 AND LEFT(fm.meta_value, 1) = 'e' 
                            THEN 1 
                            ELSE 0 
                        END) > 
                     GREATEST(
                         SUM(CASE 
                                 WHEN i.form_id IN (${nineBoxConfig.forms.week1.formId}, ${nineBoxConfig.forms.week2.formId}, ${nineBoxConfig.forms.week3.formId}, ${nineBoxConfig.forms.week4.formId}) 
                                      AND fm.field_id IN (${nineBoxConfig.forms.week1.fields.question4}, ${nineBoxConfig.forms.week2.fields.question4}, ${nineBoxConfig.forms.week3.fields.question4}, ${nineBoxConfig.forms.week4.fields.question4}) 
                                      AND LEFT(fm.meta_value, 1) IN ('c', 'd') 
                                 THEN 1 
                                 ELSE 0 
                             END),
                         SUM(CASE 
                                 WHEN i.form_id IN (${nineBoxConfig.forms.week1.formId}, ${nineBoxConfig.forms.week2.formId}, ${nineBoxConfig.forms.week3.formId}, ${nineBoxConfig.forms.week4.formId}) 
                                      AND fm.field_id IN (${nineBoxConfig.forms.week1.fields.question4}, ${nineBoxConfig.forms.week2.fields.question4}, ${nineBoxConfig.forms.week3.fields.question4}, ${nineBoxConfig.forms.week4.fields.question4}) 
                                      AND LEFT(fm.meta_value, 1) IN ('a', 'b') 
                                 THEN 1 
                                 ELSE 0 
                             END)
                     ) 
                THEN '2'
                WHEN SUM(CASE 
                            WHEN i.form_id IN (${nineBoxConfig.forms.week1.formId}, ${nineBoxConfig.forms.week2.formId}, ${nineBoxConfig.forms.week3.formId}, ${nineBoxConfig.forms.week4.formId}) 
                                 AND fm.field_id IN (${nineBoxConfig.forms.week1.fields.question4}, ${nineBoxConfig.forms.week2.fields.question4}, ${nineBoxConfig.forms.week3.fields.question4}, ${nineBoxConfig.forms.week4.fields.question4}) 
                                 AND LEFT(fm.meta_value, 1) IN ('c', 'd') 
                            THEN 1 
                            ELSE 0 
                        END) >= 
                     SUM(CASE 
                            WHEN i.form_id IN (${nineBoxConfig.forms.week1.formId}, ${nineBoxConfig.forms.week2.formId}, ${nineBoxConfig.forms.week3.formId}, ${nineBoxConfig.forms.week4.formId}) 
                                 AND fm.field_id IN (${nineBoxConfig.forms.week1.fields.question4}, ${nineBoxConfig.forms.week2.fields.question4}, ${nineBoxConfig.forms.week3.fields.question4}, ${nineBoxConfig.forms.week4.fields.question4}) 
                                 AND LEFT(fm.meta_value, 1) IN ('a', 'b') 
                            THEN 1 
                            ELSE 0 
                        END) 
                THEN '1'
                ELSE '0'
            END
        ) AS "Coordinates"
    FROM 
        ${nineBoxConfig.tables.items} i
    JOIN 
        ${nineBoxConfig.tables.itemMetas} fm ON i.id = fm.item_id
    JOIN 
        ${nineBoxConfig.tables.users} u ON i.user_id = u.ID 
    WHERE 
        i.form_id IN (${nineBoxConfig.forms.week1.formId}, ${nineBoxConfig.forms.week2.formId}, ${nineBoxConfig.forms.week3.formId}, ${nineBoxConfig.forms.week4.formId})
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
        i.user_id, i.name, u.user_email;
`;

export default nineBox;