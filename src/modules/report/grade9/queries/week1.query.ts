const week1Config = {
  tables: {
    submissions: "wp_omn_form_submissions",
    users: "wp_users",
    answers: "wp_omn_form_submission_answers",
    userMeta: "wp_usermeta",
    schools: "wp_omn_schools",
    grades: "wp_omn_grade",
    sections: "wp_omn_sections",
  },
  formId: 1,
  fieldIds: {
    question1: 52,
    question2: 54,
    question3: 56,
    question4: 58,
    question5: 60,
  },
  metaKeys: {
    arguments: "arguments",
  },
  gradeId: 6,
};

export const week1All = `
    SELECT 
        s.submitted_by as "User ID",
        u.user_login as "Name",
        u.user_email as "Email",
        COALESCE(g.grade_name, 'N/A') as "Survey Grade",
        COALESCE(sch.sch_name, 'N/A') as "School Name",
        MAX(CASE WHEN a.field_id = ${week1Config.fieldIds.question1} THEN a.value END) as "Question 1 Response",
        MAX(CASE WHEN a.field_id = ${week1Config.fieldIds.question2} THEN a.value END) as "Question 2 Response",
        MAX(CASE WHEN a.field_id = ${week1Config.fieldIds.question3} THEN a.value END) as "Question 3 Response",
        MAX(CASE WHEN a.field_id = ${week1Config.fieldIds.question4} THEN a.value END) as "Question 4 Response",
        MAX(CASE WHEN a.field_id = ${week1Config.fieldIds.question5} THEN a.value END) as "Question 5 Response"
    FROM ${week1Config.tables.submissions} s
    LEFT JOIN ${week1Config.tables.users} u ON s.submitted_by = u.ID
    LEFT JOIN ${week1Config.tables.answers} a ON s.id = a.submission_id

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
        FROM ${week1Config.tables.userMeta}
        WHERE meta_key = "${week1Config.metaKeys.arguments}"
    ) um ON u.ID = um.user_id

    -- Join with lookup tables
    LEFT JOIN ${week1Config.tables.schools} sch ON sch.id = um.school_id
    LEFT JOIN ${week1Config.tables.grades} g ON g.id = um.grade_id
    LEFT JOIN ${week1Config.tables.sections} sec ON sec.id = um.section_id

    WHERE s.form_id = ${week1Config.formId}
        AND a.field_id IN (${week1Config.fieldIds.question1}, ${week1Config.fieldIds.question2}, ${week1Config.fieldIds.question3}, ${week1Config.fieldIds.question4}, ${week1Config.fieldIds.question5})
        
    GROUP BY s.id, s.submitted_by, u.user_login, u.user_email, 
            sch.sch_name, g.grade_name
    ORDER BY s.submitted_at DESC;
`;

export const week1Filter = `
    SELECT 
        s.submitted_by as "User ID",
        u.user_login as "Name",
        u.user_email as "Email",
        COALESCE(g.grade_name, 'N/A') as "Survey Grade",
        COALESCE(sch.sch_name, 'N/A') as "School Name",
        MAX(CASE WHEN a.field_id = ${week1Config.fieldIds.question1} THEN a.value END) as "Question 1 Response",
        MAX(CASE WHEN a.field_id = ${week1Config.fieldIds.question2} THEN a.value END) as "Question 2 Response",
        MAX(CASE WHEN a.field_id = ${week1Config.fieldIds.question3} THEN a.value END) as "Question 3 Response",
        MAX(CASE WHEN a.field_id = ${week1Config.fieldIds.question4} THEN a.value END) as "Question 4 Response",
        MAX(CASE WHEN a.field_id = ${week1Config.fieldIds.question5} THEN a.value END) as "Question 5 Response"
    FROM ${week1Config.tables.submissions} s
    LEFT JOIN ${week1Config.tables.users} u ON s.submitted_by = u.ID
    LEFT JOIN ${week1Config.tables.answers} a ON s.id = a.submission_id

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
        FROM ${week1Config.tables.userMeta}
        WHERE meta_key = "${week1Config.metaKeys.arguments}"
    ) um ON u.ID = um.user_id

    -- Join with lookup tables
    LEFT JOIN ${week1Config.tables.schools} sch ON sch.id = um.school_id
    LEFT JOIN ${week1Config.tables.grades} g ON g.id = um.grade_id
    LEFT JOIN ${week1Config.tables.sections} sec ON sec.id = um.section_id

    WHERE s.form_id = ${week1Config.formId}
        AND a.field_id IN (${week1Config.fieldIds.question1}, ${week1Config.fieldIds.question2}, ${week1Config.fieldIds.question3}, ${week1Config.fieldIds.question4}, ${week1Config.fieldIds.question5})
        
        -- School filter 
        AND um.school_id = ?
        
        -- Grade filter 
        AND um.grade_id = ${week1Config.gradeId}
        
        -- Section filter (optional)
        AND (? IS NULL OR um.section_id = ?)
        
    GROUP BY s.id, s.submitted_by, u.user_login, u.user_email, 
            sch.sch_name, g.grade_name
    ORDER BY s.submitted_at DESC;
`;

