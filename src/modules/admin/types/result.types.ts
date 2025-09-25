export interface ApprovalResult {
  statusCode: number;
  responseData: any;
}

export interface RejectionResult {
  requestId: string;
  rejectedAt: string;
}

export interface PendingRequestsResult {
  requests: any[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}
