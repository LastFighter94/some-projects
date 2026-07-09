import { useCallback, useMemo } from "react";
import { useSearchParams } from "react-router-dom";

import type { DomainUploadsListQuery } from "@/entities/domain-upload";

export const PAGE_SIZE = 10;

const STR_KEYS = ["status", "date_from", "date_to", "filename"] as const;
type StrKey = (typeof STR_KEYS)[number];

const NUM_KEYS = ["user_id", "team_id"] as const;
type NumKey = (typeof NUM_KEYS)[number];

export type UploadHistoryParams = {
  status?: string;
  date_from?: string;
  date_to?: string;
  filename?: string;
  user_id?: number;
  team_id?: number;
  page: number;
};

export type UploadHistoryParamsPatch = Partial<Omit<UploadHistoryParams, "page">> & {
  page?: number;
};

function parseNumber(v: string | null): number | undefined {
  if (v == null || v === "") return undefined;
  const n = Number(v);
  return Number.isFinite(n) ? n : undefined;
}

export function readParams(sp: URLSearchParams): UploadHistoryParams {
  const out: UploadHistoryParams = {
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

function writePatch(sp: URLSearchParams, patch: UploadHistoryParamsPatch): URLSearchParams {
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

export function useUploadHistoryParams() {
  const [searchParams, setSearchParams] = useSearchParams();

  const params = useMemo(() => readParams(searchParams), [searchParams]);

  const updateParams = useCallback(
    (patch: UploadHistoryParamsPatch, options?: { replace?: boolean }) => {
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
    (patch: UploadHistoryParamsPatch) => {
      updateParams({ ...patch, page: 1 });
    },
    [updateParams],
  );

  const resetFilters = useCallback(() => {
    setSearchParams(new URLSearchParams());
  }, [setSearchParams]);

  const listQuery = useMemo<DomainUploadsListQuery>(() => {
    const q: DomainUploadsListQuery = {
      page: params.page,
      limit: PAGE_SIZE,
    };
    if (params.status) q.status = params.status;
    if (params.date_from) q.date_from = params.date_from;
    if (params.date_to) q.date_to = params.date_to;
    if (params.filename) q.filename = params.filename;
    if (params.user_id != null) q.user_id = params.user_id;
    if (params.team_id != null) q.team_id = params.team_id;
    return q;
  }, [params]);

  return {
    params,
    listQuery,
    setPage,
    applyFilters,
    resetFilters,
    updateParams,
  };
}
