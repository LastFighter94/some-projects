import { assertSuccess } from "@/shared/api/assert-success";
import { http } from "@/shared/api/http";

import type {
  BulkCreateDictionaryBodyDto,
  BulkCreateDictionaryDataDto,
  BulkCreateDictionaryResponseDto,
  DictionariesListDataDto,
  DictionariesListQuery,
  DictionariesListResponseDto,
  DictionaryItemDto,
  DictionaryType,
  DeleteDictionaryResponseDto,
  ToggleDictionaryTypeDataDto,
  ToggleDictionaryTypeResponseDto,
} from "./types";

const PAGE_LIMIT = 1000;

export async function getDictionaries(
  params: DictionariesListQuery,
): Promise<DictionariesListDataDto> {
  const { data } = await http.get<DictionariesListResponseDto>("/api/v1/dictionaries", { params });
  return assertSuccess(data);
}

export async function getAllDictionariesByType(type: DictionaryType): Promise<DictionaryItemDto[]> {
  const items: DictionaryItemDto[] = [];
  let offset = 0;

  while (true) {
    const page = await getDictionaries({ type, limit: PAGE_LIMIT, offset });

    items.push(...(page.items ?? []));

    offset += page.limit;
    if (offset >= page.total || !page.items.length) {
      break;
    }
  }

  return items;
}

export async function deleteDictionary(id: number): Promise<void> {
  const { data } = await http.delete<DeleteDictionaryResponseDto>(`/api/v1/dictionaries/${id}`);
  assertSuccess(data);
}

export async function createDictionaryBulk(
  body: BulkCreateDictionaryBodyDto,
): Promise<BulkCreateDictionaryDataDto> {
  const { data } = await http.post<BulkCreateDictionaryResponseDto>(
    "/api/v1/dictionaries/bulk",
    body,
  );
  return assertSuccess(data);
}

export async function enableDictionaryType(
  type: DictionaryType,
): Promise<ToggleDictionaryTypeDataDto> {
  const { data } = await http.post<ToggleDictionaryTypeResponseDto>(
    `/api/v1/dictionaries/type/${encodeURIComponent(type)}/enable`,
  );
  return assertSuccess(data);
}

export async function disableDictionaryType(
  type: DictionaryType,
): Promise<ToggleDictionaryTypeDataDto> {
  const { data } = await http.post<ToggleDictionaryTypeResponseDto>(
    `/api/v1/dictionaries/type/${encodeURIComponent(type)}/disable`,
  );
  return assertSuccess(data);
}
