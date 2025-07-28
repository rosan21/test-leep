const week18Config = {
  tables: {
    items: "wp_frm_items",
    itemMetas: "wp_frm_item_metas",
    userMeta: "wp_usermeta",
    school: "wp_omn_schools",
  },
  formId: 25,
  fieldIds: {
    email: 467,
    question1: 472,
    question2: 475,
    question3: 478,
    question4: 481,
    question5: 484,
    question6: 487,
    question7: 495,
  },
  metaKeys: {
    grades: "grades",
    schoolName: "school_name",
  },
  gradeValue: '"grade-9"',
};

export const week18 = `
      SELECT
          i.id AS "ID",
          i.user_id AS "User ID",
          i.name AS "Name",
          MAX(CASE WHEN fm.field_id = ${week18Config.fieldIds.email} THEN fm.meta_value END) AS "Email",
          -- Ensure dynamic grade selection
          (SELECT 'grade-9'
           FROM ${week18Config.tables.userMeta} um
           WHERE um.user_id = i.user_id
             AND um.meta_key = "${week18Config.metaKeys.grades}"
             AND um.meta_value LIKE CONCAT("%", ${week18Config.gradeValue}, "%")) AS "Survey Grade",
          (SELECT s.sch_name FROM ${week18Config.tables.school} s 
          WHERE s.id = (
              SELECT um.meta_value FROM ${week18Config.tables.userMeta} um 
              WHERE um.user_id = i.user_id 
              AND um.meta_key = "school_id"
          )) AS "School Name",
          MAX(CASE WHEN fm.field_id = ${week18Config.fieldIds.question1} THEN fm.meta_value END) AS "Question 1 Response",
          MAX(CASE WHEN fm.field_id = ${week18Config.fieldIds.question2} THEN fm.meta_value END) AS "Question 2 Response",
          MAX(CASE WHEN fm.field_id = ${week18Config.fieldIds.question3} THEN fm.meta_value END) AS "Question 3 Response",
          MAX(CASE WHEN fm.field_id = ${week18Config.fieldIds.question4} THEN fm.meta_value END) AS "Question 4 Response",
          MAX(CASE WHEN fm.field_id = ${week18Config.fieldIds.question5} THEN fm.meta_value END) AS "Question 5 Response",
          MAX(CASE WHEN fm.field_id = ${week18Config.fieldIds.question6} THEN fm.meta_value END) AS "Question 6 Response",
          MAX(CASE WHEN fm.field_id = ${week18Config.fieldIds.question7} THEN fm.meta_value END) AS "Question 7 Response"
      FROM
          ${week18Config.tables.items} i
      JOIN
          ${week18Config.tables.itemMetas} fm ON i.id = fm.item_id
      WHERE
          i.form_id = ${week18Config.formId}
          AND i.id = (SELECT MAX(id) FROM ${week18Config.tables.items} WHERE user_id = i.user_id AND form_id = ${week18Config.formId})
          AND EXISTS (
              SELECT 1 FROM ${week18Config.tables.userMeta} um 
              WHERE um.user_id = i.user_id 
              AND um.meta_key = "school_id" 
              AND um.meta_value = ?
          )
          AND EXISTS (
              SELECT 1
              FROM ${week18Config.tables.userMeta} um
              WHERE um.user_id = i.user_id
                AND um.meta_key = "${week18Config.metaKeys.grades}"
                AND um.meta_value LIKE CONCAT("%", ${week18Config.gradeValue}, "%")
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

export default week18;
