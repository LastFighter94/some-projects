import { useCallback, useMemo } from "react";
import { useSearchParams } from "react-router-dom";

import type { CheckErrorsListQuery } from "@/entities/check-error";

export const PAGE_SIZE = 50;

const STR_KEYS = ["from", "to", "check_type", "error_type", "source", "domain"] as const;
type StrKey = (typeof STR_KEYS)[number];

const NUM_KEYS = ["domain_id", "http_status"] as const;
type NumKey = (typeof NUM_KEYS)[number];

export type CheckErrorsParams = {
  from?: string;
  to?: string;
  check_type?: string;
  error_type?: string;
  source?: string;
  domain?: string;
  domain_id?: number;
  http_status?: number;
  is_resolved?: boolean;
  page: number;
  id: number | null;
};

export type CheckErrorsParamsPatch = Partial<Omit<CheckErrorsParams, "page" | "id">> & {
  page?: number;
  id?: number | null;
};

function parseNumber(v: string | null): number | undefined {
  if (v == null || v === "") return undefined;
  const n = Number(v);
  return Number.isFinite(n) ? n : undefined;
}

/**
 * Tri-state из URL:
 *  - параметр отсутствует → false (default — только нерезолвленные, см. §6 спеки)
 *  - "true" → true
 *  - "false" → false
 *  - "any" → undefined (показать все)
 */
function parseIsResolved(v: string | null): boolean | undefined {
  if (v === "true") return true;
  if (v === "false") return false;
  if (v === "any") return undefined;
  return false;
}

function parseId(v: string | null): number | null {
  const n = parseNumber(v);
  return typeof n === "number" ? n : null;
}

export function readParams(sp: URLSearchParams): CheckErrorsParams {
  const out: CheckErrorsParams = {
    page: Math.max(1, parseNumber(sp.get("page")) ?? 1),
    id: parseId(sp.get("id")),
    is_resolved: parseIsResolved(sp.get("is_resolved")),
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

function writePatch(sp: URLSearchParams, patch: CheckErrorsParamsPatch): URLSearchParams {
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
  if ("is_resolved" in patch) {
    const v = patch.is_resolved;
    if (v === false) {
      // false — это дефолт, не засоряем URL
      next.delete("is_resolved");
    } else if (v === true) {
      next.set("is_resolved", "true");
    } else {
      // undefined → явный "any"
      next.set("is_resolved", "any");
    }
  }
  if ("page" in patch) {
    const p = patch.page;
    if (p == null || p <= 1) next.delete("page");
    else next.set("page", String(p));
  }
  if ("id" in patch) {
    const id = patch.id;
    if (id == null) next.delete("id");
    else next.set("id", String(id));
  }
  return next;
}

export function useCheckErrorsParams() {
  const [searchParams, setSearchParams] = useSearchParams();

  const params = useMemo(() => readParams(searchParams), [searchParams]);

  const updateParams = useCallback(
    (patch: CheckErrorsParamsPatch, options?: { replace?: boolean }) => {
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

  const setId = useCallback(
    (id: number | null) => updateParams({ id }, { replace: false }),
    [updateParams],
  );

  /**
   * Применить фильтры — сбрасывает страницу на 1, чтобы пользователь видел
   * актуальную выборку с её начала.
   */
  const applyFilters = useCallback(
    (patch: CheckErrorsParamsPatch) => {
      updateParams({ ...patch, page: 1 });
    },
    [updateParams],
  );

  const resetFilters = useCallback(() => {
    setSearchParams((prev) => {
      // Сохраняем только id, чтобы не закрывать открытый drawer.
      const next = new URLSearchParams();
      const id = prev.get("id");
      if (id) next.set("id", id);
      return next;
    });
  }, [setSearchParams]);

  /** Готовый payload для запроса списка ошибок. */
  const listQuery = useMemo<CheckErrorsListQuery>(() => {
    const q: CheckErrorsListQuery = {
      page: params.page,
      limit: PAGE_SIZE,
    };
    if (params.from) q.from = params.from;
    if (params.to) q.to = params.to;
    if (params.check_type) q.check_type = params.check_type;
    if (params.error_type) q.error_type = params.error_type;
    if (params.source) q.source = params.source;
    if (params.domain) q.domain = params.domain;
    if (params.domain_id != null) q.domain_id = params.domain_id;
    if (params.http_status != null) q.http_status = params.http_status;
    if (params.is_resolved !== undefined) q.is_resolved = params.is_resolved;
    return q;
  }, [params]);

  /** Параметры summary без пагинации/id/status. */
  const summaryQuery = useMemo(() => {
    const q: {
      from?: string;
      to?: string;
      check_type?: string;
      error_type?: string;
      source?: string;
    } = {};
    if (params.from) q.from = params.from;
    if (params.to) q.to = params.to;
    if (params.check_type) q.check_type = params.check_type;
    if (params.error_type) q.error_type = params.error_type;
    if (params.source) q.source = params.source;
    return q;
  }, [params]);

  return {
    params,
    listQuery,
    summaryQuery,
    setPage,
    setId,
    applyFilters,
    resetFilters,
    updateParams,
  };
}
