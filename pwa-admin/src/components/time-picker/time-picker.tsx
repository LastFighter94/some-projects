import * as React from "react";
import { Clock, ChevronDown } from "lucide-react";

import { cn } from "@/lib/utils";
import {
  formatTimeLabel,
  parseTime,
  range,
  toTimeString,
} from "@/lib/time-utils";
import { Drawer, DrawerContent, DrawerFooter } from "@/components/ui/drawer";
import { useIsMobile } from "@/hooks/use-mobile";

export type TimePickerProps = {
  className?: string;
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  withSeconds?: boolean;
  invalid?: boolean;
  renderTrigger?: (params: {
    open: boolean;
    onToggle: () => void;
    label: string;
  }) => React.ReactNode;
};

type DraftTime = { hours: number; minutes: number; seconds: number };

const DEFAULT_DRAFT: DraftTime = { hours: 12, minutes: 0, seconds: 0 };

const SCROLL_HIDE =
  "[scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden";

const VISIBLE_ROWS = 5;
/** 3-я строка из 5 (0-based index 2). */
const CENTER_ROW_INDEX = 2;
/** Высота строки: `h-9` = 2.25rem = 36px при базовом font-size 16px. */
const ROW_HEIGHT_PX = 36;

function alignSelectedToCenterSlot(
  container: HTMLDivElement,
  selectedIndex: number,
) {
  const padTop = parseFloat(getComputedStyle(container).paddingTop) || 0;
  const targetScrollTop =
    padTop + selectedIndex * ROW_HEIGHT_PX - CENTER_ROW_INDEX * ROW_HEIGHT_PX;
  const maxScrollTop = Math.max(
    0,
    container.scrollHeight - container.clientHeight,
  );
  container.scrollTop = Math.max(0, Math.min(targetScrollTop, maxScrollTop));
}

type TimeColumnProps = {
  label: string;
  items: number[];
  value: number;
  initialScrollIndex: number;
  onSelect: (value: number) => void;
};

