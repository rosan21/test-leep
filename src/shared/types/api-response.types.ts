// ============================================================================
// API RESPONSE TYPE DEFINITIONS
// ============================================================================

/**
 * Standard API response structure for consistent client-server communication
 * @template T - Type of the data payload when request is successful
 */
export interface IApiResponse<T = unknown> {
  success: boolean;
  message: string;
  data?: T; // Typed data payload
  error?: {
    // Detailed error information
    code?: string | number;
    details?: string;
    timestamp: string;
    requestId?: string;
  };
  meta?: {
    // Response metadata
    timestamp: string;
    version?: string;
    processingTime?: number;
    [key: string]: any; // Additional metadata fields
  };
}
