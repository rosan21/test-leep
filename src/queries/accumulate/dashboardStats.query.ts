export const dashboardStats = {
    totalLogins: () => {
      return `
        SELECT 
          COUNT(wl.id) AS total_logins
        FROM wp_wflogins wl
        LEFT JOIN wp_usermeta sm 
          ON wl.userID = sm.user_id 
          AND sm.meta_key = 'school_id'
        WHERE wl.action = 'loginOK'
          AND (? IS NULL OR sm.meta_value = ?)
      `;
    },
    totalPosts: () => {
      return `
        SELECT 
          COUNT(ba.id) AS total_posts
        FROM wp_bp_activity ba
        LEFT JOIN wp_usermeta sm 
          ON ba.user_id = sm.user_id 
          AND sm.meta_key = 'school_id'
        WHERE ba.type IN ('activity_update', 'activity_comment')
          AND (? IS NULL OR sm.meta_value = ?)
      `;
    },
    totalStudents: () => {
      return `
        SELECT 
          COUNT(DISTINCT u.ID) AS total_students
        FROM wp_users u
        LEFT JOIN wp_usermeta ur 
          ON u.ID = ur.user_id 
          AND ur.meta_key = 'wp_capabilities'
        LEFT JOIN wp_usermeta sm 
          ON u.ID = sm.user_id 
          AND sm.meta_key = 'school_id'
        WHERE ur.meta_value LIKE '%subscriber%'
          AND (? IS NULL OR sm.meta_value = ?)
      `;
    },
    totalSections: () => {
      return `
        SELECT 
          COUNT(DISTINCT um.meta_value) AS total_sections
        FROM wp_usermeta um
        LEFT JOIN wp_usermeta ur 
          ON um.user_id = ur.user_id 
          AND ur.meta_key = 'wp_capabilities'
        LEFT JOIN wp_usermeta sm 
          ON um.user_id = sm.user_id 
          AND sm.meta_key = 'school_id'
        WHERE um.meta_key = 'section'
          AND ur.meta_value LIKE '%subscriber%'
          AND (? IS NULL OR sm.meta_value = ?)
      `;
    }
  };