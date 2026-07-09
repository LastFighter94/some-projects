import { cn } from "@/shared/lib/utils";
import { Button } from "@/shared/ui/kit/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/shared/ui/kit/dropdown-menu";

import type { MonitoringSettings, MonitoringSettingsDropdownProps } from "../model/types";
import { LabeledNumberInput } from "@/shared/ui/labeled-input/labeled-number-input";

function isEmpty(v: unknown) {
  return v === undefined || v === null || v === "" || (typeof v === "number" && Number.isNaN(v));
}

function hasActive(v: MonitoringSettings) {
  return (
    !isEmpty(v.base_check_days) ||
    !isEmpty(v.expiry_soon_days) ||
    !isEmpty(v.expiry_near_check_days) ||
    !isEmpty(v.expiry_day_check_hours) ||
    !isEmpty(v.for_sale_spam_check_days)
  );
}

function setKey<K extends keyof MonitoringSettings>(
  state: MonitoringSettings,
  key: K,
  value: MonitoringSettings[K],
): MonitoringSettings {
  return { ...state, [key]: value };
}

export function MonitoringSettingsDropdown({
  title = "Monitoring settings",
  value,
  onChange,
  onSave,
  onReset,
  resetLabel = "Cancel",
  saveLabel = "Save",
  className,
  contentClassName,
  trigger,
}: MonitoringSettingsDropdownProps) {
  const active = hasActive(value);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        asChild
        className={cn(
          active &&
            "relative border-2 border-black overflow-visible after:content-[''] after:absolute after:right-1 after:top-1 after:h-2 after:w-2 after:rounded-full after:bg-primary",
        )}
      >
        {trigger}
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        sideOffset={8}
        className={cn("flex flex-col w-[420px] p-5 gap-4", className)}
      >
        <div>
          <DropdownMenuLabel className="px-0 py-1 text-sm font-semibold">{title}</DropdownMenuLabel>
        </div>

        <div className={cn("max-h-[520px] overflow-auto p-1", contentClassName)}>
          <div className="grid gap-4">
            <LabeledNumberInput
              label="Base background check interval"
              placeholder="Number of days"
              value={value.base_check_days}
              onValueChange={(v) => onChange(setKey(value, "base_check_days", v))}
            />

            <LabeledNumberInput
              label="Threshold when expiry is considered near"
              placeholder="Number of days"
              value={value.expiry_soon_days}
              onValueChange={(v) => onChange(setKey(value, "expiry_soon_days", v))}
            />

            <LabeledNumberInput
              label="Check interval when expiry is near"
              placeholder="Number of days"
              value={value.expiry_near_check_days}
              onValueChange={(v) => onChange(setKey(value, "expiry_near_check_days", v))}
            />

            <LabeledNumberInput
              label="Check interval on expiry day and right after"
              placeholder="Number of hours"
              value={value.expiry_day_check_hours}
              onValueChange={(v) => onChange(setKey(value, "expiry_day_check_hours", v))}
            />

            <LabeledNumberInput
              label="Check interval for For Sale and spam databases"
              placeholder="Number of days"
              value={value.for_sale_spam_check_days}
              onValueChange={(v) => onChange(setKey(value, "for_sale_spam_check_days", v))}
            />
          </div>
        </div>

        {(onReset || onSave) && (
          <>
            <div className="flex justify-end gap-2">
              {onReset ? (
                <Button type="button" variant="outline" onClick={onReset}>
                  {resetLabel}
                </Button>
              ) : null}
              {onSave ? (
                <Button type="button" onClick={onSave}>
                  {saveLabel}
                </Button>
              ) : null}
            </div>
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
