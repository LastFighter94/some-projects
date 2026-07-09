import { useEffect, useRef } from "react";
import { useQueryClient } from "@tanstack/react-query";

import {
  useDomainDetailsStore,
  type DomainDetailsRefreshResult,
} from "@/entities/domain/model/domain-details.store";
import { useNotifyStore } from "@/shared/model/notify.store";

const DEFAULT_INTERVAL_MS = 5_000;

type MonitoringCheckKey = "whois" | "ns" | "http" | "forsale";

const MONITORING_CHECK_LABELS: Record<MonitoringCheckKey, string> = {
  whois: "WHOIS",
  ns: "NS",
  http: "HTTP",
  forsale: "For sale",
};

const MONITORING_CHECK_KEYS: MonitoringCheckKey[] = ["whois", "ns", "http", "forsale"];

function diffMonitoringSchedule({ prev, next }: DomainDetailsRefreshResult): MonitoringCheckKey[] {
  const prevSchedule = prev?.monitoring_schedule ?? null;
  const nextSchedule = next.monitoring_schedule ?? null;
  if (!nextSchedule) return [];

  const changed: MonitoringCheckKey[] = [];
  for (const key of MONITORING_CHECK_KEYS) {
    const field = `${key}_last_check` as const;
    const prevValue = prevSchedule?.[field] ?? null;
    const nextValue = nextSchedule[field] ?? null;
    if (prevValue !== nextValue && nextValue) {
      changed.push(key);
    }
  }
  return changed;
}

function getLatestFilterResultCreatedAt(
  details: DomainDetailsRefreshResult["next"] | null,
): string | null {
  const results = details?.filter_results;
  if (!results || results.length === 0) return null;
  let latest: string | null = null;
  for (const r of results) {
    const created = r.created_at;
    if (created && (!latest || created > latest)) {
      latest = created;
    }
  }
  return latest;
}

function hasNewFilterResults({ prev, next }: DomainDetailsRefreshResult): boolean {
  const prevCount = prev?.filter_results?.length ?? 0;
  const nextCount = next.filter_results?.length ?? 0;
  if (nextCount !== prevCount) return true;

  const prevLatest = getLatestFilterResultCreatedAt(prev);
  const nextLatest = getLatestFilterResultCreatedAt(next);
  if (prevLatest !== nextLatest) return true;

  return false;
}

function buildNotifyMessage(result: DomainDetailsRefreshResult): string | null {
  const changedChecks = diffMonitoringSchedule(result);
  const filterResultsChanged = hasNewFilterResults(result);

  if (changedChecks.length === 0 && !filterResultsChanged) {
    return null;
  }

  if (changedChecks.length > 0) {
    const labels = changedChecks.map((k) => MONITORING_CHECK_LABELS[k]).join(", ");
    return `Updated: ${labels}`;
  }

  return "New check results available";
}

export function useDomainDetailsAutoRefresh(
  domainId: number | null,
  intervalMs: number = DEFAULT_INTERVAL_MS,
) {
  const queryClient = useQueryClient();
  const inFlightRef = useRef(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (!domainId || !Number.isFinite(domainId)) return;

    let cancelled = false;

    const stopTimer = () => {
      if (timerRef.current !== null) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };

    const tick = async () => {
      if (cancelled) return;
      if (inFlightRef.current) return;
      if (typeof document !== "undefined" && document.hidden) return;
      if (useDomainDetailsStore.getState().selectedId !== domainId) return;

      inFlightRef.current = true;
      try {
        const result = await useDomainDetailsStore.getState().refresh();
        void queryClient.invalidateQueries({ queryKey: ["domain-filter-results", domainId] });
        void queryClient.invalidateQueries({ queryKey: ["domain-history", domainId] });

        if (cancelled || !result) return;
        if (useDomainDetailsStore.getState().selectedId !== domainId) return;

        const message = buildNotifyMessage(result);
        if (message) {
          useNotifyStore.getState().show({
            type: "success",
            title: "Domain data updated",
            message,
          });
        }
      } finally {
        inFlightRef.current = false;
      }
    };

    const startTimer = () => {
      if (timerRef.current !== null) return;
      timerRef.current = setInterval(() => {
        void tick();
      }, intervalMs);
    };

    const handleVisibilityChange = () => {
      if (typeof document === "undefined") return;
      if (document.hidden) {
        stopTimer();
      } else {
        startTimer();
        void tick();
      }
    };

    if (typeof document === "undefined" || !document.hidden) {
      startTimer();
    }
    if (typeof document !== "undefined") {
      document.addEventListener("visibilitychange", handleVisibilityChange);
    }

    return () => {
      cancelled = true;
      stopTimer();
      if (typeof document !== "undefined") {
        document.removeEventListener("visibilitychange", handleVisibilityChange);
      }
    };
  }, [domainId, intervalMs, queryClient]);
}
