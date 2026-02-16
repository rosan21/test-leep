const week2Config = {
  tables: {
    submissions: "wp_omn_form_submissions",
    users: "wp_users",
    answers: "wp_omn_form_submission_answers",
    userMeta: "wp_usermeta",
    schools: "wp_omn_schools",
    grades: "wp_omn_grade",
    sections: "wp_omn_sections",
  },
  formId: 2,
  fieldIds: {
    question1: 10,
    question2: 12,
    question3: 14,
    question4: 16,
    question5: 18,
    question6: 20,
    question7: 22,
  },
  metaKeys: {
    arguments: "arguments",
  },
  gradeId: 4,
};

export const week2 = `
SELECT 
        s.submitted_by as "User ID",
        u.user_login as "Name",
        u.user_email as "Email",
        COALESCE(g.grade_name, 'N/A') as "Survey Grade",
        COALESCE(sch.sch_name, 'N/A') as "School Name",
        MAX(CASE WHEN a.field_id = ${week2Config.fieldIds.question1} THEN a.value END) as "Question 1 Response",
        MAX(CASE WHEN a.field_id = ${week2Config.fieldIds.question2} THEN a.value END) as "Question 2 Response",
        MAX(CASE WHEN a.field_id = ${week2Config.fieldIds.question3} THEN a.value END) as "Question 3 Response",
        MAX(CASE WHEN a.field_id = ${week2Config.fieldIds.question4} THEN a.value END) as "Question 4 Response",
        MAX(CASE WHEN a.field_id = ${week2Config.fieldIds.question5} THEN a.value END) as "Question 5 Response",
        MAX(CASE WHEN a.field_id = ${week2Config.fieldIds.question6} THEN a.value END) as "Question 6 Response",
        MAX(CASE WHEN a.field_id = ${week2Config.fieldIds.question7} THEN a.value END) as "Question 7 Response"
    FROM ${week2Config.tables.submissions} s
    LEFT JOIN ${week2Config.tables.users} u ON s.submitted_by = u.ID
    LEFT JOIN ${week2Config.tables.answers} a ON s.id = a.submission_id

    -- Subquery to safely extract JSON values
    LEFT JOIN (
        SELECT 
            user_id,
            CASE 
                WHEN JSON_VALID(meta_value) = 1 
                THEN CAST(JSON_UNQUOTE(JSON_EXTRACT(meta_value, '$.school_id')) AS UNSIGNED)
                ELSE NULL 
            END as school_id,
            CASE 
                WHEN JSON_VALID(meta_value) = 1 
                THEN CAST(JSON_UNQUOTE(JSON_EXTRACT(meta_value, '$.class[0].grade_id')) AS UNSIGNED)
                ELSE NULL 
            END as grade_id,
            CASE 
                WHEN JSON_VALID(meta_value) = 1 
                THEN CAST(JSON_UNQUOTE(JSON_EXTRACT(meta_value, '$.class[0].section[0]')) AS UNSIGNED)
                ELSE NULL 
            END as section_id
        FROM ${week2Config.tables.userMeta}
        WHERE meta_key = '${week2Config.metaKeys.arguments}'
    ) um ON u.ID = um.user_id

    -- Join with lookup tables
    LEFT JOIN ${week2Config.tables.schools} sch ON sch.id = um.school_id
    LEFT JOIN ${week2Config.tables.grades} g ON g.id = um.grade_id
    LEFT JOIN ${week2Config.tables.sections} sec ON sec.id = um.section_id

    WHERE s.form_id = ${week2Config.formId}
        AND a.field_id IN (${week2Config.fieldIds.question1},${week2Config.fieldIds.question2},${week2Config.fieldIds.question3},${week2Config.fieldIds.question4},${week2Config.fieldIds.question5},${week2Config.fieldIds.question6},${week2Config.fieldIds.question7})
        
        -- School filter 
        AND um.school_id = ?
        
        -- Grade filter 
        AND um.grade_id = ${week2Config.gradeId}
        
        -- Section filter (optional)
        AND (? IS NULL OR um.section_id = ?)
        
    GROUP BY s.id, s.submitted_by, u.user_login, u.user_email, 
            sch.sch_name, g.grade_name
    ORDER BY s.submitted_at DESC;

`;
