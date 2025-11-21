// ============================================================================
// TYPE IMPORTS
// ============================================================================
import { IApiResponse } from "@/shared/types";

/**
 * Response builder utility class for creating consistent API responses
 */
export class ApiResponseBuilder {
  /**
   * Creates a successful API response with data payload
   */
  static success<T>(
    message: string,
    data: T,
    meta?: Partial<IApiResponse<T>["meta"]>,
  ): IApiResponse<T> {
    return {
      success: true,
      message,
      data,
      meta: {
        timestamp: new Date().toISOString(),
        ...meta,
      },
    };
  }

  /**
   * Creates an error API response with detailed error information
   */
  static error(
    message: string,
    errorDetails?: {
      code?: number | string;
      details?: string;
      requestId?: string;
    },
  ): IApiResponse<never> {
    return {
      success: false,
      message,
      error: {
        timestamp: new Date().toISOString(),
        ...errorDetails,
      },
      meta: {
        timestamp: new Date().toISOString(),
      },
    };
  }
}
