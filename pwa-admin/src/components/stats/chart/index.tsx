"use client";

import { DateRangePicker } from "@/components/date-range-picker";
import { OUTLINE_DATE_SELECT_TRIGGER } from "@/components/pwa/pwa-outline-btn.ts";
import { ChartPeriodSelector } from "@/components/shared/chart-period";
import { ChartSelect } from "@/components/shared/chart-select";
import { ChartStateView } from "@/components/shared/chart-state-view";
import { useStatsChart } from "@/components/stats/chart/use-stats-chart.ts";
import { StatsTable } from "@/components/stats/table";
import { COLORS } from "@/lib/theme/colors.ts";
import { cn } from "@/lib/utils.ts";
import { ChevronDown } from "lucide-react";
import { STATS_CHART_CONTAINER_CONFIG, statsChartLegend } from "./constants.ts";
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";

/** Основной график страницы "Статистика" со всеми фильтрами */
export function StatsChart() {
  const {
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
  } = useStatsChart();

  return (
    <div className="flex flex-col overflow-visible">
      <div className="rounded-t-xl-14 border border-table-border flex items-center gap-2 justify-between pl-5 pr-3 h-14 dark:bg-table-header-bg">
        <div className="flex items-center gap-2">
          <ChartSelect
            value={filters.pwa_id}
            onValueChange={(value) => updateFilter("pwa_id", value)}
            placeholder="Все PWA"
            options={pwaOptions}
          />
          <ChartSelect
            value={filters.domain_id}
            onValueChange={(value) => updateFilter("domain_id", value)}
            placeholder="Домен"
            options={domainOptions}
          />
          <ChartSelect
            value={filters.tag}
            onValueChange={(value) => updateFilter("tag", value)}
            placeholder="Тег"
            options={tagOptions}
          />
        </div>
        <div className="flex items-center gap-2">
          <ChartPeriodSelector value={period} onChange={setPeriod} />

          <DateRangePicker
            value={customRange}
            resetBehavior="clear"
            placeholder="Выберите дату"
            onChange={setCustomRange}
            renderTrigger={({ open, onToggle, label }) => {
              const isCustomActive = Boolean(customRange?.from);
              return (
                <button
                  type="button"
                  onClick={onToggle}
                  className={cn(
                    OUTLINE_DATE_SELECT_TRIGGER,
                    "inline-flex items-center justify-between gap-2",
                    isCustomActive &&
                      "border-transparent bg-primary text-primary-foreground shadow-sm hover:bg-primary/90 dark:border-transparent dark:bg-primary dark:text-primary-foreground dark:hover:bg-primary/90 [&_svg]:text-primary-foreground dark:[&_svg]:text-primary-foreground",
                  )}
                  aria-label="Выберите дату"
                  aria-expanded={open}
                >
                  <span className="truncate">{label}</span>
                  <ChevronDown
                    className={cn(
                      "size-3 shrink-0 transition-transform",
                      open && "rotate-180",
                    )}
                  />
                </button>
              );
            }}
          />
        </div>
      </div>

      <div className="rounded-b-xl-14 pt-6 flex flex-col border border-table-border dark:border-t-0">
        <div className="px-6 flex items-center gap-2.5 text-sm text-foreground dark:text-1">
          {statsChartLegend.map((item) => (
            <span key={item.label} className="flex items-center gap-2">
              <span
                className="size-4 rounded-full"
                style={{ backgroundColor: item.color }}
              />
              {item.label}
            </span>
          ))}
        </div>

        <div className="pb-7.5">
          <ChartStateView
            withHint={hasFilters}
            isLoading={isLoading}
            error={error}
            className="h-[208px]"
            isEmpty={!chartModel.points.length}
          >
            <ChartContainer
              config={STATS_CHART_CONTAINER_CONFIG}
              className="aspect-auto h-[208px] w-full"
            >
              <AreaChart
                data={chartModel.points}
                margin={{
                  top: 10,
                  left: 24,
                  right: 24,
                }}
              >
                <defs>
                  <linearGradient
                    id="fillTransitions"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop
                      offset="0%"
                      stopColor={COLORS.CHART_1_GRADIENT}
                      stopOpacity={0.6}
                    />
                    <stop
                      offset="100%"
                      stopColor={
                        isDark
                          ? COLORS.CHART_GRADIENT_DARK
                          : COLORS.CHART_1_GRADIENT
                      }
                      stopOpacity={isDark ? 0.6 : 0}
                    />
                  </linearGradient>
                  <linearGradient id="fillInstalls" x1="0" y1="0" x2="0" y2="1">
                    <stop
                      offset="0%"
                      stopColor={COLORS.CHART_2_GRADIENT}
                      stopOpacity={0.6}
                    />
                    <stop
                      offset="100%"
                      stopColor={
                        isDark
                          ? COLORS.CHART_GRADIENT_DARK
                          : COLORS.CHART_2_GRADIENT
                      }
                      stopOpacity={isDark ? 0.6 : 0}
                    />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  strokeWidth={1}
                  vertical={false}
                  className="text-chart-grid"
                  stroke="currentColor"
                />
                <XAxis
                  dataKey="date"
                  tickLine={false}
                  axisLine={false}
                  tickMargin={10}
                  tick={{ className: "fill-2 text-xs" }}
                />
                <YAxis
                  tickLine={false}
                  axisLine={false}
                  width={0}
                  ticks={chartModel.yTicks}
                  domain={[0, chartModel.maxValue]}
                  tick={false}
                />
                <ChartTooltip
                  cursor={false}
                  content={
                    <ChartTooltipContent
                      indicator="dot"
                      className="font-sans"
                    />
                  }
                />
                <Area
                  dataKey="transitions"
                  type="monotone"
                  fill="url(#fillTransitions)"
                  stroke={COLORS.CHART_1}
                  strokeWidth={2}
                  dot={false}
                  isAnimationActive={false}
                />
                <Area
                  dataKey="installs"
                  type="monotone"
                  fill="url(#fillInstalls)"
                  stroke={COLORS.CHART_2}
                  strokeWidth={2}
                  dot={false}
                  isAnimationActive={false}
                />
              </AreaChart>
            </ChartContainer>
          </ChartStateView>
        </div>

        <StatsTable
          rows={chartModel.rows}
          isLoading={isLoading}
          error={error}
          filterParams={requestParams}
          hasFilters={hasFilters}
        />
      </div>
    </div>
  );
}
