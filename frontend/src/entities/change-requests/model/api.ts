import { http } from "@/shared/api/http";
import { assertSuccess } from "@/shared/api/assert-success";
import type { ApiEnvelope } from "@/shared/api";
import type { ChangeRequest, ChangeRequestsList, ChangeRequestsQuery, DecisionBody } from "./types";

type ListResponse = ApiEnvelope<ChangeRequestsList>;
type SingleResponse = ApiEnvelope<ChangeRequest>;

const ROOT = "/api/v1/admin/change-requests";

function buildParams(query: ChangeRequestsQuery): Record<string, string> {
  const params: Record<string, string> = {};
  if (query.status) params.status = query.status;
  if (query.resource_type) params.resource_type = query.resource_type;
  if (query.resource_key) params.resource_key = query.resource_key;
  if (typeof query.limit === "number") params.limit = String(query.limit);
  if (typeof query.offset === "number") params.offset = String(query.offset);
  return params;
}

export async function getChangeRequests(
  query: ChangeRequestsQuery = {},
): Promise<ChangeRequestsList> {
  const { data } = await http.get<ListResponse>(ROOT, { params: buildParams(query) });
  return assertSuccess(data);
}

export async function getPendingChangeRequests(): Promise<ChangeRequestsList> {
  const { data } = await http.get<ListResponse>(`${ROOT}/pending`);
  return assertSuccess(data);
}

export async function getChangeRequest(id: number): Promise<ChangeRequest> {
  const { data } = await http.get<SingleResponse>(`${ROOT}/${id}`);
  return assertSuccess(data);
}

export async function approveChangeRequest(
  id: number,
  body: DecisionBody = {},
): Promise<ChangeRequest> {
  const { data } = await http.post<SingleResponse>(`${ROOT}/${id}/approve`, body);
  return assertSuccess(data);
}

export async function rejectChangeRequest(
  id: number,
  body: DecisionBody = {},
): Promise<ChangeRequest> {
  const { data } = await http.post<SingleResponse>(`${ROOT}/${id}/reject`, body);
  return assertSuccess(data);
}

export async function cancelChangeRequest(
  id: number,
  body: DecisionBody = {},
): Promise<ChangeRequest> {
  const { data } = await http.post<SingleResponse>(`${ROOT}/${id}/cancel`, body);
  return assertSuccess(data);
}
