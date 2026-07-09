import { cn } from "@/shared/lib/utils";
import { Card } from "@/shared/ui/kit/card";
import { Loader } from "@/shared/ui/loader/loader";
import { Text } from "@/shared/ui/typography/text";

import { fmtNumber, statusDotClass, type StatusTone } from "./tones";

type StatCardProps = {
  /** Eyebrow-лейбл (uppercase) */
  label: string;
  value: number | null | undefined;
  /** Мелкая подпись под числом */
  hint?: string;
  /** Опциональная цветная точка рядом с лейблом — для статусов */
  indicator?: StatusTone;
  isLoading?: boolean;
  size?: "default" | "hero";
  className?: string;
};

export function StatCard({
  label,
  value,
  hint,
  indicator,
  isLoading,
  size = "default",
  className,
}: StatCardProps) {
  const isHero = size === "hero";

  return (
    <Card
      className={cn(
        "group bg-card border border-black/[0.06] py-5 gap-3",
        "shadow-[0_1px_0_0_rgba(15,23,42,0.02)]",
        "transition-colors duration-150",
        "hover:border-black/[0.12]",
        className,
      )}
    >
      <div className={cn("flex flex-col gap-3", isHero ? "px-6" : "px-5")}>
        <div className="flex items-center justify-between gap-2">
          <Text
            size="xs"
            variant="secondary"
            weight="medium"
            className="leading-none uppercase tracking-[0.08em]"
          >
            {label}
          </Text>
          {indicator ? (
            <span
              aria-hidden
              className={cn("h-1.5 w-1.5 rounded-full", statusDotClass[indicator])}
            />
          ) : null}
        </div>

        {isLoading ? (
          <div className={cn("flex items-center", isHero ? "h-12" : "h-9")}>
            <Loader size={isHero ? 24 : 18} />
          </div>
        ) : (
          <span
            className={cn(
              "font-semibold tabular-nums tracking-tight text-foreground leading-none",
              isHero ? "text-[40px]" : "text-3xl",
            )}
          >
            {fmtNumber(value)}
          </span>
        )}

        {hint ? (
          <Text size="xs" variant="muted" className="leading-tight">
            {hint}
          </Text>
        ) : null}
      </div>
    </Card>
  );
}
