// ============================================================================
// INSERT
// ============================================================================
export const createPendingRequestQuery = () => {
  return `
    INSERT INTO pending_requests (
      id,
      method,
      path,
      params,
      query,
      body,
      headers,
      ip,
      original_url,
      status,
      date_time
    ) VALUES (
      ?, ?, ?, ?, ?, ?, ?, ?, ?, 'PENDING', ?
    );
  `;
};

// ============================================================================
// SELECT WITH ROW LOCK (FOR TRANSACTIONS)
// ============================================================================
export const getLastRequestTimeWithLockQuery = () => {
  return `
    SELECT date_time 
    FROM pending_requests 
    ORDER BY date_time DESC 
    LIMIT 1 
    FOR UPDATE
  `;
};

// ============================================================================
// SELECT WITHOUT LOCK (FOR READ-ONLY OPERATIONS)
// ============================================================================
export const getLastRequestTimeQuery = () => {
  return `
    SELECT date_time 
    FROM pending_requests 
    ORDER BY date_time DESC 
    LIMIT 1
  `;
};

// ============================================================================
// UPDATE
// ============================================================================
export const approveRequestQuery = () => {
  return `
    UPDATE pending_requests
    SET 
      status = 'APPROVED',
      updated_at = CURRENT_TIMESTAMP
    WHERE 
      id = ? 
      AND status = 'PENDING';
  `;
};

export const rejectRequestQuery = () => {
  return `
    UPDATE pending_requests
    SET 
      status = 'REJECTED',
      updated_at = CURRENT_TIMESTAMP
    WHERE 
      id = ? 
      AND status = 'PENDING';
  `;
};

// ============================================================================
// SELECT SINGLE
// ============================================================================
export const getPendingRequestByIdQuery = () => {
  return `
    SELECT *
    FROM pending_requests
    WHERE id = ?;
  `;
};

// ============================================================================
// COUNT
// ============================================================================
export const countQuery = () => {
  return `
    SELECT 
      COUNT(*) AS total
    FROM pending_requests
    WHERE status = ?;
  `;
};

// ============================================================================
// LIST PAGINATED
// ============================================================================
export const listPendingRequestsQuery = () => {
  return `
    SELECT *
    FROM pending_requests
    WHERE status = ?
    ORDER BY created_at DESC
    LIMIT ? OFFSET ?;
  `;
};

// ============================================================================
// STATISTICS (LAST 30 DAYS)
// ============================================================================
export const requestStatisticsQuery = () => {
  return `
    SELECT 
      status,
      COUNT(*) AS count,
      DATE(created_at) AS date
    FROM pending_requests
    WHERE created_at >= DATE_SUB(NOW(), INTERVAL 30 DAY)
    GROUP BY status, DATE(created_at)
    ORDER BY date DESC;
  `;
};
