import { http } from "@/shared/api/http";
import { assertSuccess } from "@/shared/api/assert-success";
import type { ApiEnvelope, ApiErrorEnvelope } from "./types";

export type BulkDeleteDomainsArgs = {
  domain_ids: number[];
  exclude?: boolean;
};

export type BulkDeleteDomainsDataDto = {
  deleted_count: number;
};

export type BulkDeleteDomainsResponseDto = ApiEnvelope<BulkDeleteDomainsDataDto> | ApiErrorEnvelope;

export async function bulkDeleteDomains(
  body: BulkDeleteDomainsArgs,
): Promise<BulkDeleteDomainsDataDto> {
  const { data } = await http.post<BulkDeleteDomainsResponseDto>(
    "/api/v1/domains/bulk-delete",
    body,
  );
  return assertSuccess(data);
}
