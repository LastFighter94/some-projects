import * as React from "react";
import { Calendar, ChevronDown } from "lucide-react";

import { cn } from "@/lib/utils";
import {
  addDays,
  formatRuDate,
  formatRuDateFooter,
  formatRuDateShort,
  getTodayCalendarDate,
  isSameCalendarDay,
  startOfMonth,
} from "@/lib/calendar-utils";
import { CalendarGrid } from "@/components/date-range-picker/calendar-grid";
import { Drawer, DrawerContent, DrawerFooter } from "@/components/ui/drawer";
import { useIsMobile } from "@/hooks/use-mobile";

type PresetKey =
  | "today"
  | "yesterday"
  | "lastWeek"
  | "lastMonth"
  | "range"
  | null;

export type DateRangeValue = {
  from: Date | null;
  to: Date | null;
};

export type DateRangePickerProps = {
  className?: string;
  onChange?: (range: DateRangeValue) => void;
  value?: DateRangeValue | null;
  resetBehavior?: "today" | "clear";
  placeholder?: string;
  /** Только один день: без пресетов и выбора диапазона. */
  singleOnly?: boolean;
  renderTrigger?: (params: {
    open: boolean;
    onToggle: () => void;
    label: string;
  }) => React.ReactNode;
};

function formatDisplayLabel(
  mode: "single" | "range",
  from: Date | null,
  to: Date | null,
  placeholder: string,
): string {
  if (mode === "single") {
    if (!from) return placeholder;
    const today = getTodayCalendarDate();
    if (isSameCalendarDay(from, today)) {
      return `Сегодня, ${formatRuDate(from)}`;
    }
    return formatRuDate(from);
  }
  if (from && to && isSameCalendarDay(from, to)) {
    return formatRuDate(from);
  }
  if (from && to) {
    return `${formatRuDateShort(from)} — ${formatRuDateShort(to)}`;
  }
  return placeholder;
}

const PRESETS: { key: Exclude<PresetKey, null>; label: string }[] = [
  {
    key: "today",
    label: `Сегодня, ${formatRuDate(getTodayCalendarDate())}`,
  },
  {
    key: "yesterday",
    label: (() => {
      const d = addDays(getTodayCalendarDate(), -1);
      return `Вчера, ${formatRuDate(d)}`;
    })(),
  },
  { key: "lastWeek", label: "Прошлая неделя" },
  { key: "lastMonth", label: "Прошлый месяц" },
  { key: "range", label: "Выбрать диапазон" },
];

