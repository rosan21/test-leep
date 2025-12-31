const week12Config = {
  tables: {
    submissions: "wp_omn_form_submissions",
    users: "wp_users",
    answers: "wp_omn_form_submission_answers",
    userMeta: "wp_usermeta",
    schools: "wp_omn_schools",
    grades: "wp_omn_grade",
    sections: "wp_omn_sections",
  },
  formId: 11,
  fieldIds: {
    question1: 134,
    question2: 136,
    question3: 138,
    question4: 140,
    question5: 142,
    question6: 144,
  },
  metaKeys: {
    arguments: "arguments",
  },
  gradeId: 6,
};

export const week12 = `
SELECT 
        s.submitted_by as "User ID",
        u.user_login as "Name",
        u.user_email as "Email",
        COALESCE(g.grade_name, 'N/A') as "Survey Grade",
        COALESCE(sch.sch_name, 'N/A') as "School Name",
        MAX(CASE WHEN a.field_id = ${week12Config.fieldIds.question1} THEN a.value END) as "Question 1 Response",
        MAX(CASE WHEN a.field_id = ${week12Config.fieldIds.question2} THEN a.value END) as "Question 2 Response",
        MAX(CASE WHEN a.field_id = ${week12Config.fieldIds.question3} THEN a.value END) as "Question 3 Response",
        MAX(CASE WHEN a.field_id = ${week12Config.fieldIds.question4} THEN a.value END) as "Question 4 Response",
        MAX(CASE WHEN a.field_id = ${week12Config.fieldIds.question5} THEN a.value END) as "Question 5 Response",
        MAX(CASE WHEN a.field_id = ${week12Config.fieldIds.question6} THEN a.value END) as "Question 6 Response"
    FROM ${week12Config.tables.submissions} s
    LEFT JOIN ${week12Config.tables.users} u ON s.submitted_by = u.ID
    LEFT JOIN ${week12Config.tables.answers} a ON s.id = a.submission_id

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
        FROM ${week12Config.tables.userMeta}
        WHERE meta_key = "${week12Config.metaKeys.arguments}"
    ) um ON u.ID = um.user_id

    -- Join with lookup tables
    LEFT JOIN ${week12Config.tables.schools} sch ON sch.id = um.school_id
    LEFT JOIN ${week12Config.tables.grades} g ON g.id = um.grade_id
    LEFT JOIN ${week12Config.tables.sections} sec ON sec.id = um.section_id

    WHERE s.form_id = ${week12Config.formId}
        AND a.field_id IN (${week12Config.fieldIds.question1},${week12Config.fieldIds.question2},${week12Config.fieldIds.question3},${week12Config.fieldIds.question4},${week12Config.fieldIds.question5},${week12Config.fieldIds.question6})
        
        -- School filter 
        AND um.school_id = ?
        
        -- Grade filter 
        AND um.grade_id = ${week12Config.gradeId}
        
        -- Section filter (optional)
        AND (? IS NULL OR um.section_id = ?)
        
    GROUP BY s.id, s.submitted_by, u.user_login, u.user_email, 
            sch.sch_name, g.grade_name
    ORDER BY s.submitted_at DESC;
`;
