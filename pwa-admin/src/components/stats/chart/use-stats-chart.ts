"use client";

import { getDomainsModel } from "@/api/domains/index.ts";
import { getPwasModels } from "@/api/pwas.ts";
import { getStatsChartModel } from "@/api/stats/index.ts";
import { EMPTY_STATS_CHART_MODEL } from "@/api/stats/models/stats-chart.model.ts";
import type { StatsChartModel } from "@/api/stats/models/stats-chart.model.ts";
import type { StatsChartParams } from "@/api/stats/types.ts";
import { getTagsModel } from "@/api/tags";
import type { DateRangeValue } from "@/components/date-range-picker";
import type { StatsChartFilters, StatsChartPeriodConfigType } from "./types.ts";
import apiUtils from "@/lib/api/utils.ts";
import { PeriodValue } from "@/lib/constants/period.ts";
import type { SelectOption } from "@/lib/types/forms.ts";
import { dateUtils } from "@/lib/utils/date.ts";
import { useTheme } from "next-themes";
import { useCallback, useEffect, useMemo, useState } from "react";
import { STATS_CHART_PERIOD_CONFIG } from "./constants.ts";

const defaultPeriod = PeriodValue.YEAR;

/** График с заголовком, фильтром по периоду и краткой легендой */
export function useStatsChart() {
  const { theme } = useTheme();
  const isDark: boolean = theme === "dark";

  const [period, setPeriod] = useState<PeriodValue>(defaultPeriod);
  const [pwaOptions, setPwaOptions] = useState<SelectOption[]>([]);
  const [domainOptions, setDomainOptions] = useState<SelectOption[]>([]);
  const [tagOptions, setTagOptions] = useState<SelectOption[]>([]);

  /** Набор точек для построения графика */
  const [chartModel, setChartModel] = useState<StatsChartModel>(
    EMPTY_STATS_CHART_MODEL,
  );

  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const [filters, setFilters] = useState<StatsChartFilters>({
    domain_id: "",
    pwa_id: "",
    tag: "",
    from: "",
    to: "",
  });

  const customRange: DateRangeValue | null =
    useMemo<DateRangeValue | null>(() => {
      if (period !== PeriodValue.NONE || !filters.from || !filters.to) {
        return null;
      }

      return {
        from: new Date(filters.from),
        to: new Date(filters.to),
      };
    }, [period, filters.from, filters.to]);

  function updateFilter<K extends keyof StatsChartFilters>(
    key: K,
    value: StatsChartFilters[K],
  ) {
    setFilters((prev) => ({
      ...prev,
      [key]: value,
    }));
  }

  const setCustomRange = useCallback((range: DateRangeValue | null) => {
    /** Если не выбрали никакой даты, сбрасываем период на стандартный */
    if (!range?.from) {
      setPeriod(defaultPeriod);
      return;
    }

    setFilters((prev) => ({
      ...prev,
      from: dateUtils.formatDate(range.from as Date),
      to: dateUtils.formatDate((range.to ?? range.from) as Date),
    }));
    setPeriod(PeriodValue.NONE);
  }, []);

  const periodData = useMemo(() => {
    if (period === PeriodValue.NONE && filters.from && filters.to) {
      const [interval, tickXParams] = dateUtils.getChartDateConfig(
        filters.from,
        filters.to,
      );

      return {
        value: period,
        interval,
        label: "",
        tickXParams,
      } as StatsChartPeriodConfigType;
    } else {
      return STATS_CHART_PERIOD_CONFIG.find((item) => item.value === period)!;
    }
  }, [period, filters.from, filters.to]);

  const requestParams = useMemo<StatsChartParams>(() => {
    if (period === PeriodValue.NONE) {
      return {
        ...filters,
        interval: "day",
      };
    }

    const range = dateUtils.getRange(period);

    return {
      ...filters,
      ...range,
      interval: periodData.interval,
    };
  }, [filters, period, periodData]);

  const hasFilters = useMemo<boolean>(() => {
    return !!(
      requestParams.pwa_id ||
      requestParams.domain_id ||
      requestParams.tag ||
      period !== defaultPeriod
    );
  }, [requestParams, period]);

  /** Получаем отфильтрованные данные */
  useEffect(() => {
    const controller = new AbortController();

    void apiUtils.call(
      async () => {
        const responseChartModel = await getStatsChartModel(
          requestParams,
          controller.signal,
          periodData.tickXParams,
        );
        if (!controller.signal.aborted) setChartModel(responseChartModel);
      },
      {
        errorText: `Не удалось загрузить график`,
        setIsLoading,
        setError,
      },
    );

    return () => controller.abort();
  }, [requestParams, periodData.tickXParams]);

  /** Получить данные для фильтров */
  useEffect(() => {
    const controller = new AbortController();

    void apiUtils.call(
      async () => {
        const [pwasModels, domainsModel, tagsModel] = await Promise.all([
          getPwasModels({ per_page: 999 }, controller.signal),
          getDomainsModel({ per_page: 999 }, controller.signal),
          getTagsModel(controller.signal),
        ]);

        setPwaOptions(pwasModels.map((item) => item.option));

        setDomainOptions(domainsModel.options);

        setTagOptions(tagsModel.options);
      },
      {
        errorText: `Не удалось загрузить данные для фильтров`,
        withAlertError: true,
      },
    );

    return () => controller.abort();
  }, []);

  return {
    pwaOptions,
    domainOptions,
    tagOptions,
    filters,
    updateFilter,
    period,
    setPeriod,
    customRange,
    setCustomRange,
    chartModel,
    isDark,
    requestParams,
    hasFilters,
    isLoading,
    error,
  };
}
