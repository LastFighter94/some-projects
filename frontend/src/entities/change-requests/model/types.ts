export type ChangeRequestStatus = "pending" | "approved" | "rejected" | "canceled";

export type ChangeRequestAction = "update" | "create" | "delete";

/**
 * Engine is universal — first consumer is `filter_limit`. Keep the union open
 * for future resource types via string fallback.
 */
export type ChangeRequestResourceType = "filter_limit" | (string & {});

export type ChangeRequest = {
  id: number;
  resource_type: ChangeRequestResourceType;
  resource_key: string;
  action: ChangeRequestAction;
  payload: Record<string, unknown>;
  current_snapshot: Record<string, unknown>;
  status: ChangeRequestStatus;
  requested_by: number;
  requested_by_email: string;
  requested_at: string;
  decided_by: number | null;
  decided_by_email: string;
  decided_at: string | null;
  decision_note: string;
  applied_at: string | null;
  error_message: string;
  created_at: string;
  updated_at: string;
};

export type ChangeRequestsList = {
  items: ChangeRequest[];
  total: number;
  limit: number;
  offset: number;
};

export type ChangeRequestsQuery = {
  status?: ChangeRequestStatus;
  resource_type?: ChangeRequestResourceType;
  resource_key?: string;
  limit?: number;
  offset?: number;
};

export type DecisionBody = {
  note?: string;
};
