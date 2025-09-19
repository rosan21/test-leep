const week3Config = {
  tables: {
    items: "wp_frm_items",
    itemMetas: "wp_frm_item_metas",
    userMeta: "wp_usermeta",
    school: "wp_omn_schools",
  },
  formId: 43,
  fieldIds: {
    email: 932,
    question1: 937,
    question2: 940,
    question3: 943,
    question4: 946,
    question5: 949,
    question6: 952,
  },
  metaKeys: {
    grades: "grades",
    schoolName: "school_name",
  },
  gradeValue: "grade-10",
};

export const week3 = `
    SELECT
        i.id AS "ID",
        i.user_id AS "User ID",
        i.name AS "Name",
        MAX(CASE WHEN fm.field_id = ${week3Config.fieldIds.email} THEN fm.meta_value END) AS "Email",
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
        MAX(CASE WHEN fm.field_id = ${week3Config.fieldIds.question6} THEN fm.meta_value END) AS "Question 6 Response"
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
