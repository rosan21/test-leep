const week2Config = {
  tables: {
    items: "wp_frm_items",
    itemMetas: "wp_frm_item_metas",
    userMeta: "wp_usermeta",
    school: "wp_omn_schools",
  },
  formId: 42,
  fieldIds: {
    email: 896,
    question1: 901,
    question2: 904,
    question3: 907,
    question4: 910,
    question5: 913,
    question6: 916,
    question7: 1139,
    question8: 1141,
  },
  metaKeys: {
    grades: "grades",
    schoolName: "school_name",
  },
  gradeValue: "grade-10",
};

export const week2 = `
    SELECT
        i.id AS "ID",
        i.user_id AS "User ID",
        i.name AS "Name",
        MAX(CASE WHEN fm.field_id = ${week2Config.fieldIds.email} THEN fm.meta_value END) AS "Email",
        (SELECT '${week2Config.gradeValue}'
         FROM ${week2Config.tables.userMeta} um
         WHERE um.user_id = i.user_id
           AND um.meta_key = "${week2Config.metaKeys.grades}"
           AND um.meta_value LIKE CONCAT("%", '${week2Config.gradeValue}', "%")) AS "Survey Grade",
       (SELECT s.sch_name FROM ${week2Config.tables.school} s 
        WHERE s.id = (
            SELECT um.meta_value FROM ${week2Config.tables.userMeta} um 
            WHERE um.user_id = i.user_id 
            AND um.meta_key = "school_id"
        )) AS "School Name",
        MAX(CASE WHEN fm.field_id = ${week2Config.fieldIds.question1} THEN fm.meta_value END) AS "Question 1 Response",
        MAX(CASE WHEN fm.field_id = ${week2Config.fieldIds.question2} THEN fm.meta_value END) AS "Question 2 Response",
        MAX(CASE WHEN fm.field_id = ${week2Config.fieldIds.question3} THEN fm.meta_value END) AS "Question 3 Response",
        MAX(CASE WHEN fm.field_id = ${week2Config.fieldIds.question4} THEN fm.meta_value END) AS "Question 4 Response",
        MAX(CASE WHEN fm.field_id = ${week2Config.fieldIds.question5} THEN fm.meta_value END) AS "Question 5 Response",
        MAX(CASE WHEN fm.field_id = ${week2Config.fieldIds.question6} THEN fm.meta_value END) AS "Question 6 Response",
        MAX(CASE WHEN fm.field_id = ${week2Config.fieldIds.question7} THEN fm.meta_value END) AS "Question 7 Response",
        MAX(CASE WHEN fm.field_id = ${week2Config.fieldIds.question8} THEN fm.meta_value END) AS "Question 8 Response"
    FROM
        ${week2Config.tables.items} i
    JOIN
        ${week2Config.tables.itemMetas} fm ON i.id = fm.item_id
    WHERE
        i.form_id = ${week2Config.formId}
        AND i.id = (SELECT MAX(id) FROM ${week2Config.tables.items} WHERE user_id = i.user_id AND form_id = ${week2Config.formId})
        AND EXISTS (
            SELECT 1 FROM ${week2Config.tables.userMeta} um 
            WHERE um.user_id = i.user_id 
            AND um.meta_key = "school_id" 
            AND um.meta_value = ?
        )
        AND EXISTS (
            SELECT 1
            FROM ${week2Config.tables.userMeta} um
            WHERE um.user_id = i.user_id
              AND um.meta_key = "${week2Config.metaKeys.grades}"
              AND um.meta_value LIKE CONCAT("%", '${week2Config.gradeValue}', "%")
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
