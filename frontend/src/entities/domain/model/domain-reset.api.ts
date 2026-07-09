import { http } from "@/shared/api/http";
import { assertSuccess } from "@/shared/api/assert-success";

export type ResetDomainsArgs = {
  domain_ids: number[];
  exclude?: boolean;
};

export type ResetDomainsDataDto = {
  reset_count: number;
  skipped_count: number;
  skipped_ids?: number[];
  errors: string[];
};

type ResetDomainsSuccessDto = {
  success: true;
  data: ResetDomainsDataDto;
};

type ResetDomainsErrorDto = {
  success: false;
  error: string;
};

export type ResetDomainsResponseDto = ResetDomainsSuccessDto | ResetDomainsErrorDto;

export async function resetDomains(args: ResetDomainsArgs): Promise<ResetDomainsDataDto> {
  const { data } = await http.post<ResetDomainsResponseDto>("/api/v1/domains/reset-status", args);

  return assertSuccess(data);
}
