import { Loader2 } from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  XAxis,
  YAxis,
} from "recharts";
import type { XAxisTickContentProps, YAxisTickContentProps } from "recharts";
import {
  toAudienceChartData,
  type CampaignAudiencePreviewResponse,
} from "@/api/campaign-audience";
import { ApiException } from "@/lib/api/types";
import { cn } from "@/lib/utils";

type Props = {
  preview: CampaignAudiencePreviewResponse;
  loading?: boolean;
  error?: ApiException | null;
};

const TICK_COLOR = "#737373";

function computeYAxisMax(maxValue: number): number {
  if (maxValue <= 0) return 10;
  const magnitude = 10 ** Math.floor(Math.log10(maxValue));
  const normalized = maxValue / magnitude;
  const nice =
    normalized <= 1 ? 1 : normalized <= 2 ? 2 : normalized <= 5 ? 5 : 10;
  return nice * magnitude;
}

function buildYTicks(max: number): number[] {
  const step = max <= 10 ? 1 : max / 4;
  const ticks: number[] = [];
  for (let v = 0; v <= max; v += step) {
    ticks.push(Math.round(v));
  }
  if (ticks[ticks.length - 1] !== max) ticks.push(max);
  return ticks;
}

function formatTick(value: number): string {
  if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(1)}M`;
  if (value >= 1_000) return `${(value / 1_000).toFixed(1)}k`;
  return String(value);
}

export function PushSegmentationChart({ preview, loading, error }: Props) {
  const chartData = toAudienceChartData(preview);
  const maxValue = Math.max(...chartData.map((d) => d.value), 0);
  const yMax = computeYAxisMax(maxValue);
  const yTicks = buildYTicks(yMax);

  return (
    <div className="relative w-full rounded-[12px] border border-[#E5E5E5] light:bg-white py-6 dark:border-border">
      {error && (
        <p className="mb-2 px-6 text-sm text-destructive">{error.message}</p>
      )}
      {loading && (
        <div className="absolute inset-0 z-10 flex items-center justify-center rounded-[12px] bg-white/60 dark:bg-background/60">
          <Loader2 className="size-6 animate-spin text-muted-foreground" />
        </div>
      )}
      <div className={cn("px-6", loading && "opacity-60")}>
        <ResponsiveContainer width="100%" height={310}>
          <BarChart
            data={chartData}
            margin={{ top: 16, right: 0, left: 0, bottom: 0 }}
            barSize={50}
          >
            <CartesianGrid vertical={false} stroke="#E5E5E5" />
            <XAxis
              dataKey="label"
              axisLine={false}
              tickLine={false}
              dy={8}
              tick={({ x, y, payload }: XAxisTickContentProps) => (
                <text
                  x={x}
                  y={Number(y) + 8}
                  textAnchor="middle"
                  fill={TICK_COLOR}
                  style={{ fontSize: 12, fontFamily: "var(--font-sans)" }}
                >
                  {payload.value}
                </text>
              )}
            />
            <YAxis
              domain={[0, yMax]}
              ticks={yTicks}
              axisLine={false}
              tickLine={false}
              width={36}
              tick={({ x, y, payload }: YAxisTickContentProps) => (
                <text
                  x={x}
                  y={y}
                  dy={4}
                  textAnchor="end"
                  fill={TICK_COLOR}
                  style={{ fontSize: 12, fontFamily: "var(--font-sans)" }}
                >
                  {formatTick(Number(payload.value))}
                </text>
              )}
            />
            <Bar dataKey="value" fill="#4D70FA" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