export const totalStudents = `
SELECT COUNT(DISTINCT s.submitted_by) AS "Total Survey Students"
FROM ${week1Config.tables.submissions} s
JOIN ${week1Config.tables.userMeta} u_school ON s.submitted_by = u_school.user_id
JOIN ${week1Config.tables.userMeta} u_grade ON s.submitted_by = u_grade.user_id
WHERE s.form_id = ${week1Config.formId}
  AND u_school.meta_key = "${week1Config.metaKeys.arguments}"
  AND u_grade.meta_key = "${week1Config.metaKeys.arguments}"
  AND JSON_VALID(u_school.meta_value) = 1
  AND JSON_VALID(u_grade.meta_value) = 1
  AND CAST(JSON_UNQUOTE(JSON_EXTRACT(u_school.meta_value, '$.school_id')) AS UNSIGNED) = ?
  AND CAST(JSON_UNQUOTE(JSON_EXTRACT(u_grade.meta_value, '$.class[0].grade_id')) AS UNSIGNED) = ${week1Config.gradeId}
  AND (? IS NULL OR EXISTS (
      SELECT 1
      FROM ${week1Config.tables.userMeta} um
      WHERE um.user_id = s.submitted_by
        AND um.meta_key = "${week1Config.metaKeys.arguments}"
        AND JSON_VALID(um.meta_value) = 1
        AND CAST(JSON_UNQUOTE(JSON_EXTRACT(um.meta_value, '$.class[0].section[0]')) AS UNSIGNED) = ?
  ));
`;

export const totalStudentsSurvey = `
SELECT COUNT(s.submitted_by) AS "Total Students Participation"
FROM ${week1Config.tables.submissions} s
WHERE 
    s.form_id = ${week1Config.formId}
AND EXISTS (
    SELECT 1 
    FROM ${week1Config.tables.userMeta} um 
    WHERE um.user_id = s.submitted_by 
      AND um.meta_key = "${week1Config.metaKeys.arguments}" 
      AND JSON_VALID(um.meta_value) = 1
      AND CAST(JSON_UNQUOTE(JSON_EXTRACT(um.meta_value, '$.school_id')) AS UNSIGNED) = ?
)
AND EXISTS (
    SELECT 1 
    FROM ${week1Config.tables.userMeta} um 
    WHERE um.user_id = s.submitted_by 
      AND um.meta_key = "${week1Config.metaKeys.arguments}" 
      AND JSON_VALID(um.meta_value) = 1
      AND CAST(JSON_UNQUOTE(JSON_EXTRACT(um.meta_value, '$.class[0].grade_id')) AS UNSIGNED) = ${week1Config.gradeId}
)
AND (? IS NULL OR EXISTS (
    SELECT 1
    FROM ${week1Config.tables.userMeta} um
    WHERE um.user_id = s.submitted_by
      AND um.meta_key = "${week1Config.metaKeys.arguments}"
      AND JSON_VALID(um.meta_value) = 1
      AND CAST(JSON_UNQUOTE(JSON_EXTRACT(um.meta_value, '$.class[0].section[0]')) AS UNSIGNED) = ?
));
`;
