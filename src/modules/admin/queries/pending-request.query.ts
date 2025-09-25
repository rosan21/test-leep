export const createPendingRequestQuery = () => {
  return `
      INSERT INTO pending_requests 
        (id, method, path, params, query, body, headers, ip, original_url, status)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'PENDING')
    `;
};

export const approveRequestQuery = () => {
  return `
      UPDATE pending_requests 
      SET status = 'APPROVED', updated_at = CURRENT_TIMESTAMP 
      WHERE id = ? AND status = 'PENDING'
    `;
};

export const rejectRequestQuery = () => {
  return `
      UPDATE pending_requests 
      SET status = 'REJECTED', updated_at = CURRENT_TIMESTAMP
      WHERE id = ? AND status = 'PENDING'
    `;
};

export const getPendingRequestByIdQuery = () => {
  return `
  SELECT * FROM pending_requests WHERE id = ?
  `;
};

export const countQuery = () => {
  return `
      SELECT COUNT(*) as total 
      FROM pending_requests 
      WHERE status = ?
    `;
};

export const listPendingRequestsQuery = () => {
  return `
      SELECT * FROM pending_requests 
      WHERE status = ?
      ORDER BY created_at DESC
      LIMIT ? OFFSET ?
    `;
};

export const requestStatisticsQuery = () => {
  return `
      SELECT 
        status,
        COUNT(*) as count,
        DATE(created_at) as date
      FROM pending_requests 
      WHERE created_at >= DATE_SUB(NOW(), INTERVAL 30 DAY)
      GROUP BY status, DATE(created_at)
      ORDER BY date DESC
    `;
};
