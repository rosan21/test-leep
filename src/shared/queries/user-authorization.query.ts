export const selectUserRolesByUserIdQuery = `
  SELECT r.role_key, r.role_name
  FROM wp_user_roles ur
  INNER JOIN wp_roles r ON ur.role_id = r.id
  WHERE ur.user_id = ?
`;
