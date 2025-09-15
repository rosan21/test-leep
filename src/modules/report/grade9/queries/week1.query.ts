const week1Config = {
  tables: {
    items: "wp_frm_items",
    itemMetas: "wp_frm_item_metas",
    userMeta: "wp_usermeta",
    school: "wp_omn_schools",
  },
  formId: 4,
  fieldIds: {
    email: 14,
    question1: 19,
    question2: 22,
    question3: 25,
    question4: 28,
    question5: 31,
  },
  metaKeys: {
    grades: "grades",
    schoolName: "school_name",
  },
  gradeValue: "grade-9",
};

export const week1All = `
      SELECT 
          i.id AS 'ID',
          i.user_id AS 'User ID',
          i.name AS 'Name',
          MAX(CASE WHEN fm.field_id = ${week1Config.fieldIds.email} THEN fm.meta_value END) AS 'Email',
          (SELECT '${week1Config.gradeValue}' FROM ${week1Config.tables.userMeta} um
           WHERE um.user_id = i.user_id 
           AND um.meta_key = '${week1Config.metaKeys.grades}'
           AND um.meta_value LIKE '%${week1Config.gradeValue}%') AS 'Survey Grade',
          MAX(CASE WHEN fm.field_id = ${week1Config.fieldIds.question1} THEN fm.meta_value END) AS 'Question 1 Response',
          MAX(CASE WHEN fm.field_id = ${week1Config.fieldIds.question2} THEN fm.meta_value END) AS 'Question 2 Response',
          MAX(CASE WHEN fm.field_id = ${week1Config.fieldIds.question3} THEN fm.meta_value END) AS 'Question 3 Response',
          MAX(CASE WHEN fm.field_id = ${week1Config.fieldIds.question4} THEN fm.meta_value END) AS 'Question 4 Response',
          MAX(CASE WHEN fm.field_id = ${week1Config.fieldIds.question5} THEN fm.meta_value END) AS 'Question 5 Response'
      FROM 
          ${week1Config.tables.items} i
      JOIN 
          ${week1Config.tables.itemMetas} fm ON i.id = fm.item_id
      WHERE 
          i.form_id = ${week1Config.formId}
          AND i.id = (SELECT MAX(id) FROM ${week1Config.tables.items} WHERE user_id = i.user_id AND form_id = ${week1Config.formId})  
      GROUP BY 
          i.id, i.user_id, i.name;
  `;

export const week1Filter = `
      SELECT 
          i.id AS "ID",
          i.user_id AS "User ID",
          i.name AS "Name",
          MAX(CASE WHEN fm.field_id = ${week1Config.fieldIds.email} THEN fm.meta_value END) AS "Email",
          (SELECT '${week1Config.gradeValue}' FROM ${week1Config.tables.userMeta} um 
          WHERE um.user_id = i.user_id 
          AND um.meta_key = "${week1Config.metaKeys.grades}" 
          AND um.meta_value LIKE CONCAT("%", '${week1Config.gradeValue}', "%")) AS "Survey Grade",
          (SELECT s.sch_name FROM ${week1Config.tables.school} s 
          WHERE s.id = (
              SELECT um.meta_value FROM ${week1Config.tables.userMeta} um 
              WHERE um.user_id = i.user_id 
              AND um.meta_key = "school_id"
          )) AS "School Name",
          MAX(CASE WHEN fm.field_id = ${week1Config.fieldIds.question1} THEN fm.meta_value END) AS "Question 1 Response",
          MAX(CASE WHEN fm.field_id = ${week1Config.fieldIds.question2} THEN fm.meta_value END) AS "Question 2 Response",
          MAX(CASE WHEN fm.field_id = ${week1Config.fieldIds.question3} THEN fm.meta_value END) AS "Question 3 Response",
          MAX(CASE WHEN fm.field_id = ${week1Config.fieldIds.question4} THEN fm.meta_value END) AS "Question 4 Response",
          MAX(CASE WHEN fm.field_id = ${week1Config.fieldIds.question5} THEN fm.meta_value END) AS "Question 5 Response"
      FROM 
          ${week1Config.tables.items} i
      JOIN 
          ${week1Config.tables.itemMetas} fm ON i.id = fm.item_id
      WHERE 
          i.form_id = ${week1Config.formId}
          AND i.id = (SELECT MAX(id) FROM ${week1Config.tables.items} WHERE user_id = i.user_id AND form_id = ${week1Config.formId})
          AND EXISTS (
              SELECT 1 FROM ${week1Config.tables.userMeta} um 
              WHERE um.user_id = i.user_id 
              AND um.meta_key = "school_id" 
              AND um.meta_value = ?
          )
          AND EXISTS (
              SELECT 1 FROM ${week1Config.tables.userMeta} um 
              WHERE um.user_id = i.user_id 
              AND um.meta_key = "${week1Config.metaKeys.grades}" 
              AND um.meta_value LIKE CONCAT("%", '${week1Config.gradeValue}', "%")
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

export const totalStudents = `
      SELECT COUNT(DISTINCT u1.user_id) AS "Total Students"
      FROM ${week1Config.tables.userMeta} u1
      JOIN ${week1Config.tables.userMeta} u2 ON u1.user_id = u2.user_id
      WHERE u1.meta_key = 'school_id' AND u1.meta_value = ?
      AND u2.meta_key = '${week1Config.metaKeys.grades}' 
      AND u2.meta_value = 's:24:"a:1:{i:0;s:7:\"${week1Config.gradeValue}\";}";'
      AND (? IS NULL OR EXISTS (
          SELECT 1
          FROM wp_usermeta um
          WHERE um.user_id = u1.user_id
            AND um.meta_key = "section"
            AND um.meta_value = ?
      ))
      ;
  
  `;

export const totalStudentsSurvey = `
      SELECT COUNT(DISTINCT i.user_id) AS "Total Students Participation"
      FROM ${week1Config.tables.items} i
      JOIN ${week1Config.tables.itemMetas} fm ON i.id = fm.item_id
      WHERE 
          i.form_id = ${week1Config.formId}
      AND EXISTS (
          SELECT 1 
          FROM ${week1Config.tables.userMeta} um 
          WHERE um.user_id = i.user_id 
            AND um.meta_key = 'school_id' 
            AND um.meta_value = ?
      )
      AND EXISTS (
          SELECT 1 
          FROM ${week1Config.tables.userMeta} um 
          WHERE um.user_id = i.user_id 
            AND um.meta_key = '${week1Config.metaKeys.grades}' 
            AND um.meta_value LIKE '%${week1Config.gradeValue}%'
      )
      AND (? IS NULL OR EXISTS (
          SELECT 1
          FROM wp_usermeta um
          WHERE um.user_id = i.user_id
          AND um.meta_key = "section"
          AND um.meta_value = ?
      ));
  `;