function TimeColumn({
  label,
  items,
  value,
  initialScrollIndex,
  onSelect,
}: TimeColumnProps) {
  const listRef = React.useRef<HTMLDivElement>(null);
  const scrollIndexRef = React.useRef(initialScrollIndex);

  React.useLayoutEffect(() => {
    const container = listRef.current;
    if (!container) return;
    alignSelectedToCenterSlot(container, scrollIndexRef.current);
  }, []);

  return (
    <div className="flex min-w-0 flex-1 flex-col items-center gap-2">
      <span className="text-xs font-medium text-muted-foreground">{label}</span>
      <div
        ref={listRef}
        style={{ height: `calc(${VISIBLE_ROWS} * 2.25rem + 0.5rem)` }}
        className={cn(
          "w-full overflow-y-auto overscroll-contain rounded-lg bg-[#F6F7F9] p-1 dark:bg-muted/40",
          SCROLL_HIDE,
        )}
      >
        {items.map((item) => {
          const selected = item === value;
          return (
            <button
              key={item}
              type="button"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => onSelect(item)}
              className={cn(
                "flex h-9 min-h-9 w-full shrink-0 items-center justify-center rounded-md text-sm text-foreground transition-colors",
                selected
                  ? "bg-primary font-medium text-primary-foreground shadow-sm"
                  : "hover:bg-white/80 dark:hover:bg-background/60",
              )}
            >
              {String(item).padStart(2, "0")}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function TimePickerPanel({
  draft,
  withSeconds,
  onChange,
}: {
  draft: DraftTime;
  withSeconds: boolean;
  onChange: (next: DraftTime) => void;
}) {
  return (
    <div className="flex items-start gap-2 p-3">
      <TimeColumn
        label="Часы"
        items={range(24)}
        value={draft.hours}
        initialScrollIndex={draft.hours}
        onSelect={(hours) => onChange({ ...draft, hours })}
      />
      <TimeColumn
        label="Мин."
        items={range(60)}
        value={draft.minutes}
        initialScrollIndex={draft.minutes}
        onSelect={(minutes) => onChange({ ...draft, minutes })}
      />
      {withSeconds ? (
        <TimeColumn
          label="Сек."
          items={range(60)}
          value={draft.seconds}
          initialScrollIndex={draft.seconds}
          onSelect={(seconds) => onChange({ ...draft, seconds })}
        />
      ) : null}
    </div>
  );
}

export function TimePicker({
  className,
  value = "",
  onChange,
  placeholder = "Выберите время",
  withSeconds = true,
  invalid = false,
  renderTrigger,
}: TimePickerProps) {
  const isMobile = useIsMobile();
  const [open, setOpen] = React.useState(false);
  const wrapperRef = React.useRef<HTMLDivElement | null>(null);
  const [position, setPosition] = React.useState<"left" | "right">("left");

  const parsed = React.useMemo(() => parseTime(value), [value]);
  const displayLabel = value ? formatTimeLabel(value) : placeholder;

  const [draft, setDraft] = React.useState<DraftTime>(
    () => parsed ?? DEFAULT_DRAFT,
  );
  const [panelKey, setPanelKey] = React.useState(0);

  const openPicker = React.useCallback(() => {
    setDraft(parsed ?? DEFAULT_DRAFT);
    setPanelKey((k) => k + 1);
    setOpen(true);
  }, [parsed]);

  const dismissPicker = React.useCallback(() => {
    setDraft(parsed ?? DEFAULT_DRAFT);
    setOpen(false);
  }, [parsed]);

  const togglePicker = React.useCallback(() => {
    if (open) dismissPicker();
    else openPicker();
  }, [open, dismissPicker, openPicker]);

  const applyDraft = React.useCallback(
    (next: DraftTime) => {
      setDraft(next);
      onChange?.(
        toTimeString(next.hours, next.minutes, withSeconds ? next.seconds : 0),
      );
    },
    [onChange, withSeconds],
  );

  const updateDraft = React.useCallback((next: DraftTime) => {
    setDraft(next);
  }, []);

  const handleMobileApply = React.useCallback(() => {
    onChange?.(
      toTimeString(draft.hours, draft.minutes, withSeconds ? draft.seconds : 0),
    );
    setOpen(false);
  }, [draft, onChange, withSeconds]);

  React.useEffect(() => {
    if (!open || isMobile || !wrapperRef.current) return;

    const updatePosition = () => {
      if (!wrapperRef.current) return;
      const rect = wrapperRef.current.getBoundingClientRect();
      const popupWidth = withSeconds ? 280 : 220;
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
  }, [open, isMobile, withSeconds]);

  React.useEffect(() => {
    if (isMobile) return;
    const onDocClick = (e: MouseEvent) => {
      if (!wrapperRef.current?.contains(e.target as Node)) {
        dismissPicker();
      }
    };
    if (open) {
      document.addEventListener("mousedown", onDocClick);
      return () => document.removeEventListener("mousedown", onDocClick);
    }
  }, [open, isMobile, dismissPicker]);

  const trigger = renderTrigger ? (
    renderTrigger({
      open,
      onToggle: togglePicker,
      label: value ? displayLabel : placeholder,
    })
  ) : (
    <button
      type="button"
      onClick={togglePicker}
      className={cn(
        "flex h-9 w-full items-center justify-between gap-2 rounded-[8px] border border-[#E8EAEC] bg-white px-3 text-sm text-foreground dark:border-border dark:bg-card",
        invalid && "border-destructive",
      )}
      aria-label="Выберите время"
      aria-expanded={open}
    >
      <span className={cn("truncate", !value && "text-muted-foreground")}>
        {displayLabel}
      </span>
      <ChevronDown
        className={cn(
          "size-3.5 shrink-0 text-muted-foreground transition-transform",
          open && "rotate-180",
        )}
      />
    </button>
  );

  const panel = (
    <TimePickerPanel
      key={panelKey}
      draft={draft}
      withSeconds={withSeconds}
      onChange={isMobile ? updateDraft : applyDraft}
    />
  );

  return (
    <div ref={wrapperRef} className={cn("relative", className)}>
      {trigger}

      {isMobile ? (
        <Drawer
          open={open}
          onOpenChange={(next) => (next ? openPicker() : dismissPicker())}
        >
          <DrawerContent className="px-4 pb-6">
            <div className="flex items-center gap-2 px-1 pt-2 pb-1">
              <Clock className="size-4 text-muted-foreground" />
              <span className="text-sm font-medium text-foreground">
                Выберите время
              </span>
            </div>
            <div className="rounded-xl border border-[#E8EAEC] bg-white dark:border-border dark:bg-card">
              {open ? panel : null}
            </div>
            <DrawerFooter className="px-0">
              <button
                type="button"
                onClick={handleMobileApply}
                className="h-12 w-full rounded-xl bg-primary text-base text-primary-foreground hover:bg-primary/90"
              >
                Применить
              </button>
            </DrawerFooter>
          </DrawerContent>
        </Drawer>
      ) : open ? (
        <div
          className={cn(
            "absolute z-50 overflow-hidden rounded-xl border border-[#E8EAEC] bg-white shadow-lg dark:border-border dark:bg-card",
            withSeconds ? "w-[min(280px,95vw)]" : "w-[min(220px,95vw)]",
          )}
          style={{
            top: "calc(100% + 8px)",
            [position === "right" ? "right" : "left"]: 0,
          }}
        >
          {panel}
        </div>
      ) : null}
    </div>
  );
}
