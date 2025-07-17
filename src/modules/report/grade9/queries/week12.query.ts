const week12Config = {
  tables: {
    items: "wp_frm_items",
    itemMetas: "wp_frm_item_metas",
    userMeta: "wp_usermeta",
    school: "wp_omn_schools",
  },
  formId: 13,
  fieldIds: {
    email: 268,
    question1: 273,
    question2: 276,
    question3: 279,
    question4: 282,
    question5: 285,
    question6: 288,
  },
  metaKeys: {
    grades: "grades",
    schoolName: "school_name",
  },
  gradeValue: '"grade-9"',
};

export const week12 = `
    SELECT
        i.id AS "ID",
        i.user_id AS "User ID",
        i.name AS "Name",
        MAX(CASE WHEN fm.field_id = ${week12Config.fieldIds.email} THEN fm.meta_value END) AS "Email",
        -- Ensure dynamic grade selection
        (SELECT 'grade-9'
         FROM ${week12Config.tables.userMeta} um
         WHERE um.user_id = i.user_id
           AND um.meta_key = "${week12Config.metaKeys.grades}"
           AND um.meta_value LIKE CONCAT("%", ${week12Config.gradeValue}, "%")) AS "Survey Grade",
       (SELECT s.sch_name FROM ${week12Config.tables.school} s 
        WHERE s.id = (
            SELECT um.meta_value FROM ${week12Config.tables.userMeta} um 
            WHERE um.user_id = i.user_id 
            AND um.meta_key = "school_id"
        )) AS "School Name",
        MAX(CASE WHEN fm.field_id = ${week12Config.fieldIds.question1} THEN fm.meta_value END) AS "Question 1 Response",
        MAX(CASE WHEN fm.field_id = ${week12Config.fieldIds.question2} THEN fm.meta_value END) AS "Question 2 Response",
        MAX(CASE WHEN fm.field_id = ${week12Config.fieldIds.question3} THEN fm.meta_value END) AS "Question 3 Response",
        MAX(CASE WHEN fm.field_id = ${week12Config.fieldIds.question4} THEN fm.meta_value END) AS "Question 4 Response",
        MAX(CASE WHEN fm.field_id = ${week12Config.fieldIds.question5} THEN fm.meta_value END) AS "Question 5 Response",
        MAX(CASE WHEN fm.field_id = ${week12Config.fieldIds.question6} THEN fm.meta_value END) AS "Question 6 Response"
    FROM
        ${week12Config.tables.items} i
    JOIN
        ${week12Config.tables.itemMetas} fm ON i.id = fm.item_id
    WHERE
        i.form_id = ${week12Config.formId}
         AND i.id = (SELECT MAX(id) FROM ${week12Config.tables.items} WHERE user_id = i.user_id AND form_id = ${week12Config.formId})
        AND EXISTS (
            SELECT 1 FROM ${week12Config.tables.userMeta} um 
            WHERE um.user_id = i.user_id 
            AND um.meta_key = "school_id" 
            AND um.meta_value = ?
        )
        AND EXISTS (
            SELECT 1
            FROM ${week12Config.tables.userMeta} um
            WHERE um.user_id = i.user_id
              AND um.meta_key = "${week12Config.metaKeys.grades}"
              AND um.meta_value LIKE CONCAT("%", ${week12Config.gradeValue}, "%")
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

export default week12;
