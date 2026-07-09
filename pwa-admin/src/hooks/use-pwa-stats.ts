import * as React from "react";
import {
  formatIsoDate,
  getDateRangeForPeriod,
  getStatsTimeseries,
  type StatsDateRange,
  type StatsPeriod,
  type StatsTimeseriesPoint,
} from "@/api/stats";
import type { DateRangeValue } from "@/components/date-range-picker";
import { ApiException } from "@/lib/api/types";
import { toastError } from "@/lib/toast";

type StatsRangeSource =
  | { type: "period"; period: StatsPeriod }
  | { type: "custom"; from: string; to: string };

type UsePwaStatsResult = {
  periodActive: StatsPeriod | null;
  customRange: DateRangeValue | null;
  setPeriod: (period: StatsPeriod) => void;
  setCustomRange: (range: DateRangeValue | null) => void;
  points: StatsTimeseriesPoint[];
  loading: boolean;
  error: string | null;
};

type FetchState = {
  points: StatsTimeseriesPoint[];
  loading: boolean;
  error: string | null;
};

type FetchAction =
  | { type: "fetch_start" }
  | { type: "fetch_success"; points: StatsTimeseriesPoint[] }
  | { type: "fetch_error"; error: string };

const initialFetchState: FetchState = {
  points: [],
  loading: true,
  error: null,
};

function fetchReducer(state: FetchState, action: FetchAction): FetchState {
  switch (action.type) {
    case "fetch_start":
      return { ...state, loading: true, error: null };
    case "fetch_success":
      return { loading: false, error: null, points: action.points };
    case "fetch_error":
      return { loading: false, error: action.error, points: [] };
    default:
      return state;
  }
}

function getErrorMessage(err: unknown, fallback: string): string {
  if (err instanceof ApiException && err.error.message)
    return err.error.message;
  return fallback;
}

function resolveQueryRange(source: StatsRangeSource): StatsDateRange {
  if (source.type === "custom") {
    return { from: source.from, to: source.to };
  }
  return getDateRangeForPeriod(source.period);
}

function toCustomRange(from: Date, to: Date): StatsRangeSource {
  return {
    type: "custom",
    from: formatIsoDate(from),
    to: formatIsoDate(to),
  };
}

export function usePwaStats(pwaId: number): UsePwaStatsResult {
  const [rangeSource, setRangeSource] = React.useState<StatsRangeSource>({
    type: "period",
    period: "1y",
  });
  const [{ points, loading, error }, dispatch] = React.useReducer(
    fetchReducer,
    initialFetchState,
  );

  const periodActive =
    rangeSource.type === "period" ? rangeSource.period : null;

  const customRange: DateRangeValue | null =
    rangeSource.type === "custom"
      ? {
          from: new Date(`${rangeSource.from}T12:00:00`),
          to: new Date(`${rangeSource.to}T12:00:00`),
        }
      : null;

  const queryRange = React.useMemo(
    () => resolveQueryRange(rangeSource),
    [rangeSource],
  );

  const setPeriod = React.useCallback((period: StatsPeriod) => {
    setRangeSource({ type: "period", period });
  }, []);

  const setCustomRange = React.useCallback((range: DateRangeValue | null) => {
    if (!range?.from) {
      setRangeSource({ type: "period", period: "1y" });
      return;
    }
    const to = range.to ?? range.from;
    setRangeSource(toCustomRange(range.from, to));
  }, []);

  React.useEffect(() => {
    const controller = new AbortController();
    const params = { pwa_id: pwaId, ...queryRange };

    dispatch({ type: "fetch_start" });

    getStatsTimeseries(params, controller.signal)
      .then((timeseries) => {
        if (controller.signal.aborted) return;
        dispatch({
          type: "fetch_success",
          points: Array.isArray(timeseries.points) ? timeseries.points : [],
        });
      })
      .catch((err: unknown) => {
        if (controller.signal.aborted) return;
        const fallback = "Не удалось загрузить статистику";
        toastError(err, fallback);
        dispatch({
          type: "fetch_error",
          error: getErrorMessage(err, fallback),
        });
      });

    return () => controller.abort();
  }, [pwaId, queryRange.from, queryRange.to]);

  return {
    periodActive,
    customRange,
    setPeriod,
    setCustomRange,
    points,
    loading,
    error,
  };
}
