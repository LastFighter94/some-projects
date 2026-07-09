import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function TableStatePanel({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex items-center justify-center rounded-lg border border-[#E5E5E5] bg-card dark:border-[#222636]",
        className,
      )}
    >
      {children}
    </div>
  );
}
