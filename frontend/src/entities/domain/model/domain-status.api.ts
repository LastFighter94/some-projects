import { http } from "@/shared/api/http";
import { assertSuccess } from "@/shared/api/assert-success";
import type { ApiEnvelope, ApiErrorEnvelope, DomainStatus } from "./types";

export type ManualTargetStatus = "blacklist" | "filtering" | "monitoring";

export type ChangeDomainStatusArgs = {
  target_status: ManualTargetStatus;
  user_id?: number;
};

export type ChangeDomainStatusDataDto = {
  domain_id: number;
  previous_status: DomainStatus;
  new_status: DomainStatus;
};

export type ChangeDomainStatusResponseDto =
  | ApiEnvelope<ChangeDomainStatusDataDto>
  | ApiErrorEnvelope;

export async function changeDomainStatus(
  domainId: number,
  args: ChangeDomainStatusArgs,
): Promise<ChangeDomainStatusDataDto> {
  const { data } = await http.post<ChangeDomainStatusResponseDto>(
    `/api/v1/domains/${domainId}/status`,
    args,
  );
  return assertSuccess(data);
}
