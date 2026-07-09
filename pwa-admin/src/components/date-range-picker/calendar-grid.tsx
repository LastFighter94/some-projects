import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { cn } from "@/lib/utils";
import {
  formatMonthYear,
  getCalendarCells,
  getTodayCalendarDate,
  isDateInRange,
  isSameCalendarDay,
  WEEKDAY_LABELS,
} from "@/lib/calendar-utils";

type CalendarGridProps = {
  month: Date;
  onMonthChange: (date: Date) => void;
  mode: "single" | "range";
  from: Date | null;
  to: Date | null;
  onSelect: (date: Date) => void;
  headerLayout?: "default" | "left-right";
  showNav?: boolean;
  showPrevNav?: boolean;
  showNextNav?: boolean;
};

export function CalendarGrid({
  month,
  onMonthChange,
  mode,
  from,
  to,
  onSelect,
  headerLayout = "default",
  showNav = true,
  showPrevNav,
  showNextNav,
}: CalendarGridProps) {
  const today = getTodayCalendarDate();
  const cells = React.useMemo(() => getCalendarCells(month), [month]);

  const handlePrev = () => {
    const d = new Date(month);
    d.setMonth(d.getMonth() - 1);
    onMonthChange(d);
  };

  const handleNext = () => {
    const d = new Date(month);
    d.setMonth(d.getMonth() + 1);
    onMonthChange(d);
  };

  const showPrev = showNav && (showPrevNav ?? true);
  const showNext = showNav && (showNextNav ?? true);

  const isMultiDayRange =
    mode === "range" &&
    from !== null &&
    to !== null &&
    !isSameCalendarDay(from, to);

  return (
    <div className="w-[252px] shrink-0">
      <div
        className={cn(
          "mb-3 flex items-center",
          headerLayout === "left-right"
            ? "justify-between"
            : "justify-center gap-3",
        )}
      >
        {showPrev ? (
          <button
            type="button"
            onClick={handlePrev}
            className="inline-flex size-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted"
            aria-label="Предыдущий месяц"
          >
            <ChevronLeft className="size-4" />
          </button>
        ) : (
          <span className="size-8 shrink-0" aria-hidden />
        )}
        <span className="min-w-[120px] text-center text-sm font-medium text-foreground">
          {formatMonthYear(month)}
        </span>
        {showNext ? (
          <button
            type="button"
            onClick={handleNext}
            className="inline-flex size-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted"
            aria-label="Следующий месяц"
          >
            <ChevronRight className="size-4" />
          </button>
        ) : (
          <span className="size-8 shrink-0" aria-hidden />
        )}
      </div>

      <div className="mb-1 grid grid-cols-7 gap-1">
        {WEEKDAY_LABELS.map((label) => (
          <div
            key={label}
            className="py-1 text-center text-xs font-medium text-muted-foreground"
          >
            {label}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {cells.map((day) => {
          const inMonth =
            day.getMonth() === month.getMonth() &&
            day.getFullYear() === month.getFullYear();

          if (!inMonth) {
            return <span key={day.toISOString()} className="h-9" aria-hidden />;
          }

          const isToday = isSameCalendarDay(day, today);
          const isStart = from ? isSameCalendarDay(day, from) : false;
          const isEnd = to ? isSameCalendarDay(day, to) : false;
          const isOnlyDay =
            from &&
            to &&
            isSameCalendarDay(from, to) &&
            isSameCalendarDay(day, from);
          const inRange =
            mode === "range" &&
            to &&
            isDateInRange(day, from, to) &&
            !isStart &&
            !isEnd;
          const isSelected =
            mode === "single"
              ? isSameCalendarDay(day, from)
              : isOnlyDay || isStart || isEnd;

          return (
            <button
              key={day.toISOString()}
              type="button"
              onClick={() => onSelect(day)}
              className={cn(
                "relative h-9 rounded-md text-sm text-foreground transition-colors hover:bg-muted",
                inRange && "bg-primary/10 dark:bg-primary/15",
                isSelected &&
                  "bg-primary font-medium text-primary-foreground hover:bg-primary/90",
                isToday && !isSelected && "ring-1 ring-primary/40 ring-inset",
                isMultiDayRange && isStart && "rounded-l-md rounded-r-none",
                isMultiDayRange && isEnd && "rounded-l-none rounded-r-md",
              )}
            >
              {day.getDate()}
            </button>
          );
        })}
      </div>
    </div>
  );
}
