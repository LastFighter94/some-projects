import { http } from "@/shared/api/http";
import { assertSuccess } from "@/shared/api/assert-success";
import type {
  PipelineConfigDataDto,
  PipelineConfigResponseDto,
  UpdatePipelineFilterBodyDto,
  UpdatePipelineFilterResponseDto,
  PipelineFilterDto,
  FilterOverrideDto,
  CreateFilterOverrideBodyDto,
  UpdateFilterOverrideBodyDto,
} from "./types";
import type { ApiEnvelope } from "@/shared/api";

export async function getPipelineConfig(): Promise<PipelineConfigDataDto> {
  const { data } = await http.get<PipelineConfigResponseDto>("/api/v1/pipeline/config");
  return assertSuccess(data);
}

export async function updatePipelineFilter(
  filterId: string,
  body: UpdatePipelineFilterBodyDto,
): Promise<PipelineFilterDto> {
  const { data } = await http.put<UpdatePipelineFilterResponseDto>(
    `/api/v1/pipeline/config/${encodeURIComponent(filterId)}`,
    body,
  );
  return assertSuccess(data);
}

// Filter Overrides
const overridesBase = (filterName: string) =>
  `/api/v1/pipeline/config/${encodeURIComponent(filterName)}/overrides`;

export async function getFilterOverrides(filterName: string): Promise<FilterOverrideDto[]> {
  const { data } = await http.get<ApiEnvelope<{ data: FilterOverrideDto[] }>>(
    overridesBase(filterName),
  );
  const result = assertSuccess(data);
  return result.data ?? [];
}

export async function createFilterOverride(
  filterName: string,
  body: CreateFilterOverrideBodyDto,
): Promise<FilterOverrideDto> {
  const { data } = await http.post<ApiEnvelope<FilterOverrideDto>>(overridesBase(filterName), body);
  return assertSuccess(data);
}

export async function updateFilterOverride(
  filterName: string,
  overrideId: number,
  body: UpdateFilterOverrideBodyDto,
): Promise<FilterOverrideDto> {
  const { data } = await http.put<ApiEnvelope<FilterOverrideDto>>(
    `${overridesBase(filterName)}/${overrideId}`,
    body,
  );
  return assertSuccess(data);
}

export async function deleteFilterOverride(filterName: string, overrideId: number): Promise<void> {
  await http.delete(`${overridesBase(filterName)}/${overrideId}`);
}

export async function enableFilterOverride(filterName: string, overrideId: number): Promise<void> {
  await http.post(`${overridesBase(filterName)}/${overrideId}/enable`);
}

export async function disableFilterOverride(filterName: string, overrideId: number): Promise<void> {
  await http.post(`${overridesBase(filterName)}/${overrideId}/disable`);
}
