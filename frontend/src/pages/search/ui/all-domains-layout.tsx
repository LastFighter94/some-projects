import { useEffect, useMemo } from "react";
import { NavLink, Outlet, useLocation } from "react-router-dom";

import { cn } from "@/shared/lib/utils";
import { useDomainDetailsStore } from "@/entities/domain/model/domain-details.store";
import { useSearchViewStore } from "@/pages/search/model/search-view.store";

type TabKey = "all-database" | "parser" | "ahrefs";

export function AllDomainsLayout() {
  const { pathname } = useLocation();
  const clearDetails = useDomainDetailsStore((s) => s.clear);
  const backToTable = useSearchViewStore((s) => s.backToTable);

  useEffect(() => {
    backToTable();
    clearDetails();
  }, [backToTable, clearDetails]);

  const tab = useMemo<TabKey>(() => {
    const last = pathname.split("/").filter(Boolean).at(-1);
    if (last === "parser") return "parser";
    if (last === "ahrefs") return "ahrefs";
    return "all-database";
  }, [pathname]);

  const tabClass = (key: TabKey) =>
    cn(
      "inline-flex h-9 items-center rounded-md px-3 text-sm font-regular transition-colors",
      "text-muted-foreground hover:bg-muted hover:text-foreground",
      tab === key &&
        "bg-primary text-primary-foreground hover:bg-primary/70 hover:text-primary-foreground",
    );

  return (
    <div className="h-full grid grid-rows-[auto_1fr] gap-3 min-h-0">
      <div className="flex gap-3">
        <NavLink to="/search/all-database" className={tabClass("all-database")}>
          All Database
        </NavLink>
        <NavLink to="/search/parser" className={tabClass("parser")}>
          Parser Database
        </NavLink>
        <NavLink to="/search/ahrefs" className={tabClass("ahrefs")}>
          Ahrefs Upload Database
        </NavLink>
      </div>
      <Outlet />
    </div>
  );
}
