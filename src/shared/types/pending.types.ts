// ============================================================================
// PENDING REQUEST DATA TYPE
// ============================================================================
export type PendingRequestData = {
  id?: string;
  method: string;
  path: string;
  params: any;
  query: any;
  body: any;
  headers: any;
  ip: string;
  original_url: string;
  status?: "PENDING" | "APPROVED" | "REJECTED";
  created_at?: Date;
  updated_at?: Date;
};
