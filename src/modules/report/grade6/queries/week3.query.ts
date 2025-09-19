const week3Config = {
  tables: {
    items: "wp_frm_items",
    itemMetas: "wp_frm_item_metas",
    userMeta: "wp_usermeta",
    school: "wp_omn_schools",
  },
  formId: 47,
  fieldIds: {
    email: 1054,
    question1: 1059,
    question2: 1062,
    question3: 1065,
    question4: 1068,
    question5: 1071,
    question6: 1074,
    question7: 1077,
    question8: 1085,
  },
  metaKeys: {
    grades: "grades",
    schoolName: "school_name",
  },
  gradeValue: "grade-6",
};

export const week3 = `
    SELECT
        i.id AS "ID",
        i.user_id AS "User ID",
        i.name AS "Name",
        MAX(CASE WHEN fm.field_id = ${week3Config.fieldIds.email} THEN fm.meta_value END) AS "Email",
        -- Ensure dynamic grade selection
        (SELECT '${week3Config.gradeValue}'
         FROM ${week3Config.tables.userMeta} um
         WHERE um.user_id = i.user_id
           AND um.meta_key = "${week3Config.metaKeys.grades}"
           AND um.meta_value LIKE CONCAT("%", '${week3Config.gradeValue}', "%")) AS "Survey Grade",
        (SELECT s.sch_name FROM ${week3Config.tables.school} s 
        WHERE s.id = (
            SELECT um.meta_value FROM ${week3Config.tables.userMeta} um 
            WHERE um.user_id = i.user_id 
            AND um.meta_key = "school_id"
        )) AS "School Name",
        MAX(CASE WHEN fm.field_id = ${week3Config.fieldIds.question1} THEN fm.meta_value END) AS "Question 1 Response",
        MAX(CASE WHEN fm.field_id = ${week3Config.fieldIds.question2} THEN fm.meta_value END) AS "Question 2 Response",
        MAX(CASE WHEN fm.field_id = ${week3Config.fieldIds.question3} THEN fm.meta_value END) AS "Question 3 Response",
        MAX(CASE WHEN fm.field_id = ${week3Config.fieldIds.question4} THEN fm.meta_value END) AS "Question 4 Response",
        MAX(CASE WHEN fm.field_id = ${week3Config.fieldIds.question5} THEN fm.meta_value END) AS "Question 5 Response",
        MAX(CASE WHEN fm.field_id = ${week3Config.fieldIds.question6} THEN fm.meta_value END) AS "Question 6 Response",
        MAX(CASE WHEN fm.field_id = ${week3Config.fieldIds.question7} THEN fm.meta_value END) AS "Question 7 Response",
        MAX(CASE WHEN fm.field_id = ${week3Config.fieldIds.question8} THEN fm.meta_value END) AS "Question 8 Response"
    FROM
        ${week3Config.tables.items} i
    JOIN
        ${week3Config.tables.itemMetas} fm ON i.id = fm.item_id
    WHERE
        i.form_id = ${week3Config.formId}
        AND i.id = (SELECT MAX(id) FROM ${week3Config.tables.items} WHERE user_id = i.user_id AND form_id = ${week3Config.formId})
        AND EXISTS (
            SELECT 1 FROM ${week3Config.tables.userMeta} um 
            WHERE um.user_id = i.user_id 
            AND um.meta_key = "school_id" 
            AND um.meta_value = ?
        )
        AND EXISTS (
            SELECT 1
            FROM ${week3Config.tables.userMeta} um
            WHERE um.user_id = i.user_id
              AND um.meta_key = "${week3Config.metaKeys.grades}"
              AND um.meta_value LIKE CONCAT("%", '${week3Config.gradeValue}', "%")
        )
        AND (? IS NULL OR EXISTS (
          SELECT 1
          FROM wp_usermeta um
          WHERE um.user_id = i.user_id
            AND um.meta_key = "section"
            AND um.meta_value = ?
        ))
    GROUP BY
        i.id, i.user_id, i.name;
`;
