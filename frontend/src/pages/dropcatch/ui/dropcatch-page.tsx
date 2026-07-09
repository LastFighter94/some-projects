import { useEffect, useMemo, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";

import type { DropcatchListKey } from "@/entities/dropcatch/model/types";
import { DropcatchTable } from "@/widgets/dropcatch-table/ui/dropcatch-table";
import { DropcatchFiltersBar } from "@/widgets/dropcatch-filters-bar/ui/dropcatch-filters-bar";
import { DropcatchDashboard } from "@/widgets/dropcatch-dashboard/ui/dropcatch-dashboard";
import { HotDomainsTable } from "@/widgets/hot-domains-table/ui/hot-domains-table";
import { cn } from "@/shared/lib/utils";

const DROPCATCH_FILTERS_COLLAPSED_KEY = "dropcatch.filters.collapsed";

type DropcatchTab = "dashboard" | "hot-domains" | DropcatchListKey;

export default function DropcatchPage() {
  const { pathname } = useLocation();

  const [filtersCollapsed, setFiltersCollapsed] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    return window.localStorage.getItem(DROPCATCH_FILTERS_COLLAPSED_KEY) === "1";
  });

  useEffect(() => {
    if (typeof window === "undefined") return;
    window.localStorage.setItem(DROPCATCH_FILTERS_COLLAPSED_KEY, filtersCollapsed ? "1" : "0");
  }, [filtersCollapsed]);

  const tab = useMemo<DropcatchTab>(() => {
    const last = pathname.split("/").filter(Boolean).at(-1);
    if (last === "dashboard") return "dashboard";
    if (
      last === "hot-domains" ||
      last === "free" ||
      last === "backorder" ||
      last === "forsale" ||
      last === "auctions"
    ) {
      return last;
    }
    return "dashboard";
  }, [pathname]);

  const tabClass = (key: DropcatchTab) =>
    cn(
      "inline-flex h-9 items-center rounded-md px-3 text-sm font-regular transition-colors",
      "text-muted-foreground hover:bg-muted hover:text-foreground",
      tab === key &&
        "bg-primary text-primary-foreground hover:bg-primary/70 hover:text-primary-foreground",
    );

  const isDashboard = tab === "dashboard";
  const isHotDomains = tab === "hot-domains";
  const listKey = tab as DropcatchListKey;

  return (
    <div
      className={cn(
        "h-full grid gap-3",
        isDashboard ? "grid-rows-[auto_1fr]" : "grid-rows-[auto_auto_1fr]",
      )}
    >
      <div className="flex gap-3">
        <NavLink to="/dropcatch/dashboard" className={tabClass("dashboard")}>
          Dashboard
        </NavLink>
        <NavLink to="/dropcatch/hot-domains" className={tabClass("hot-domains")}>
          Hot Domains
        </NavLink>
        <NavLink to="/dropcatch/free" className={tabClass("free")}>
          Free Domains
        </NavLink>
        <NavLink to="/dropcatch/backorder" className={tabClass("backorder")}>
          Backorder Domains
        </NavLink>
        <NavLink to="/dropcatch/forsale" className={tabClass("forsale")}>
          Domain For Sale
        </NavLink>
        <NavLink to="/dropcatch/auctions" className={tabClass("auctions")}>
          Domains in auctions
        </NavLink>
      </div>

      {isDashboard ? (
        <DropcatchDashboard />
      ) : isHotDomains ? (
        <>
          <DropcatchFiltersBar
            listKey="hot-domains"
            collapsed={filtersCollapsed}
            onToggleCollapsed={() => setFiltersCollapsed((s) => !s)}
          />
          <HotDomainsTable />
        </>
      ) : (
        <>
          <DropcatchFiltersBar
            listKey={listKey}
            collapsed={filtersCollapsed}
            onToggleCollapsed={() => setFiltersCollapsed((s) => !s)}
          />
          <DropcatchTable key={listKey} listKey={listKey} />
        </>
      )}
    </div>
  );
}
