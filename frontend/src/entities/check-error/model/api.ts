import { http } from "@/shared/api/http";
import { assertSuccess } from "@/shared/api/assert-success";
import type {
  CheckErrorDetailDto,
  CheckErrorDetailResponseDto,
  CheckErrorsListDto,
  CheckErrorsListQuery,
  CheckErrorsListResponseDto,
  CheckErrorsSummaryDto,
  CheckErrorsSummaryQuery,
  CheckErrorsSummaryResponseDto,
} from "./types";

function compactParams<T extends Record<string, unknown>>(params: T): Partial<T> {
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(params)) {
    if (v === undefined || v === null) continue;
    if (typeof v === "string" && v.trim() === "") continue;
    out[k] = v;
  }
  return out as Partial<T>;
}

export async function getCheckErrorsSummary(
  params: CheckErrorsSummaryQuery = {},
): Promise<CheckErrorsSummaryDto> {
  const { data } = await http.get<CheckErrorsSummaryResponseDto>(
    "/api/v1/dashboard/check-errors/summary",
    { params: compactParams(params) },
  );
  return assertSuccess(data);
}

export async function getCheckErrors(
  params: CheckErrorsListQuery = {},
): Promise<CheckErrorsListDto> {
  const { data } = await http.get<CheckErrorsListResponseDto>("/api/v1/check-errors", {
    params: compactParams(params),
  });
  const payload = assertSuccess(data);
  return {
    items: payload.items,
    pagination: payload.pagination,
    total: payload.pagination.total,
  };
}

export async function getCheckErrorById(id: number): Promise<CheckErrorDetailDto> {
  const { data } = await http.get<CheckErrorDetailResponseDto>(`/api/v1/check-errors/${id}`);
  return assertSuccess(data);
}

export async function resolveCheckError(
  id: number,
  isResolved: boolean,
): Promise<CheckErrorDetailDto> {
  const { data } = await http.patch<CheckErrorDetailResponseDto>(
    `/api/v1/check-errors/${id}/resolve`,
    { is_resolved: isResolved },
  );
  return assertSuccess(data);
}
