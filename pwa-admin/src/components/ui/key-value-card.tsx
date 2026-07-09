import * as React from "react";
import { cn } from "@/lib/utils";

export type KeyValueItem = {
  label: string;
  value: React.ReactNode;
};

type KeyValueCardProps = {
  items: KeyValueItem[];
  className?: string;
};

export function KeyValueCard({ items, className }: KeyValueCardProps) {
  return (
    <div
      className={cn(
        "rounded-xl border border-border bg-card p-4 shadow-sm",
        className,
      )}
    >
      <dl className="flex flex-col gap-3">
        {items.map((item, index) => (
          <div
            key={`${item.label}-${index}`}
            className="flex items-center justify-between gap-4"
          >
            <dt className="shrink-0 text-sm text-muted-foreground">
              {item.label}
            </dt>
            <dd className="min-w-0 text-right text-sm text-foreground">
              {item.value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
