import { ChevronDown } from "lucide-react";
import { DateRangePicker } from "@/components/date-range-picker";
import { TimePicker } from "@/components/time-picker";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { parseIsoDate, toIsoDate } from "@/lib/calendar-utils";
import { cn } from "@/lib/utils";
import { usePushCreateStore } from "@/store/use-push-create-store";
import { useTimezones } from "@/hooks/use-timezones";
import { useReference } from "@/hooks/use-reference";

/** Совпадает с `Input` + overrides — как у поля «Время». */
const FIELD_CLS = cn(
  "h-9 w-full min-w-0 rounded-[8px] border border-input bg-background py-1 text-base shadow-[0_1px_2px_rgba(0,0,0,0.1)] outline-none transition-[color,border-color] focus-visible:border-ring md:text-sm",
  "border-border light:bg-white shadow-xs dark:bg-background pl-2 pr-2",
);

function ScheduleFieldTrigger({
  open,
  onToggle,
  label,
  placeholder,
  hasValue,
  invalid,
  ariaLabel,
}: {
  open: boolean;
  onToggle: () => void;
  label: string;
  placeholder: string;
  hasValue: boolean;
  invalid?: boolean;
  ariaLabel: string;
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className={cn(
        FIELD_CLS,
        "inline-flex cursor-pointer items-center justify-between gap-2 text-left",
        !hasValue && "text-muted-foreground",
        invalid && "border-destructive",
      )}
      aria-label={ariaLabel}
      aria-expanded={open}
    >
      <span className="truncate">{hasValue ? label : placeholder}</span>
      <ChevronDown
        className={cn(
          "size-3.5 shrink-0 text-muted-foreground transition-transform",
          open && "rotate-180",
        )}
      />
    </button>
  );
}

export function PushFormSchedule() {
  const {
    type,
    scheduledDate,
    setScheduledDate,
    scheduledTime,
    setScheduledTime,
    timezone,
    setTimezone,
    intervalSeconds,
    setIntervalSeconds,
    hasSubmitted,
    getErrors,
  } = usePushCreateStore();

  const errors = hasSubmitted ? getErrors() : {};
  const { timezones } = useTimezones();
  const { data: ref } = useReference();
  const parsedDate = scheduledDate ? parseIsoDate(scheduledDate) : null;

  return (
    <div className="w-full rounded-xl border border-border light:bg-white shadow-sm">
      <div className="flex flex-col gap-5 px-4 pt-4 pb-5">
        <h3 className="text-xl font-semibold text-foreground">Расписание</h3>

        <div className="flex flex-col gap-4">
          {type === "interval" ? (
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-foreground">
                Интервал
              </label>
              <Select
                value={intervalSeconds !== null ? String(intervalSeconds) : ""}
                onValueChange={(v) => setIntervalSeconds(Number(v))}
              >
                <SelectTrigger className={FIELD_CLS}>
                  <SelectValue placeholder="Выберите интервал" />
                </SelectTrigger>
                <SelectContent>
                  {(ref?.campaign_intervals ?? []).map((o) => (
                    <SelectItem key={o.seconds} value={String(o.seconds)}>
                      {o.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.intervalSeconds && (
                <p className="text-xs text-destructive">
                  {errors.intervalSeconds}
                </p>
              )}
            </div>
          ) : null}

          <div className="flex gap-3">
            <div className="flex flex-1 flex-col gap-2">
              <label className="text-sm font-medium text-foreground">
                Дата
              </label>
              <DateRangePicker
                singleOnly
                value={parsedDate ? { from: parsedDate, to: null } : null}
                onChange={(range) =>
                  setScheduledDate(range.from ? toIsoDate(range.from) : "")
                }
                resetBehavior="clear"
                placeholder="Выберите дату"
                className="w-full"
                renderTrigger={({ open, onToggle, label }) => (
                  <ScheduleFieldTrigger
                    open={open}
                    onToggle={onToggle}
                    label={label}
                    placeholder="Выберите дату"
                    hasValue={Boolean(parsedDate)}
                    invalid={Boolean(errors.scheduledDate)}
                    ariaLabel="Выберите дату"
                  />
                )}
              />
              {errors.scheduledDate && (
                <p className="text-xs text-destructive">
                  {errors.scheduledDate}
                </p>
              )}
            </div>

            <div className="flex flex-1 flex-col gap-2">
              <label className="text-sm font-medium text-foreground">
                Время
              </label>
              <TimePicker
                value={scheduledTime}
                onChange={setScheduledTime}
                placeholder="Выберите время"
                withSeconds
                invalid={Boolean(errors.scheduledTime)}
                className="w-full"
                renderTrigger={({ open, onToggle, label }) => (
                  <ScheduleFieldTrigger
                    open={open}
                    onToggle={onToggle}
                    label={label}
                    placeholder="Выберите время"
                    hasValue={Boolean(scheduledTime)}
                    invalid={Boolean(errors.scheduledTime)}
                    ariaLabel="Выберите время"
                  />
                )}
              />
              {errors.scheduledTime && (
                <p className="text-xs text-destructive">
                  {errors.scheduledTime}
                </p>
              )}
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-foreground">
              Часовой пояс
            </label>
            <Select value={timezone} onValueChange={setTimezone}>
              <SelectTrigger className={FIELD_CLS}>
                <SelectValue placeholder="Выберите часовой пояс" />
              </SelectTrigger>
              <SelectContent>
                {timezones.map((tz) => (
                  <SelectItem key={tz.code} value={tz.code}>
                    {tz.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>
    </div>
  );
}
