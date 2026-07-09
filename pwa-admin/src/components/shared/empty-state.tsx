import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type EmptyStateProps = {
  icon: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  className?: string;
};

export function EmptyState({
  icon,
  title,
  description,
  action,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "mx-9.5 flex flex-col items-center text-center",
        action && "gap-6",
        className,
      )}
    >
      <div className="flex flex-col items-center gap-2">
        <div className="flex size-10 items-center justify-center rounded-[10px] bg-muted text-foreground [&_svg]:size-6">
          {icon}
        </div>
        <h3 className="text-base font-semibold text-foreground">{title}</h3>
        {description ? (
          <p className="max-w-[384px] text-wrap text-sm text-muted-foreground">
            {description}
          </p>
        ) : null}
      </div>
      {action}
    </div>
  );
}
