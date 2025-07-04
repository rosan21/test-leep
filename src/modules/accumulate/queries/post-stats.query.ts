export const postStats = () => {
  return `
WITH RECURSIVE months AS (
  SELECT DATE(?) AS month_date
  UNION ALL
  SELECT DATE_ADD(month_date, INTERVAL 1 MONTH)
  FROM months
  WHERE month_date < DATE(?)
),
user_types AS (
  SELECT 'Students' AS user_type
  UNION ALL
  SELECT 'Teachers'
  UNION ALL
  SELECT 'Administrators'
),
users_filtered AS (
  SELECT 
    u.ID AS user_id,
    CASE 
      WHEN um_role.meta_value LIKE '%administrator%' THEN 'Administrators'
      WHEN um_role.meta_value LIKE '%tutor_instructor%' THEN 'Teachers'
      WHEN um_role.meta_value LIKE '%subscriber%' THEN 'Students'
    END AS user_type
  FROM wp_users u
  LEFT JOIN wp_usermeta um_role ON u.ID = um_role.user_id AND um_role.meta_key = 'wp_capabilities'
  LEFT JOIN wp_usermeta um_school ON u.ID = um_school.user_id AND um_school.meta_key = 'school_id'
  WHERE um_school.meta_value = ?
),
posts AS (
  SELECT 
    user_id,
    COUNT(id) AS post_count,
    DATE_FORMAT(date_recorded, '%Y-%m') AS post_month
  FROM wp_bp_activity
  WHERE type IN ('activity_update', 'activity_comment')
  GROUP BY user_id, post_month
)
SELECT 
  DATE_FORMAT(m.month_date, '%Y-%m') AS month_key,
  DATE_FORMAT(m.month_date, '%b %Y') AS month_label,
  ut.user_type,
  COALESCE(SUM(p.post_count), 0) AS total_posts
FROM months m
CROSS JOIN user_types ut
LEFT JOIN users_filtered uf ON uf.user_type = ut.user_type
LEFT JOIN posts p 
  ON p.user_id = uf.user_id
  AND p.post_month = DATE_FORMAT(m.month_date, '%Y-%m')
GROUP BY month_key, month_label, ut.user_type
ORDER BY m.month_date ASC, FIELD(ut.user_type, 'Administrators', 'Teachers', 'Students');

`;
};
