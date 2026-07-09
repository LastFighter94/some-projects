import * as React from "react";
import { RadioGroup } from "radix-ui";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { usePushCreateStore } from "@/store/use-push-create-store";
import { useTimezones } from "@/hooks/use-timezones";
import { usePwas } from "@/hooks/use-pwas";

export function PushFormAudience() {
  const { pwaIds, setPwaIds, timezone, setTimezone, hasSubmitted, getErrors } =
    usePushCreateStore();
  const { timezones } = useTimezones();
  const { pwas, fetch: fetchPwas } = usePwas();

  React.useEffect(() => {
    fetchPwas();
  }, [fetchPwas]);

  const errors = hasSubmitted ? getErrors() : {};

  const selectedId = pwaIds[0] ?? null;

  function handleSelect(value: string) {
    setPwaIds([Number(value)]);
  }

  return (
    <div className="w-full rounded-xl border border-border shadow-sm">
      <div className="flex flex-col gap-5 p-4 pb-5">
        <h3 className="text-xl font-semibold text-foreground">Аудитория</h3>

        <div className="flex flex-col gap-2">
          <span className="text-sm font-medium text-foreground">PWA</span>

          <RadioGroup.Root
            value={selectedId !== null ? String(selectedId) : ""}
            onValueChange={handleSelect}
            className="flex flex-col gap-3"
          >
            {pwas.map((pwa) => {
              const isSelected = selectedId === pwa.id;
              return (
                <RadioGroup.Item
                  key={pwa.id}
                  value={String(pwa.id)}
                  className={cn(
                    "group flex h-9 w-full cursor-pointer items-center gap-3 rounded-[8px] border px-3 py-1 text-left outline-none transition-colors",
                    isSelected
                      ? "border-2 border-primary bg-[#F4F6F9] shadow-xs dark:bg-primary/10"
                      : "border border-[#E5E5E5] bg-white shadow-xs dark:bg-background",
                  )}
                >
                  <div
                    className={cn(
                      "relative flex size-4 shrink-0 items-center justify-center rounded-full border bg-white shadow-xs dark:bg-background",
                      isSelected ? "border-primary" : "border-[#E5E5E5]",
                    )}
                  >
                    <RadioGroup.Indicator className="flex items-center justify-center">
                      <span className="size-2 rounded-full bg-primary" />
                    </RadioGroup.Indicator>
                  </div>
                  <span className="text-base font-normal text-foreground">
                    {pwa.name}
                  </span>
                </RadioGroup.Item>
              );
            })}
          </RadioGroup.Root>

          {errors.pwaIds && (
            <p className="text-xs text-destructive">{errors.pwaIds}</p>
          )}
        </div>

        <Separator />

        <div className="flex flex-col gap-2">
          <span className="text-sm font-medium text-foreground">
            Часовой пояс
          </span>
          <Select value={timezone} onValueChange={setTimezone}>
            <SelectTrigger className="h-9 w-full px-2 rounded-[8px] border-[#E5E5E5] bg-white shadow-xs dark:bg-background">
              <SelectValue />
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
  );
}
