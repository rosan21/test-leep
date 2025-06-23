export const survey = () => {
  return `
        SELECT 
            ? AS form_id,
            (SELECT COALESCE(name, 'Unknown Survey') FROM wp_frm_forms WHERE id = ?) AS survey_name,
            ? AS school_id,
            ? AS grade,
            total.section,
            total_students,
            COALESCE(f.submitters, 0) AS submitters,
            ROUND((COALESCE(f.submitters, 0) / NULLIF(total_students, 0)) * 100, 2) AS submission_percentage
        FROM (
            SELECT 
                um_section.meta_value AS section,
                COUNT(DISTINCT u.ID) AS total_students
            FROM wp_users u
            LEFT JOIN wp_usermeta um_school ON u.ID = um_school.user_id AND um_school.meta_key = 'school_id'
            LEFT JOIN wp_usermeta um_grades ON u.ID = um_grades.user_id AND um_grades.meta_key = 'grades'
            LEFT JOIN wp_usermeta um_section ON u.ID = um_section.user_id AND um_section.meta_key = 'section'
            WHERE (? IS NULL OR um_school.meta_value = ?)
            AND (? IS NULL OR um_grades.meta_value LIKE CONCAT('%%\"', ?, '\"%%'))
            GROUP BY um_section.meta_value
        ) AS total
        LEFT JOIN (
            SELECT 
                um_section.meta_value AS section,
                COUNT(DISTINCT c.user_id) AS submitters
            FROM wp_frm_items c
            LEFT JOIN wp_users u ON c.user_id = u.ID
            LEFT JOIN wp_usermeta um_school ON c.user_id = um_school.user_id AND um_school.meta_key = 'school_id'
            LEFT JOIN wp_usermeta um_grades ON c.user_id = um_grades.user_id AND um_grades.meta_key = 'grades'
            LEFT JOIN wp_usermeta um_section ON c.user_id = um_section.user_id AND um_section.meta_key = 'section'
            WHERE c.form_id = ?
            AND (? IS NULL OR um_school.meta_value = ?)
            AND (? IS NULL OR um_grades.meta_value LIKE CONCAT('%%\"', ?, '\"%%'))
            AND c.id = (
                SELECT MIN(id)
                FROM wp_frm_items c2
                WHERE c2.user_id = c.user_id
                AND c2.form_id = c.form_id
            )
            GROUP BY um_section.meta_value
        ) AS f
        ON total.section = f.section
`;
};
