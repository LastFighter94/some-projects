"use client";

import { useDashboardChart } from "@/components/dashboard/chart/use-dashboard-chart.ts";
import { ChartPeriodSelector } from "@/components/shared/chart-period";
import { PeriodValue } from "@/lib/constants/period.ts";
import { COLORS } from "@/lib/theme/colors.ts";
import {
  DASHBOARD_CHART_CONTAINER_CONFIG,
  dashboardChartLegend,
} from "./constants.ts";
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";
import {
  AreaChart as AreaChartIcon,
  TrendingDown,
  TrendingUp,
} from "lucide-react";

import { CardContent, CardFooter } from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";

export interface DashboardChartProps {
  /** Заголовок графика */
  title?: string;

  /** Выбранный период для первой отрисовки */
  defaultPeriod?: PeriodValue;
}

/** График с заголовком, фильтром по периоду и краткой легендой */
export function DashboardChart(props: DashboardChartProps = {}) {
  const { title } = props;
  const {
    period,
    setPeriod,
    points,
    yTicks,
    maxValue,
    isIncrease,
    preparedPercent,
    rangeLabel,
  } = useDashboardChart(props);

  return (
    <div className="flex flex-col rounded-xl-14 bg-table-bg dark:shadow-sh-light overflow-hidden border border-table-border">
      <div className="mb-6 flex flex-col gap-3 bg-table-header-bg px-4 py-4 2xl:h-14 2xl:flex-row 2xl:items-center 2xl:justify-between 2xl:py-0">
        <h3 className="flex items-start gap-1.5 text-base leading-5 text-foreground dark:text-1">
          <AreaChartIcon className="mt-[1px] size-4 shrink-0 text-chart-icon" />
          {title}
        </h3>

        <div className="w-full 2xl:ml-auto 2xl:w-auto 2xl:max-w-[300px]">
          <ChartPeriodSelector value={period} onChange={setPeriod} fullWidth />
        </div>
      </div>

      <CardContent className="pr-6 pl-3.5">
        <ChartContainer
          config={DASHBOARD_CHART_CONTAINER_CONFIG}
          className="aspect-auto h-[214px] w-full font-sans"
        >
          <AreaChart data={points} margin={{ left: 0, top: 10 }}>
            <defs>
              <linearGradient id="fillTransitions" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="0%"
                  stopColor={COLORS.CHART_1_GRADIENT}
                  stopOpacity={0.6}
                />
                <stop
                  offset="100%"
                  stopColor={COLORS.CHART_1_GRADIENT}
                  stopOpacity={0}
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
                  stopColor={COLORS.CHART_2_GRADIENT}
                  stopOpacity={0}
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
              tick={({ x, y, payload }) => {
                return (
                  <text
                    x={x}
                    y={y}
                    dy={10}
                    textAnchor="middle"
                    className="fill-2 text-xs"
                  >
                    {payload.value}
                  </text>
                );
              }}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              width={44}
              tickMargin={10}
              ticks={yTicks}
              domain={[0, maxValue]}
              tick={({ x, y, payload, index }) => {
                /** Убираем значения у нечетных рисок */
                if (index % 2) return null;

                return (
                  <text
                    x={x}
                    y={y}
                    dy={4}
                    textAnchor="end"
                    className="fill-2 text-xs"
                  >
                    {payload.value}
                  </text>
                );
              }}
            />
            <ChartTooltip
              cursor={false}
              content={
                <ChartTooltipContent indicator="dot" className="font-sans" />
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
      </CardContent>

      <CardFooter className="flex flex-col gap-4 p-6 lg:flex-row lg:items-start lg:justify-between">
        <div className="flex flex-col gap-2 text-sm">
          {preparedPercent && (
            <div className="flex items-center gap-2 font-medium text-foreground dark:text-1">
              {isIncrease ? (
                <TrendingUp className="size-4" />
              ) : (
                <TrendingDown className="size-4" />
              )}
              {preparedPercent}
            </div>
          )}

          <span className="text-1">{rangeLabel}</span>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 text-sm text-foreground dark:text-1">
          {dashboardChartLegend.map((item) => (
            <span key={item.label} className="flex items-center gap-2">
              <span
                className="size-4 rounded-full"
                style={{ backgroundColor: item.color }}
              />
              {item.label}
            </span>
          ))}
        </div>
      </CardFooter>
    </div>
  );
}
