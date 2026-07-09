import { useCallback, useMemo } from "react";
import { useSearchParams } from "react-router-dom";

import type { DomainUploadItemsQuery } from "@/entities/domain-upload";

export const ITEMS_PAGE_SIZE = 10;

const STR_KEYS = ["status", "domain"] as const;
type StrKey = (typeof STR_KEYS)[number];

const NUM_KEYS = ["file_id"] as const;
type NumKey = (typeof NUM_KEYS)[number];

export type UploadItemsParams = {
  status?: string;
  domain?: string;
  file_id?: number;
  page: number;
};

export type UploadItemsParamsPatch = Partial<Omit<UploadItemsParams, "page">> & {
  page?: number;
};

function parseNumber(v: string | null): number | undefined {
  if (v == null || v === "") return undefined;
  const n = Number(v);
  return Number.isFinite(n) ? n : undefined;
}

export function readParams(sp: URLSearchParams): UploadItemsParams {
  const out: UploadItemsParams = {
    page: Math.max(1, parseNumber(sp.get("page")) ?? 1),
  };
  for (const key of STR_KEYS) {
    const v = sp.get(key);
    if (v != null && v !== "") (out as Record<StrKey, string>)[key] = v;
  }
  for (const key of NUM_KEYS) {
    const v = parseNumber(sp.get(key));
    if (v != null) (out as Record<NumKey, number>)[key] = v;
  }
  return out;
}

function writePatch(sp: URLSearchParams, patch: UploadItemsParamsPatch): URLSearchParams {
  const next = new URLSearchParams(sp);

  const upsert = (key: string, value: unknown) => {
    if (value === undefined) return;
    if (value === null || value === "") {
      next.delete(key);
      return;
    }
    next.set(key, String(value));
  };

  for (const key of STR_KEYS) {
    if (key in patch) upsert(key, patch[key]);
  }
  for (const key of NUM_KEYS) {
    if (key in patch) upsert(key, patch[key]);
  }
  if ("page" in patch) {
    const p = patch.page;
    if (p == null || p <= 1) next.delete("page");
    else next.set("page", String(p));
  }
  return next;
}

export function useUploadItemsParams() {
  const [searchParams, setSearchParams] = useSearchParams();

  const params = useMemo(() => readParams(searchParams), [searchParams]);

  const updateParams = useCallback(
    (patch: UploadItemsParamsPatch, options?: { replace?: boolean }) => {
      setSearchParams((prev) => writePatch(prev, patch), {
        replace: options?.replace ?? false,
      });
    },
    [setSearchParams],
  );

  const setPage = useCallback(
    (page: number) => updateParams({ page }, { replace: false }),
    [updateParams],
  );

  const applyFilters = useCallback(
    (patch: UploadItemsParamsPatch) => {
      updateParams({ ...patch, page: 1 });
    },
    [updateParams],
  );

  const resetFilters = useCallback(() => {
    setSearchParams(new URLSearchParams());
  }, [setSearchParams]);

  const itemsQuery = useMemo<DomainUploadItemsQuery>(() => {
    const q: DomainUploadItemsQuery = {
      page: params.page,
      limit: ITEMS_PAGE_SIZE,
    };
    if (params.status) q.status = params.status;
    if (params.domain) q.domain = params.domain;
    if (params.file_id != null) q.file_id = params.file_id;
    return q;
  }, [params]);

  return {
    params,
    itemsQuery,
    setPage,
    applyFilters,
    resetFilters,
    updateParams,
  };
}
