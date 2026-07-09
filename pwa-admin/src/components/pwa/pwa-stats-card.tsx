import { numberUtils } from "@/lib/utils/number.ts";
import * as React from "react";
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { ArrowDown, ArrowUp, ChevronDown, ChevronsUpDown } from "lucide-react";

import { cn } from "@/lib/utils";
import {
  formatStatsChartLabel,
  formatStatsDisplayDate,
  type StatsPeriod,
  type StatsTimeseriesPoint,
} from "@/api/stats";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import { DateRangePicker } from "@/components/date-range-picker";
import type { Pwa } from "@/api/pwas";
import { OUTLINE_DATE_SELECT_TRIGGER } from "@/components/pwa/pwa-outline-btn";
import { usePwaStats } from "@/hooks/use-pwa-stats";

const PERIODS: { value: StatsPeriod; label: string }[] = [
  { value: "7d", label: "7д." },
  { value: "30d", label: "30д." },
  { value: "2mo", label: "2мес." },
  { value: "1y", label: "1 год" },
];

const CHART_INSTALLS_COLOR = "#7300FF";
const CHART_TRANSITIONS_COLOR = "#0092FF";

const chartConfig = {
  installs: { label: "Установки", color: CHART_INSTALLS_COLOR },
  transitions: { label: "Переходы", color: CHART_TRANSITIONS_COLOR },
} satisfies ChartConfig;

const TABLE_COLS = [
  "Дата",
  "Клики",
  "Уник",
  "Установ",
  "Откр",
  "Push подп",
  "Рег",
  "Депоз",
  "CR% у/и",
  "CR% у/push",
  "CR% и/push",
] as const;

type StatsSortOrder = "asc" | "desc";

type StatsTableRow = {
  day: string;
  date: string;
  cells: string[];
};

function buildTableRows(
  points: StatsTimeseriesPoint[] | null | undefined,
): StatsTableRow[] {
  const safePoints = Array.isArray(points) ? points : [];
  return [...safePoints]
    .sort((a, b) => a.day.localeCompare(b.day))
    .map((point) => {
      const clicks = point.clicks;
      const installs = point.installs;
      const unique = point.unique_visitors;
      const opens = point.opens;
      const pushSubs = point.push_subscriptions;

      return {
        day: point.day,
        date: formatStatsDisplayDate(point.day),
        cells: [
          String(clicks),
          String(unique),
          String(installs),
          String(opens),
          String(pushSubs),
          String(point.registrations),
          String(point.deposits),
          numberUtils.formatCrPercent(installs, unique),
          numberUtils.formatCrPercent(pushSubs, unique),
          numberUtils.formatCrPercent(pushSubs, installs),
        ],
      };
    });
}

function buildChartData(points: StatsTimeseriesPoint[] | null | undefined) {
  const safePoints = Array.isArray(points) ? points : [];
  return safePoints.map((point) => ({
    label: formatStatsChartLabel(point.day),
    installs: point.installs,
    transitions: point.clicks,
  }));
}

function getStatsSortValue(
  row: StatsTableRow,
  colIndex: number,
): number | string {
  if (colIndex === 0) return row.date;
  const cell = row.cells[colIndex - 1] ?? "";
  if (cell.endsWith("%")) return Number.parseFloat(cell);
  const num = Number(cell);
  return Number.isNaN(num) ? cell : num;
}

function compareStatsValues(
  a: number | string,
  b: number | string,
  order: StatsSortOrder,
): number {
  let cmp;
  if (typeof a === "number" && typeof b === "number") {
    cmp = a - b;
  } else {
    cmp = String(a).localeCompare(String(b), "ru");
  }
  return order === "asc" ? cmp : -cmp;
}

