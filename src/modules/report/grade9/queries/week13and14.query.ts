const week13and14Config = {
  tables: {
    items: "wp_frm_items",
    itemMetas: "wp_frm_item_metas",
    userMeta: "wp_usermeta",
    school: "wp_omn_schools",
  },
  formId: 14,
  fieldIds: {
    email: 300,
    question1: 305,
    question2: 308,
    question3: 311,
    question4: 314,
    question5: 317,
    question6: 320,
    question7: 323,
    question8: 332,
  },
  metaKeys: {
    grades: "grades",
    schoolName: "school_name",
  },
  gradeValue: '"grade-9"',
};

export const week13and14 = `
    SELECT
        i.id AS "ID",
        i.user_id AS "User ID",
        i.name AS "Name",
        MAX(CASE WHEN fm.field_id = ${week13and14Config.fieldIds.email} THEN fm.meta_value END) AS "Email",
        -- Ensure dynamic grade selection
        (SELECT 'grade-9'
         FROM ${week13and14Config.tables.userMeta} um
         WHERE um.user_id = i.user_id
           AND um.meta_key = "${week13and14Config.metaKeys.grades}"
           AND um.meta_value LIKE CONCAT("%", ${week13and14Config.gradeValue}, "%")) AS "Survey Grade",
        (SELECT s.sch_name FROM ${week13and14Config.tables.school} s 
        WHERE s.id = (
            SELECT um.meta_value FROM ${week13and14Config.tables.userMeta} um 
            WHERE um.user_id = i.user_id 
            AND um.meta_key = "school_id"
        )) AS "School Name",
        MAX(CASE WHEN fm.field_id = ${week13and14Config.fieldIds.question1} THEN fm.meta_value END) AS "Question 1 Response",
        MAX(CASE WHEN fm.field_id = ${week13and14Config.fieldIds.question2} THEN fm.meta_value END) AS "Question 2 Response",
        MAX(CASE WHEN fm.field_id = ${week13and14Config.fieldIds.question3} THEN fm.meta_value END) AS "Question 3 Response",
        MAX(CASE WHEN fm.field_id = ${week13and14Config.fieldIds.question4} THEN fm.meta_value END) AS "Question 4 Response",
        MAX(CASE WHEN fm.field_id = ${week13and14Config.fieldIds.question5} THEN fm.meta_value END) AS "Question 5 Response",
        MAX(CASE WHEN fm.field_id = ${week13and14Config.fieldIds.question6} THEN fm.meta_value END) AS "Question 6 Response",
        MAX(CASE WHEN fm.field_id = ${week13and14Config.fieldIds.question7} THEN fm.meta_value END) AS "Question 7 Response",
        MAX(CASE WHEN fm.field_id = ${week13and14Config.fieldIds.question8} THEN fm.meta_value END) AS "Question 8 Response"
    FROM
        ${week13and14Config.tables.items} i
    JOIN
        ${week13and14Config.tables.itemMetas} fm ON i.id = fm.item_id
    WHERE
        i.form_id = ${week13and14Config.formId}
        AND i.id = (SELECT MAX(id) FROM ${week13and14Config.tables.items} WHERE user_id = i.user_id AND form_id = ${week13and14Config.formId})
        AND EXISTS (
            SELECT 1 FROM ${week13and14Config.tables.userMeta} um 
            WHERE um.user_id = i.user_id 
            AND um.meta_key = "school_id" 
            AND um.meta_value = ?
        )
        AND EXISTS (
            SELECT 1
            FROM ${week13and14Config.tables.userMeta} um
            WHERE um.user_id = i.user_id
              AND um.meta_key = "${week13and14Config.metaKeys.grades}"
              AND um.meta_value LIKE CONCAT("%", ${week13and14Config.gradeValue}, "%")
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

export default week13and14;
