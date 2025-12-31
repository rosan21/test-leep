const week9Config = {
  tables: {
    submissions: "wp_omn_form_submissions",
    users: "wp_users",
    answers: "wp_omn_form_submission_answers",
    userMeta: "wp_usermeta",
    schools: "wp_omn_schools",
    grades: "wp_omn_grade",
    sections: "wp_omn_sections",
  },
  formId: 9,
  fieldIds: {
    question1: 108,
    question2: 110,
    question3: 112,
    question4: 114,
    question5: 116,
    question6: 118,
    question7: 120,
  },
  metaKeys: {
    arguments: "arguments",
  },
  gradeId: 6,
};

export const week9 = `
SELECT 
        s.submitted_by as "User ID",
        u.user_login as "Name",
        u.user_email as "Email",
        COALESCE(g.grade_name, 'N/A') as "Survey Grade",
        COALESCE(sch.sch_name, 'N/A') as "School Name",
        MAX(CASE WHEN a.field_id = ${week9Config.fieldIds.question1} THEN a.value END) as "Question 1 Response",
        MAX(CASE WHEN a.field_id = ${week9Config.fieldIds.question2} THEN a.value END) as "Question 2 Response",
        MAX(CASE WHEN a.field_id = ${week9Config.fieldIds.question3} THEN a.value END) as "Question 3 Response",
        MAX(CASE WHEN a.field_id = ${week9Config.fieldIds.question4} THEN a.value END) as "Question 4 Response",
        MAX(CASE WHEN a.field_id = ${week9Config.fieldIds.question5} THEN a.value END) as "Question 5 Response",
        MAX(CASE WHEN a.field_id = ${week9Config.fieldIds.question6} THEN a.value END) as "Question 6 Response",
        MAX(CASE WHEN a.field_id = ${week9Config.fieldIds.question7} THEN a.value END) as "Question 7 Response"
    FROM ${week9Config.tables.submissions} s
    LEFT JOIN ${week9Config.tables.users} u ON s.submitted_by = u.ID
    LEFT JOIN ${week9Config.tables.answers} a ON s.id = a.submission_id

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
        FROM ${week9Config.tables.userMeta}
        WHERE meta_key = "${week9Config.metaKeys.arguments}"
    ) um ON u.ID = um.user_id

    -- Join with lookup tables
    LEFT JOIN ${week9Config.tables.schools} sch ON sch.id = um.school_id
    LEFT JOIN ${week9Config.tables.grades} g ON g.id = um.grade_id
    LEFT JOIN ${week9Config.tables.sections} sec ON sec.id = um.section_id

    WHERE s.form_id = ${week9Config.formId}
        AND a.field_id IN (${week9Config.fieldIds.question1},${week9Config.fieldIds.question2},${week9Config.fieldIds.question3},${week9Config.fieldIds.question4},${week9Config.fieldIds.question5},${week9Config.fieldIds.question6},${week9Config.fieldIds.question7})
        
        -- School filter 
        AND um.school_id = ?
        
        -- Grade filter 
        AND um.grade_id = ${week9Config.gradeId}
        
        -- Section filter (optional)
        AND (? IS NULL OR um.section_id = ?)
        
    GROUP BY s.id, s.submitted_by, u.user_login, u.user_email, 
            sch.sch_name, g.grade_name
    ORDER BY s.submitted_at DESC;
`;
