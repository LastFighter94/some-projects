import * as React from "react";
import { Link } from "@tanstack/react-router";
import { Separator } from "@/components/ui/separator";
import { SidebarTrigger } from "@/components/ui/sidebar";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { ThemeToggle } from "@/components/theme-toggle";
import { useBreadcrumbs } from "@/hooks/use-breadcrumbs";

export function SiteHeader({ actions }: { actions?: React.ReactNode }) {
  const crumbs = useBreadcrumbs();

  return (
    <header className="flex shrink-0 h-14 items-center gap-3 bg-background px-6 w-full">
      <SidebarTrigger className="size-8 text-muted-foreground" />
      <Separator orientation="vertical" className="h-5 my-auto" />
      <ThemeToggle />
      <Separator orientation="vertical" className="h-5 my-auto" />
      {crumbs.length > 0 ? (
        <Breadcrumb>
          <BreadcrumbList className="gap-2 text-sm tracking-normal normal-case sm:gap-2">
            {crumbs.map((crumb, i) => {
              const isLast = i === crumbs.length - 1;
              return (
                <React.Fragment key={i}>
                  {i > 0 && <BreadcrumbSeparator />}
                  <BreadcrumbItem>
                    {isLast ? (
                      <BreadcrumbPage className="text-foreground">
                        {crumb.label}
                      </BreadcrumbPage>
                    ) : crumb.href ? (
                      <BreadcrumbLink asChild className="text-muted-foreground">
                        <Link to={crumb.href}>{crumb.label}</Link>
                      </BreadcrumbLink>
                    ) : (
                      <span className="text-muted-foreground">
                        {crumb.label}
                      </span>
                    )}
                  </BreadcrumbItem>
                </React.Fragment>
              );
            })}
          </BreadcrumbList>
        </Breadcrumb>
      ) : null}
      <div className="ml-auto flex shrink-0 flex-nowrap items-center gap-3">
        {actions}
      </div>
    </header>
  );
}
