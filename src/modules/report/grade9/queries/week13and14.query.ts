const week13and14Config = {
  tables: {
    submissions: "wp_omn_form_submissions",
    users: "wp_users",
    answers: "wp_omn_form_submission_answers",
    userMeta: "wp_usermeta",
    schools: "wp_omn_schools",
    grades: "wp_omn_grade",
    sections: "wp_omn_sections",
  },
  formId: 12,
  fieldIds: {
    question1: 218,
    question2: 220,
    question3: 222,
    question4: 224,
    question5: 281,
    question6: 226,
    question7: 228,
    question8: 230,
  },
  metaKeys: {
    arguments: "arguments",
  },
  gradeId: 6,
};

export const week13and14 = `
SELECT 
        s.submitted_by as "User ID",
        u.user_login as "Name",
        u.user_email as "Email",
        COALESCE(g.grade_name, 'N/A') as "Survey Grade",
        COALESCE(sch.sch_name, 'N/A') as "School Name",
        MAX(CASE WHEN a.field_id = ${week13and14Config.fieldIds.question1} THEN a.value END) as "Question 1 Response",
        MAX(CASE WHEN a.field_id = ${week13and14Config.fieldIds.question2} THEN a.value END) as "Question 2 Response",
        MAX(CASE WHEN a.field_id = ${week13and14Config.fieldIds.question3} THEN a.value END) as "Question 3 Response",
        MAX(CASE WHEN a.field_id = ${week13and14Config.fieldIds.question4} THEN a.value END) as "Question 4 Response",
        MAX(CASE WHEN a.field_id = ${week13and14Config.fieldIds.question5} THEN a.value END) as "Question 5 Response",
        MAX(CASE WHEN a.field_id = ${week13and14Config.fieldIds.question6} THEN a.value END) as "Question 6 Response",
        MAX(CASE WHEN a.field_id = ${week13and14Config.fieldIds.question7} THEN a.value END) as "Question 7 Response",
        MAX(CASE WHEN a.field_id = ${week13and14Config.fieldIds.question8} THEN a.value END) as "Question 8 Response"
    FROM ${week13and14Config.tables.submissions} s
    LEFT JOIN ${week13and14Config.tables.users} u ON s.submitted_by = u.ID
    LEFT JOIN ${week13and14Config.tables.answers} a ON s.id = a.submission_id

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
        FROM ${week13and14Config.tables.userMeta}
        WHERE meta_key = "${week13and14Config.metaKeys.arguments}"
    ) um ON u.ID = um.user_id

    -- Join with lookup tables
    LEFT JOIN ${week13and14Config.tables.schools} sch ON sch.id = um.school_id
    LEFT JOIN ${week13and14Config.tables.grades} g ON g.id = um.grade_id
    LEFT JOIN ${week13and14Config.tables.sections} sec ON sec.id = um.section_id

    WHERE s.form_id = ${week13and14Config.formId}
        AND a.field_id IN (${week13and14Config.fieldIds.question1},${week13and14Config.fieldIds.question2},${week13and14Config.fieldIds.question3},${week13and14Config.fieldIds.question4},${week13and14Config.fieldIds.question5},${week13and14Config.fieldIds.question6},${week13and14Config.fieldIds.question7},${week13and14Config.fieldIds.question8})
        
        -- School filter 
        AND um.school_id = ?
        
        -- Grade filter 
        AND um.grade_id = ${week13and14Config.gradeId}
        
       --  -- Section filter (optional)
        AND (? IS NULL OR um.section_id = ?)
        
    GROUP BY s.id, s.submitted_by, u.user_login, u.user_email, 
            sch.sch_name, g.grade_name
    ORDER BY s.submitted_at DESC;
`;
