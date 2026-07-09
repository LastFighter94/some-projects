import { useEffect } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";

import {
  getDomainUpload,
  getDomainUploadIntersections,
  getDomainUploadItems,
  getDomainUploadStatus,
  getDomainUploads,
  type DomainUploadDetail,
  type DomainUploadIntersectionsDto,
  type DomainUploadIntersectionsQuery,
  type DomainUploadItemsDto,
  type DomainUploadItemsQuery,
  type DomainUploadStatus,
  type DomainUploadsListDto,
  type DomainUploadsListQuery,
} from "@/entities/domain-upload";

export const domainUploadsKeys = {
  all: ["domain-uploads"] as const,
  list: (params: DomainUploadsListQuery) => ["domain-uploads", "list", params] as const,
  detail: (id: number | null | undefined) => ["domain-uploads", "detail", id] as const,
  items: (id: number | null | undefined, params: DomainUploadItemsQuery) =>
    ["domain-uploads", "items", id, params] as const,
  intersections: (id: number | null | undefined, params: DomainUploadIntersectionsQuery) =>
    ["domain-uploads", "intersections", id, params] as const,
  status: (id: number | null | undefined) => ["domain-uploads", "status", id] as const,
};

type ListQueryOptions = {
  staleTime?: number;
  enabled?: boolean;
};

export function useDomainUploadsListQuery(
  params: DomainUploadsListQuery = {},
  options: ListQueryOptions = {},
) {
  return useQuery<DomainUploadsListDto>({
    queryKey: domainUploadsKeys.list(params),
    queryFn: () => getDomainUploads(params),
    staleTime: options.staleTime ?? 10_000,
    enabled: options.enabled ?? true,
  });
}

type DetailQueryOptions = {
  staleTime?: number;
  enabled?: boolean;
};

export function useDomainUploadDetailQuery(
  id: number | null | undefined,
  options: DetailQueryOptions = {},
) {
  return useQuery<DomainUploadDetail>({
    queryKey: domainUploadsKeys.detail(id),
    queryFn: () => getDomainUpload(id as number),
    enabled: (options.enabled ?? true) && id != null,
    staleTime: options.staleTime ?? 5_000,
  });
}

type ItemsQueryOptions = {
  staleTime?: number;
  enabled?: boolean;
};

export function useDomainUploadItemsQuery(
  id: number | null | undefined,
  params: DomainUploadItemsQuery = {},
  options: ItemsQueryOptions = {},
) {
  return useQuery<DomainUploadItemsDto>({
    queryKey: domainUploadsKeys.items(id, params),
    queryFn: () => getDomainUploadItems(id as number, params),
    enabled: (options.enabled ?? true) && id != null,
    staleTime: options.staleTime ?? 10_000,
  });
}

export function useDomainUploadIntersectionsQuery(
  id: number | null | undefined,
  params: DomainUploadIntersectionsQuery = {},
  options: ItemsQueryOptions = {},
) {
  return useQuery<DomainUploadIntersectionsDto>({
    queryKey: domainUploadsKeys.intersections(id, params),
    queryFn: () => getDomainUploadIntersections(id as number, params),
    enabled: (options.enabled ?? true) && id != null,
    staleTime: options.staleTime ?? 10_000,
  });
}

/**
 * Polling статуса async-загрузки. Опрашивает каждые 2.5s пока `status === "processing"`,
 * после перехода в `completed` / `failed` инвалидирует detail-запрос, чтобы подтянуть
 * полный отчёт.
 *
 * См. §8 спеки.
 */
export function useDomainUploadStatusPolling(
  id: number | null | undefined,
  options: { enabled?: boolean; intervalMs?: number } = {},
) {
  const qc = useQueryClient();
  const enabled = (options.enabled ?? true) && id != null;
  const intervalMs = options.intervalMs ?? 2500;

  const query = useQuery<DomainUploadStatus>({
    queryKey: domainUploadsKeys.status(id),
    queryFn: () => getDomainUploadStatus(id as number),
    enabled,
    refetchInterval: (q) => {
      const data = q.state.data as DomainUploadStatus | undefined;
      if (!data) return intervalMs;
      return data.status === "processing" ? intervalMs : false;
    },
    refetchIntervalInBackground: false,
    staleTime: 0,
  });

  const status = query.data?.status;

  useEffect(() => {
    if (id == null) return;
    if (status === "completed" || status === "failed") {
      void qc.invalidateQueries({ queryKey: domainUploadsKeys.detail(id) });
      void qc.invalidateQueries({ queryKey: ["domain-uploads", "list"] });
    }
  }, [status, id, qc]);

  return query;
}