export function DateRangePicker({
  className,
  onChange,
  value,
  resetBehavior = "clear",
  placeholder = "Выберите дату",
  singleOnly = false,
  renderTrigger,
}: DateRangePickerProps) {
  const isMobile = useIsMobile();
  const [open, setOpen] = React.useState(false);
  const [mode, setMode] = React.useState<"single" | "range">("single");
  const [from, setFrom] = React.useState<Date | null>(
    () => value?.from ?? null,
  );
  const [to, setTo] = React.useState<Date | null>(() => value?.to ?? null);
  const [activePreset, setActivePreset] = React.useState<PresetKey>(null);
  const [month, setMonth] = React.useState<Date>(
    () => value?.from ?? getTodayCalendarDate(),
  );
  const [mobilePresetsOpen, setMobilePresetsOpen] = React.useState(false);

  const wrapperRef = React.useRef<HTMLDivElement | null>(null);
  const mobileSelectRef = React.useRef<HTMLDivElement | null>(null);
  const [position, setPosition] = React.useState<"left" | "right">("left");

  const displayLabel = React.useMemo(
    () =>
      formatDisplayLabel(singleOnly ? "single" : mode, from, to, placeholder),
    [singleOnly, mode, from, to, placeholder],
  );

  const valueFromTime = value?.from?.getTime() ?? null;
  const valueToTime = value?.to?.getTime() ?? null;
  const valueSyncKey =
    valueFromTime !== null || valueToTime !== null
      ? `${valueFromTime}-${valueToTime}`
      : null;

  React.useEffect(() => {
    if (!value || valueSyncKey === null) return;

    /* eslint-disable react-hooks/set-state-in-effect -- mirror controlled value from parent */
    setFrom(value.from);
    setTo(value.to);
    setMode(singleOnly || !value.to ? "single" : "range");
    if (value.from) setMonth(value.from);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, [value, valueSyncKey, singleOnly]);

  React.useEffect(() => {
    if (!open || isMobile || !wrapperRef.current) return;

    const updatePosition = () => {
      if (!wrapperRef.current) return;
      const rect = wrapperRef.current.getBoundingClientRect();
      const popupWidth = singleOnly ? 300 : 520;
      const spaceRight = window.innerWidth - rect.right;
      const spaceLeft = rect.left;
      setPosition(
        spaceRight < popupWidth && spaceLeft >= popupWidth ? "right" : "left",
      );
    };

    updatePosition();
    window.addEventListener("resize", updatePosition);
    window.addEventListener("scroll", updatePosition, true);
    return () => {
      window.removeEventListener("resize", updatePosition);
      window.removeEventListener("scroll", updatePosition, true);
    };
  }, [open, isMobile, singleOnly]);

  React.useEffect(() => {
    if (isMobile) return;
    const onDocClick = (e: MouseEvent) => {
      if (!wrapperRef.current?.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    if (open) {
      document.addEventListener("mousedown", onDocClick);
      return () => document.removeEventListener("mousedown", onDocClick);
    }
  }, [open, isMobile]);

  React.useEffect(() => {
    if (!isMobile || !mobilePresetsOpen) return;
    const onDocClick = (e: MouseEvent) => {
      if (!mobileSelectRef.current?.contains(e.target as Node)) {
        setMobilePresetsOpen(false);
      }
    };
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, [isMobile, mobilePresetsOpen]);

  const selectPreset = React.useCallback((preset: PresetKey) => {
    const today = getTodayCalendarDate();
    let pFrom: Date | null = null;
    let pTo: Date | null = null;

    switch (preset) {
      case "today":
        setMode("single");
        pFrom = today;
        pTo = today;
        setMonth(today);
        break;
      case "yesterday": {
        setMode("single");
        const yesterday = addDays(today, -1);
        pFrom = yesterday;
        pTo = yesterday;
        setMonth(yesterday);
        break;
      }
      case "lastWeek": {
        setMode("range");
        pFrom = addDays(today, -6);
        pTo = today;
        setMonth(startOfMonth(pTo));
        break;
      }
      case "lastMonth": {
        setMode("range");
        pFrom = new Date(today.getFullYear(), today.getMonth() - 1, 1);
        pTo = new Date(today.getFullYear(), today.getMonth(), 0);
        setMonth(startOfMonth(pFrom));
        break;
      }
      case "range": {
        setMode("range");
        pFrom = null;
        pTo = null;
        setMonth(startOfMonth(today));
        break;
      }
      default:
        break;
    }

    setFrom(pFrom);
    setTo(pTo);
    setActivePreset(preset);
  }, []);

  const onDayClick = React.useCallback(
    (selected: Date) => {
      if (singleOnly || mode === "single") {
        setFrom(selected);
        setTo(selected);
        if (singleOnly) {
          onChange?.({ from: selected, to: selected });
          setOpen(false);
        }
        return;
      }
      if (!from || (from && to)) {
        setFrom(selected);
        setTo(null);
        return;
      }
      if (isSameCalendarDay(selected, from)) {
        setTo(selected);
        return;
      }
      if (selected < from) {
        setTo(from);
        setFrom(selected);
      } else {
        setTo(selected);
      }
    },
    [singleOnly, mode, from, to, onChange],
  );

  const canApply = Boolean(from);

  const handleApply = () => {
    if (!from) return;
    const appliedTo = to ?? from;
    onChange?.({ from, to: appliedTo });
    setOpen(false);
  };

  const handleReset = () => {
    if (resetBehavior === "clear") {
      setMode("single");
      setFrom(null);
      setTo(null);
      setActivePreset(null);
      setMonth(getTodayCalendarDate());
      onChange?.({ from: null, to: null });
      setOpen(false);
      return;
    }

    const resetFrom = getTodayCalendarDate();
    setMode("single");
    setFrom(resetFrom);
    setTo(null);
    setActivePreset("today");
    setMonth(resetFrom);
    onChange?.({ from: resetFrom, to: null });
    setOpen(false);
  };

  const presetButtons = PRESETS.map((p) => (
    <button
      key={p.key}
      type="button"
      onClick={() => selectPreset(p.key)}
      className={cn(
        "h-8 rounded-md px-3 text-left text-sm text-foreground transition-colors",
        activePreset === p.key
          ? "border border-primary bg-primary/10"
          : "bg-[#F6F7F9] hover:bg-[#F5F6F7] dark:bg-muted dark:hover:bg-muted/80",
        !isMobile && "w-[204px]",
        isMobile && "h-10 w-full px-4",
      )}
    >
      {p.label}
    </button>
  ));

  const calendarBlock = (
    <CalendarGrid
      month={month}
      onMonthChange={setMonth}
      mode={singleOnly ? "single" : mode}
      from={from}
      to={to}
      onSelect={onDayClick}
      headerLayout={isMobile ? "left-right" : "default"}
    />
  );

  const footer = (
    <div className="flex items-center justify-between gap-2 border-t border-[#E8EAEC] px-4 py-3 dark:border-border">
      <div className="text-sm text-foreground">
        {from
          ? to && !isSameCalendarDay(from, to)
            ? `${formatRuDateFooter(from)} — ${formatRuDateFooter(to)}`
            : formatRuDateFooter(from)
          : placeholder}
      </div>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={handleReset}
          className="h-8 rounded-md border border-[#E8EAEC] bg-white px-4 text-sm text-foreground dark:border-border dark:bg-card"
        >
          Сбросить
        </button>
        <button
          type="button"
          onClick={handleApply}
          disabled={!canApply}
          className="h-8 rounded-md bg-primary px-4 text-sm text-primary-foreground hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Применить
        </button>
      </div>
    </div>
  );

  const trigger = renderTrigger ? (
    renderTrigger({
      open,
      onToggle: () => setOpen((v) => !v),
      label: value?.from ? displayLabel : placeholder,
    })
  ) : (
    <button
      type="button"
      onClick={() => setOpen((v) => !v)}
      className="flex h-9 items-center gap-2 rounded-md border border-[#E8EAEC] bg-white px-3 text-sm text-foreground dark:border-border dark:bg-card"
      aria-label="Открыть календарь"
    >
      <Calendar className="size-4" />
      <span className="whitespace-nowrap">{displayLabel}</span>
      <ChevronDown
        className={cn(
          "size-4 text-muted-foreground transition-transform",
          open && "rotate-180",
        )}
      />
    </button>
  );

  return (
    <div ref={wrapperRef} className={cn("relative", className)}>
      {trigger}

      {isMobile ? (
        <Drawer open={open} onOpenChange={setOpen}>
          <DrawerContent className="px-4 pb-6">
            <div className="flex flex-col items-center gap-3 pt-2">
              {!singleOnly ? (
                <div ref={mobileSelectRef} className="relative w-full">
                  <button
                    type="button"
                    onClick={() => setMobilePresetsOpen((v) => !v)}
                    className="flex h-11 w-full items-center justify-between rounded-xl border border-[#E8EAEC] bg-white px-4 text-sm dark:border-border dark:bg-card"
                  >
                    <span>
                      {activePreset === "today"
                        ? "Сегодня"
                        : activePreset === "yesterday"
                          ? "Вчера"
                          : activePreset === "lastWeek"
                            ? "Прошлая неделя"
                            : activePreset === "lastMonth"
                              ? "Прошлый месяц"
                              : activePreset === "range"
                                ? "Выбрать диапазон"
                                : placeholder}
                    </span>
                    <ChevronDown
                      className={cn(
                        "size-4 text-muted-foreground transition-transform",
                        mobilePresetsOpen && "rotate-180",
                      )}
                    />
                  </button>
                  {mobilePresetsOpen ? (
                    <div className="absolute top-full right-0 left-0 z-10 mt-2 overflow-hidden rounded-xl border border-[#E8EAEC] bg-white shadow-lg dark:border-border dark:bg-card">
                      {PRESETS.map((p) => (
                        <button
                          key={p.key}
                          type="button"
                          onClick={() => {
                            selectPreset(p.key);
                            setMobilePresetsOpen(false);
                          }}
                          className={cn(
                            "h-10 w-full px-4 text-left text-sm transition-colors",
                            activePreset === p.key
                              ? "bg-primary/10"
                              : "hover:bg-muted",
                          )}
                        >
                          {p.label}
                        </button>
                      ))}
                    </div>
                  ) : null}
                </div>
              ) : null}
              <div className="w-full rounded-xl bg-white p-3 dark:bg-card">
                {calendarBlock}
              </div>
            </div>
            {!singleOnly ? (
              <DrawerFooter className="px-0">
                <button
                  type="button"
                  onClick={handleApply}
                  disabled={!canApply}
                  className="h-12 w-full rounded-xl bg-primary text-base text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
                >
                  Применить
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="h-10 w-full text-sm text-foreground"
                >
                  Сбросить
                </button>
              </DrawerFooter>
            ) : null}
          </DrawerContent>
        </Drawer>
      ) : open ? (
        <div
          className={cn(
            "absolute z-50 overflow-hidden rounded-xl border border-[#E8EAEC] bg-white shadow-lg dark:border-border dark:bg-card",
            singleOnly ? "w-[min(300px,95vw)]" : "w-[min(520px,95vw)]",
          )}
          style={{
            top: "calc(100% + 8px)",
            [position === "right" ? "right" : "left"]: 0,
          }}
        >
          <div
            className={cn(
              "flex items-start gap-3 overflow-hidden p-4",
              singleOnly && "justify-center",
            )}
          >
            <div className="min-w-0 flex-1 overflow-hidden">
              {calendarBlock}
            </div>
            {!singleOnly ? (
              <>
                <div className="w-px shrink-0 self-stretch bg-[#E8EAEC] dark:bg-border" />
                <div className="flex w-[204px] shrink-0 flex-col gap-2">
                  {presetButtons}
                </div>
              </>
            ) : null}
          </div>
          {!singleOnly ? footer : null}
        </div>
      ) : null}
    </div>
  );
}
