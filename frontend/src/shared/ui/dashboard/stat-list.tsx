import type { ComponentType } from "react";

import { cn } from "@/shared/lib/utils";
import { Card } from "@/shared/ui/kit/card";
import { Loader } from "@/shared/ui/loader/loader";
import { Text } from "@/shared/ui/typography/text";

import { fmtNumber } from "./tones";

type Row = {
  label: string;
  value: number | null | undefined;
  /** Опциональная маленькая монохромная иконка слева */
  icon?: ComponentType<{ className?: string }>;
  /** Опциональные вложенные строки-детализация, рендерятся под основной строкой с отступом */
  subRows?: SubRow[];
};

type SubRow = {
  label: string;
  value: number | null | undefined;
  icon?: ComponentType<{ className?: string }>;
};

type StatListProps = {
  /** Заголовок панели */
  title?: string;
  /** Подпись справа от заголовка */
  caption?: string;
  rows: Row[];
  isLoading?: boolean;
  /** Подвал с агрегатом, например `Total` */
  footerLabel?: string;
  footerValue?: number | null | undefined;
  className?: string;
};

export function StatList({
  title,
  caption,
  rows,
  isLoading,
  footerLabel,
  footerValue,
  className,
}: StatListProps) {
  return (
    <Card
      className={cn(
        "bg-card border border-black/[0.06] py-0 gap-0",
        "shadow-[0_1px_0_0_rgba(15,23,42,0.02)] overflow-hidden",
        className,
      )}
    >
      {title || caption ? (
        <div className="flex items-baseline justify-between gap-3 px-5 pt-4 pb-3">
          {title ? (
            <Text size="sm" weight="semibold" className="leading-none">
              {title}
            </Text>
          ) : (
            <span />
          )}
          {caption ? (
            <Text size="xs" variant="muted" className="leading-tight">
              {caption}
            </Text>
          ) : null}
        </div>
      ) : null}

      <ul className="flex flex-col">
        {rows.map((row, idx) => {
          const hasSubRows = !isLoading && row.subRows && row.subRows.length > 0;
          return (
            <li
              key={row.label + idx}
              className={cn(
                "group flex flex-col",
                idx > 0 && "border-t border-black/[0.05]",
                "hover:bg-muted/40 transition-colors",
              )}
            >
              <div className="flex items-center justify-between gap-4 px-5 py-3">
                <span className="flex items-center gap-3 min-w-0">
                  {row.icon ? (
                    <row.icon className="h-3.5 w-3.5 text-muted-foreground/70 shrink-0" />
                  ) : null}
                  <Text size="sm" className="truncate leading-none">
                    {row.label}
                  </Text>
                </span>

                {isLoading ? (
                  <Loader size={14} />
                ) : (
                  <span className="font-semibold tabular-nums tracking-tight text-foreground text-sm">
                    {fmtNumber(row.value)}
                  </span>
                )}
              </div>

              {hasSubRows ? (
                <ul className="flex flex-col pb-2">
                  {row.subRows!.map((sub, subIdx) => (
                    <li
                      key={sub.label + subIdx}
                      className={cn(
                        "flex items-center justify-between gap-4 py-1 pr-5",
                        row.icon ? "pl-[3.25rem]" : "pl-10",
                      )}
                    >
                      <span className="flex items-center gap-2 min-w-0">
                        {sub.icon ? (
                          <sub.icon className="h-3 w-3 text-muted-foreground/60 shrink-0" />
                        ) : null}
                        <Text size="xs" variant="muted" className="truncate leading-none">
                          {sub.label}
                        </Text>
                      </span>
                      <span className="tabular-nums tracking-tight text-muted-foreground text-xs">
                        {fmtNumber(sub.value)}
                      </span>
                    </li>
                  ))}
                </ul>
              ) : null}
            </li>
          );
        })}
      </ul>

      {footerLabel != null ? (
        <div
          className={cn(
            "flex items-center justify-between gap-4 px-5 py-3",
            "border-t border-black/[0.06] bg-muted/30",
          )}
        >
          <Text
            size="xs"
            variant="secondary"
            weight="medium"
            className="leading-none uppercase tracking-[0.08em]"
          >
            {footerLabel}
          </Text>
          {isLoading ? (
            <Loader size={14} />
          ) : (
            <span className="font-semibold tabular-nums tracking-tight text-foreground text-sm">
              {fmtNumber(footerValue)}
            </span>
          )}
        </div>
      ) : null}
    </Card>
  );
}
