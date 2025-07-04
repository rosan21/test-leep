export const login = () => {
  return `
   SELECT 
    wl.username,
    wl.userID,
    COUNT(*) AS login_count
FROM 
    wp_wflogins wl
LEFT JOIN 
    wp_usermeta um_school ON wl.userID = um_school.user_id AND um_school.meta_key = 'school_id'
LEFT JOIN 
    wp_usermeta um_grades ON wl.userID = um_grades.user_id AND um_grades.meta_key = 'grades'
LEFT JOIN 
    wp_usermeta um_section ON wl.userID = um_section.user_id AND um_section.meta_key = 'section'
WHERE 
    wl.action = 'loginOK'
    AND (? IS NULL OR um_school.meta_value = ?)
    AND (? IS NULL OR um_grades.meta_value LIKE CONCAT('%\"', ?, '\"%'))
    AND (? IS NULL OR um_section.meta_value = ?)
GROUP BY 
    wl.username, wl.userID
ORDER BY 
    login_count DESC;

`;
};

export const loginStats = () => {
  return `
WITH RECURSIVE months AS (
  SELECT DATE(?) AS month_date
  UNION ALL
  SELECT DATE_ADD(month_date, INTERVAL 1 MONTH)
  FROM months
  WHERE month_date < DATE(?)
),
user_roles AS (
  SELECT 'Students' AS user_type
  UNION ALL SELECT 'Teachers'
  UNION ALL SELECT 'Administrators'
),
filtered_users AS (
  SELECT 
    u.ID AS user_id,
    CASE 
      WHEN ur.meta_value LIKE '%subscriber%' THEN 'Students'
      WHEN ur.meta_value LIKE '%tutor_instructor%' THEN 'Teachers'
      WHEN ur.meta_value LIKE '%administrator%' THEN 'Administrators'
    END AS user_type
  FROM wp_users u
  JOIN wp_usermeta ur ON u.ID = ur.user_id AND ur.meta_key = 'wp_capabilities'
  JOIN wp_usermeta sm ON u.ID = sm.user_id AND sm.meta_key = 'school_id' AND sm.meta_value = ?
)
SELECT 
  DATE_FORMAT(m.month_date, '%Y-%m') AS month_key,
  DATE_FORMAT(m.month_date, '%b %Y') AS month_label,
  ur.user_type,
  COUNT(wl.id) AS total_logins
FROM months m
CROSS JOIN user_roles ur
LEFT JOIN filtered_users fu 
  ON fu.user_type = ur.user_type
LEFT JOIN wp_wflogins wl 
  ON wl.userID = fu.user_id
  AND wl.action = 'loginOK'
  AND FROM_UNIXTIME(FLOOR(wl.ctime)) >= m.month_date 
  AND FROM_UNIXTIME(FLOOR(wl.ctime)) < DATE_ADD(m.month_date, INTERVAL 1 MONTH)
GROUP BY 
  m.month_date, ur.user_type
ORDER BY 
  m.month_date ASC,
  FIELD(ur.user_type, 'Administrators', 'Teachers', 'Students');
`;
};
