import { Clock3 } from "lucide-react";

import { cn } from "@/shared/lib/utils";
import { Text } from "@/shared/ui/typography/text";

type PeriodMetaProps = {
  /** Например: "Last 24 hours" */
  primary?: string;
  /** Например: "14 Apr 12:00 → 15 Apr 12:00" */
  secondary?: string;
  className?: string;
};

export function PeriodMeta({ primary = "Last 24 hours", secondary, className }: PeriodMetaProps) {
  return (
    <div className={cn("flex items-center gap-2 text-muted-foreground", className)}>
      <Clock3 className="h-3.5 w-3.5 shrink-0" />
      <Text size="xs" variant="secondary" className="leading-tight">
        <span className="font-medium text-foreground/80">{primary}</span>
        {secondary ? (
          <>
            <span className="mx-1.5 opacity-50">·</span>
            <span className="tabular-nums">{secondary}</span>
          </>
        ) : null}
      </Text>
    </div>
  );
}
