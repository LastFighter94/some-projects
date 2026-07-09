import * as React from "react";
import { SidebarInset } from "@/components/ui/sidebar";
import { SiteHeader } from "@/components/site-header";
import { cn } from "@/lib/utils";

export function AppPage({
  children,
  actions,
  className,
}: {
  children: React.ReactNode;
  actions?: React.ReactNode;
  className?: string;
}) {
  return (
    <SidebarInset className="min-w-0">
      <SiteHeader actions={actions} />
      <div
        className={cn(
          "flex min-w-0 flex-1 flex-col gap-6 px-6 pb-8 pt-6",
          className,
        )}
      >
        {children}
      </div>
    </SidebarInset>
  );
}
