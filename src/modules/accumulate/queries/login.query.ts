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
