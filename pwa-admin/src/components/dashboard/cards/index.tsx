import type { DashboardStatsModel } from "@/api/dashboard/models/dashboard-stats.model.ts";
import type { DashboardStatCardType } from "./types.ts";
import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";
import TrendingUpIcon from "@/components/icons/TrendingUp.tsx";
import TrendingDownIcon from "@/components/icons/TrendingDown.tsx";
import { numberUtils } from "@/lib/utils/number.ts";
import { stringUtils } from "@/lib/utils/string.ts";

export function DashboardCards({
  cards,
}: {
  cards: DashboardStatsModel["cards"];
}) {
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => (
        <StatCard key={card.id} card={card} />
      ))}
    </div>
  );
}

/** Карточка со статистикой
 * Название, значение, направление (рост/падение в процентах) и период */
function StatCard({ card }: { card: DashboardStatCardType }) {
  const isProgress: boolean = Boolean(card.progress);
  const preparedValue: string = card.value.toLocaleString("en-US");
  const preparedPeriod: string = isProgress
    ? "На текущий момент"
    : `За последние ${card.period} ${stringUtils.prepareEnding(card.period, "день", "дня", "дней")}`;

  return (
    <Card className="gap-0 rounded-xl-14 py-0 shadow-none dark:shadow-sm ring-0 bg-ui-card border border-card-border">
      <CardContent className="flex flex-col gap-3 p-5 h-full">
        <div className="flex flex-col gap-1.5">
          <span className="text-1">{card.title}</span>

          <span className="text-2xl leading-8 font-semibold tabular-nums text-card-foreground">
            {preparedValue}
          </span>
        </div>

        <div className="flex flex-col gap-1.5 mt-auto">
          <StatPill card={card} />

          <span className="text-2">{preparedPeriod}</span>
        </div>
      </CardContent>
    </Card>
  );
}

function StatPill({ card }: { card: DashboardStatCardType }) {
  if (card.progress) {
    const percent: number =
      card.progress.total > 0
        ? Math.round((card.progress.current / card.progress.total) * 100)
        : 0;
    return (
      <div className="relative h-5.5 w-full overflow-hidden rounded-md-8 bg-trending-bg">
        <div
          className="shrink-0 w-fit flex gap-1 h-full items-center justify-center rounded-md-8 bg-progress-bg px-3 text-xs font-semibold whitespace-nowrap text-white"
          style={{ minWidth: `${percent}%` }}
        >
          <span>{card.progress.current}</span>
          <span>/</span>
          <span>{card.progress.total}</span>
        </div>
      </div>
    );
  }

  const changeClassName: string =
    "flex h-5.5 w-full items-center justify-center gap-1 rounded-md-8 text-xs font-semibold bg-trending-bg";

  if (card.change) {
    const isIncrease: boolean = card.change.type === "increase";
    const preparedPercent: string = `${numberUtils.round(card.change.percentage)}%`;

    return (
      <div
        className={cn(changeClassName, "text-error-light", {
          "text-success-light": isIncrease,
        })}
      >
        <span aria-hidden="true">
          {isIncrease ? (
            <TrendingUpIcon color="currentColor" />
          ) : (
            <TrendingDownIcon color="currentColor" />
          )}
        </span>
        {preparedPercent}
      </div>
    );
  }

  return <div className={changeClassName}>—</div>;
}
