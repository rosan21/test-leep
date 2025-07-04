export const assessment = () => {
  return `
SELECT 
    u.user_login AS username,
    c.user_id,
    c.survey_submission_count,
    c.h5p_submission_count,
    c.total_submission_count
FROM (
    SELECT 
        user_id,
        SUM(survey_submission_count) AS survey_submission_count,
        SUM(h5p_submission_count) AS h5p_submission_count,
        (SUM(survey_submission_count) + SUM(h5p_submission_count)) AS total_submission_count
    FROM (
        SELECT 
            user_id,
            COUNT(id) AS survey_submission_count,
            0 AS h5p_submission_count
        FROM 
            wp_frm_items
        WHERE 
            is_draft = 0
        GROUP BY 
            user_id
        UNION ALL
        SELECT 
            user_id,
            0 AS survey_submission_count,
            COUNT(id) AS h5p_submission_count
        FROM 
            wp_h5p_results
        GROUP BY 
            user_id
    ) AS combined
    GROUP BY 
        user_id
) AS c
LEFT JOIN 
    wp_users u ON c.user_id = u.ID
LEFT JOIN 
    wp_usermeta um_school ON c.user_id = um_school.user_id AND um_school.meta_key = 'school_id'
LEFT JOIN 
    wp_usermeta um_grades ON c.user_id = um_grades.user_id AND um_grades.meta_key = 'grades'
LEFT JOIN 
    wp_usermeta um_section ON c.user_id = um_section.user_id AND um_section.meta_key = 'section'
WHERE 
    (? IS NULL OR um_school.meta_value = ?)
    AND (? IS NULL OR um_grades.meta_value LIKE CONCAT('%\"', ?, '\"%'))
    AND (? IS NULL OR um_section.meta_value = ?)
ORDER BY 
   c.total_submission_count DESC, c.user_id;
`;
};
