import type * as React from "react";

export function PwaTagChip({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-md border border-border bg-muted/50 px-2 py-0.5 text-xs font-medium text-foreground/80">
      {children}
    </span>
  );
}
