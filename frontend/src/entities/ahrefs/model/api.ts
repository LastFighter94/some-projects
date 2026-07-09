import { http } from "@/shared/api/http";
import { assertSuccess } from "@/shared/api/assert-success";
import type { AhrefsFetchBodyDto, AhrefsFetchResponseDto, AhrefsFetchResultDto } from "./types";

export async function postAhrefsFetch(body: AhrefsFetchBodyDto): Promise<AhrefsFetchResultDto> {
  const { data } = await http.post<AhrefsFetchResponseDto>("/api/v1/domains/ahrefs/fetch", body);
  return assertSuccess(data);
}
