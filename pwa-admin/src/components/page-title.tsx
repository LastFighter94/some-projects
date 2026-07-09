import { cn } from "@/lib/utils.ts";
import * as React from "react";

/** Заголовок страницы, с возможной подписью и контентом в правой части */
export function PageTitle({
  title,
  description,
  withUnderline,
  children,
}: {
  title?: string;
  description?: string;
  withUnderline?: boolean;
  children?: React.ReactNode;
}) {
  return (
    <div
      className={cn("mb-2 flex items-end justify-between", {
        "relative pb-7.5": withUnderline,
      })}
    >
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold text-foreground dark:text-1">
          {title}
        </h1>

        {description && <p className="text-sm text-2">{description}</p>}
      </div>

      <div>{children}</div>
      {withUnderline && (
        <div className="absolute bottom-0 left-0 w-full h-[1px] shadow-sh-light bg-sidebar-border dark:bg-muted" />
      )}
    </div>
  );
}
