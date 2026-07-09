import { http } from "@/shared/api/http";
import { assertSuccess } from "@/shared/api/assert-success";

import type {
  DomainUploadDetail,
  DomainUploadDetailResponseDto,
  DomainUploadIntersectionsDto,
  DomainUploadIntersectionsQuery,
  DomainUploadItemsDto,
  DomainUploadItemsQuery,
  DomainUploadItemsResponseDto,
  DomainUploadStatus,
  DomainUploadStatusResponseDto,
  DomainUploadsListDto,
  DomainUploadsListQuery,
  DomainUploadsListResponseDto,
} from "./types";

export const INTERSECTIONS_PAGE_SIZE = 20;

function compactParams<T extends Record<string, unknown>>(params: T): Partial<T> {
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(params)) {
    if (v === undefined || v === null) continue;
    if (typeof v === "string" && v.trim() === "") continue;
    out[k] = v;
  }
  return out as Partial<T>;
}

export async function getDomainUploads(
  params: DomainUploadsListQuery = {},
): Promise<DomainUploadsListDto> {
  const { data } = await http.get<DomainUploadsListResponseDto>("/api/v1/domain-uploads", {
    params: compactParams(params),
  });
  const payload = assertSuccess(data);
  return {
    items: payload.items,
    pagination: payload.pagination,
    total: payload.pagination.total,
  };
}

export async function getDomainUpload(id: number): Promise<DomainUploadDetail> {
  const { data } = await http.get<DomainUploadDetailResponseDto>(`/api/v1/domain-uploads/${id}`);
  return assertSuccess(data);
}

export async function getDomainUploadItems(
  id: number,
  params: DomainUploadItemsQuery = {},
): Promise<DomainUploadItemsDto> {
  const { data } = await http.get<DomainUploadItemsResponseDto>(
    `/api/v1/domain-uploads/${id}/items`,
    { params: compactParams(params) },
  );
  const payload = assertSuccess(data);
  return {
    items: payload.items,
    pagination: payload.pagination,
    total: payload.pagination.total,
  };
}

/**
 * Просмотр пересечений с базой. Бьёт в ту же ручку GET /{id}, но с параметрами
 * просмотра — бэкенд фильтрует/режет report.intersections на сервере и
 * возвращает intersections_pagination. page/limit передаём всегда, чтобы
 * включить серверный режим просмотра (иначе вернётся весь отчёт целиком).
 */
export async function getDomainUploadIntersections(
  id: number,
  params: DomainUploadIntersectionsQuery = {},
): Promise<DomainUploadIntersectionsDto> {
  const page = params.page ?? 1;
  const limit = params.limit ?? INTERSECTIONS_PAGE_SIZE;
  const { data } = await http.get<DomainUploadDetailResponseDto>(`/api/v1/domain-uploads/${id}`, {
    params: compactParams({
      page,
      limit,
      search: params.search,
      status: params.status,
      for_sale: params.for_sale,
      found_on_auction: params.found_on_auction,
    }),
  });
  const payload = assertSuccess(data);
  const pagination = payload.intersections_pagination;
  return {
    items: payload.report?.intersections ?? [],
    page: pagination?.page ?? page,
    limit: pagination?.limit ?? limit,
    total: pagination?.total ?? payload.report?.intersections_count ?? 0,
  };
}

export async function getDomainUploadStatus(id: number): Promise<DomainUploadStatus> {
  const { data } = await http.get<DomainUploadStatusResponseDto>(
    `/api/v1/domain-uploads/${id}/status`,
  );
  return assertSuccess(data);
}
