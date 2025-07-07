export const post = () => {
  return `
SELECT 
    COALESCE(u.user_login, CAST(ua.user_id AS CHAR)) AS username,
    SUM(ua.post_count) AS total_post_count,
    MAX(COALESCE(ua.post_date, ua.date_recorded)) AS most_recent_post
FROM (
    -- News Feed status updates from wp_bp_activity
    SELECT 
        user_id,
        COUNT(id) AS post_count,
        NULL AS post_date,
        MAX(date_recorded) AS date_recorded
    FROM wp_bp_activity
    WHERE type = 'activity_update'
    GROUP BY user_id
    UNION ALL
    -- Comments on activities from wp_bp_activity
    SELECT 
        user_id,
        COUNT(id) AS post_count,
        NULL AS post_date,
        MAX(date_recorded) AS date_recorded
    FROM wp_bp_activity
    WHERE type = 'activity_comment'
    GROUP BY user_id
) ua
LEFT JOIN wp_users u ON ua.user_id = u.ID
LEFT JOIN wp_usermeta um_school ON ua.user_id = um_school.user_id AND um_school.meta_key = 'school_id'
LEFT JOIN wp_usermeta um_grades ON ua.user_id = um_grades.user_id AND um_grades.meta_key = 'grades'
LEFT JOIN wp_usermeta um_section ON ua.user_id = um_section.user_id AND um_section.meta_key = 'section'
WHERE 
    (? IS NULL OR um_school.meta_value = ?)
    AND (? IS NULL OR um_grades.meta_value LIKE CONCAT('%\"', ?, '\"%'))
    AND (? IS NULL OR um_section.meta_value = ?)
GROUP BY COALESCE(u.user_login, CAST(ua.user_id AS CHAR)), ua.user_id
ORDER BY total_post_count DESC;
`;
};
