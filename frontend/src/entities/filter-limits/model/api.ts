import { http } from "@/shared/api/http";
import { assertSuccess } from "@/shared/api/assert-success";
import type { ApiEnvelope } from "@/shared/api";
import type { ChangeRequest } from "@/entities/change-requests";
import type { FilterLimit, UpdateFilterLimitBody } from "./types";

type ListResponse = ApiEnvelope<FilterLimit[]>;
type UpdateResponse = ApiEnvelope<ChangeRequest>;

const ROOT = "/api/v1/admin/filter-limits";

export async function getFilterLimits(): Promise<FilterLimit[]> {
  const { data } = await http.get<ListResponse>(ROOT);
  return assertSuccess(data);
}

export async function updateFilterLimit(
  filter: string,
  body: UpdateFilterLimitBody,
): Promise<ChangeRequest> {
  const { data } = await http.put<UpdateResponse>(`${ROOT}/${filter}`, body);
  return assertSuccess(data);
}