function StatsSortIcon({
  colIndex,
  sortCol,
  order,
}: {
  colIndex: number;
  sortCol: number | null;
  order: StatsSortOrder;
}) {
  if (sortCol !== colIndex) {
    return <ChevronsUpDown className="size-3.5 opacity-50" />;
  }
  return order === "asc" ? (
    <ArrowUp className="size-3.5" />
  ) : (
    <ArrowDown className="size-3.5" />
  );
}

type PwaStatsCardProps = {
  pwa: Pwa;
  sectionRef?: React.Ref<HTMLElement>;
};

export function PwaStatsCard({ pwa, sectionRef }: PwaStatsCardProps) {
  const {
    periodActive,
    customRange,
    setPeriod,
    setCustomRange,
    points,
    loading,
    error,
  } = usePwaStats(pwa.id);
  const [sortCol, setSortCol] = React.useState<number | null>(null);
  const [sortOrder, setSortOrder] = React.useState<StatsSortOrder>("asc");

  const chartData = React.useMemo(() => buildChartData(points), [points]);
  const rows = React.useMemo(() => buildTableRows(points), [points]);
  const sortedRows = React.useMemo(() => {
    if (sortCol === null) return rows;
    return [...rows].sort((a, b) =>
      compareStatsValues(
        getStatsSortValue(a, sortCol),
        getStatsSortValue(b, sortCol),
        sortOrder,
      ),
    );
  }, [rows, sortCol, sortOrder]);

  const tickInterval =
    periodActive === "1y" ? 4 : Math.max(0, Math.floor(chartData.length / 16));

  const handleSort = (colIndex: number) => {
    if (sortCol !== colIndex) {
      setSortCol(colIndex);
      setSortOrder("asc");
      return;
    }
    setSortOrder((order) => (order === "asc" ? "desc" : "asc"));
  };

  return (
    <section
      ref={sectionRef}
      id="pwa-stats"
      className="overflow-hidden rounded-xl border border-[#E5E5E5] bg-transparent dark:border-[#222636]"
    >
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-b-[#E5E5E5] px-3 py-2 dark:border-b-[#222636] dark:bg-[#222636]">
        <span className="text-xl font-semibold tracking-tight text-foreground">
          Статистика {pwa.name}
        </span>
        <div className="flex items-center gap-3">
          <div className="inline-flex h-9 overflow-hidden rounded-md border border-[#E5E5E5] dark:border-[#222636]">
            {PERIODS.map((p, i) => {
              const isActive = periodActive === p.value;
              const isLast = i === PERIODS.length - 1;
              return (
                <button
                  key={p.value}
                  type="button"
                  onClick={() => setPeriod(p.value)}
                  className={cn(
                    "h-full cursor-pointer px-3.5 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-primary text-primary-foreground"
                      : "bg-white text-foreground hover:bg-[#F4F6F9] dark:bg-[#1A1D27] dark:text-muted-foreground dark:hover:bg-[#222636]",
                    !isLast &&
                      "border-r border-[#E5E5E5] dark:border-[#222636]",
                  )}
                >
                  {p.label}
                </button>
              );
            })}
          </div>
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

      <div className="flex items-center gap-5 p-6 text-sm font-medium text-foreground">
        <span className="flex items-center gap-2">
          <span
            className="size-3 rounded-full"
            style={{ backgroundColor: CHART_INSTALLS_COLOR }}
          />
          Установки
        </span>
        <span className="flex items-center gap-2">
          <span
            className="size-3 rounded-full"
            style={{ backgroundColor: CHART_TRANSITIONS_COLOR }}
          />
          Переходы
        </span>
      </div>

      {loading ? (
        <div className="flex h-[280px] items-center justify-center text-sm text-muted-foreground">
          Загрузка статистики…
        </div>
      ) : error ? (
        <div className="flex h-[280px] items-center justify-center px-6 text-center text-sm text-destructive">
          {error}
        </div>
      ) : chartData.length === 0 ? (
        <div className="flex h-[280px] items-center justify-center text-sm text-muted-foreground">
          Нет данных за выбранный период
        </div>
      ) : (
        <ChartContainer
          config={chartConfig}
          className="aspect-auto h-[280px] w-full pb-6"
        >
          <AreaChart
            data={chartData}
            margin={{ left: 12, right: 12, top: 8, bottom: 4 }}
          >
            <defs>
              <linearGradient id="fillInstallsD" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="0%"
                  stopColor={CHART_INSTALLS_COLOR}
                  stopOpacity={0.35}
                />
                <stop
                  offset="100%"
                  stopColor={CHART_INSTALLS_COLOR}
                  stopOpacity={0.02}
                />
              </linearGradient>
              <linearGradient id="fillTransitionsD" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="0%"
                  stopColor={CHART_TRANSITIONS_COLOR}
                  stopOpacity={0.35}
                />
                <stop
                  offset="100%"
                  stopColor={CHART_TRANSITIONS_COLOR}
                  stopOpacity={0.02}
                />
              </linearGradient>
            </defs>
            <CartesianGrid
              vertical={false}
              strokeDasharray="3 3"
              stroke="var(--border)"
            />
            <XAxis
              dataKey="label"
              tickLine={false}
              axisLine={false}
              tickMargin={12}
              interval={tickInterval}
              padding={{ left: 24, right: 24 }}
              tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
            />
            <YAxis hide domain={[0, "dataMax + 20"]} />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent indicator="dot" />}
            />
            <Area
              dataKey="transitions"
              type="monotone"
              fill="url(#fillTransitionsD)"
              stroke={CHART_TRANSITIONS_COLOR}
              strokeWidth={2}
              dot={false}
              isAnimationActive={false}
            />
            <Area
              dataKey="installs"
              type="monotone"
              fill="url(#fillInstallsD)"
              stroke={CHART_INSTALLS_COLOR}
              strokeWidth={2}
              dot={false}
              isAnimationActive={false}
            />
          </AreaChart>
        </ChartContainer>
      )}

      <div className="overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="border-[#E5E5E5] hover:bg-transparent dark:border-[#222636]">
              {TABLE_COLS.map((c, colIndex) => (
                <TableHead
                  key={c}
                  className="px-3 py-3.5 text-xs font-medium tracking-normal normal-case text-[#0A0A0A] dark:text-[#F8FAFC]"
                >
                  <button
                    type="button"
                    onClick={() => handleSort(colIndex)}
                    className="inline-flex cursor-pointer items-center gap-1 transition-opacity hover:opacity-80"
                  >
                    {c}
                    <StatsSortIcon
                      colIndex={colIndex}
                      sortCol={sortCol}
                      order={sortOrder}
                    />
                  </button>
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading ? (
              <TableRow className="border-[#E5E5E5] dark:border-[#222636]">
                <TableCell
                  colSpan={TABLE_COLS.length}
                  className="px-3 py-8 text-center text-xs text-muted-foreground"
                >
                  Загрузка…
                </TableCell>
              </TableRow>
            ) : sortedRows.length === 0 ? (
              <TableRow className="border-[#E5E5E5] dark:border-[#222636]">
                <TableCell
                  colSpan={TABLE_COLS.length}
                  className="px-3 py-8 text-center text-xs text-muted-foreground"
                >
                  Нет данных
                </TableCell>
              </TableRow>
            ) : (
              sortedRows.map((row) => (
                <TableRow
                  key={row.day}
                  className="border-[#E5E5E5] dark:border-[#222636]"
                >
                  <TableCell className="px-3 py-3.5 text-xs text-[#0A0A0A] dark:text-[#F8FAFC]">
                    {row.date}
                  </TableCell>
                  {TABLE_COLS.slice(1).map((col, i) => (
                    <TableCell
                      key={col}
                      className="px-3 py-3.5 text-xs tabular-nums text-[#0A0A0A] dark:text-[#F8FAFC]"
                    >
                      {row.cells[i]}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </section>
  );
}
