import { http } from "@/shared/api/http";
import { assertSuccess } from "@/shared/api/assert-success";
import type { ApiEnvelope } from "@/shared/api";
import type { AdjustApiBudgetBody, ApiUsageHourlyParams, ApiUsageHourlyPoint } from "./types";

type HourlyResponse = ApiEnvelope<ApiUsageHourlyPoint[]>;
type AdjustResponse = ApiEnvelope<{ ok: true } | Record<string, unknown>>;

const HOURLY_ENDPOINT = "/api/v1/dashboard/api-usage/hourly";
const ADJUST_ENDPOINT = "/api/v1/dashboard/api-usage/adjust";

export async function getApiUsageHourly(
  params: ApiUsageHourlyParams,
): Promise<ApiUsageHourlyPoint[]> {
  const search: Record<string, string> = {
    since: params.since,
    until: params.until,
  };
  if (params.filter) {
    search.filter = params.filter;
  }

  const { data } = await http.get<HourlyResponse>(HOURLY_ENDPOINT, { params: search });
  return assertSuccess(data);
}

export async function adjustApiBudget(body: AdjustApiBudgetBody): Promise<void> {
  const { data } = await http.post<AdjustResponse>(ADJUST_ENDPOINT, body);
  assertSuccess(data);
}
