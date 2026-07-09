import { NavLink, Outlet } from "react-router-dom";

import { cn } from "@/shared/lib/utils";

export default function AuctionModuleLayout() {
  return (
    <div className="grid h-full min-h-0 grid-rows-[auto_auto_1fr] gap-3 overflow-hidden">
      <h1 className="text-xl font-semibold tracking-tight">Auction</h1>
      <nav className="flex flex-wrap gap-2 border-b border-border pb-2 shrink-0">
        <NavLink
          to="/modules/auction/sources"
          className={({ isActive }) =>
            cn(
              "inline-flex h-9 items-center rounded-md px-3 text-sm font-medium transition-colors",
              isActive
                ? "bg-primary text-primary-foreground hover:bg-primary/70 hover:text-primary-foreground"
                : "text-muted-foreground hover:bg-muted hover:text-foreground",
            )
          }
        >
          Sources
        </NavLink>
        <NavLink
          to="/modules/auction/runs"
          className={({ isActive }) =>
            cn(
              "inline-flex h-9 items-center rounded-md px-3 text-sm font-medium transition-colors",
              isActive
                ? "bg-primary text-primary-foreground hover:bg-primary/70 hover:text-primary-foreground"
                : "text-muted-foreground hover:bg-muted hover:text-foreground",
            )
          }
        >
          Runs
        </NavLink>
        <NavLink
          to="/modules/auction/matches"
          className={({ isActive }) =>
            cn(
              "inline-flex h-9 items-center rounded-md px-3 text-sm font-medium transition-colors",
              isActive
                ? "bg-primary text-primary-foreground hover:bg-primary/70 hover:text-primary-foreground"
                : "text-muted-foreground hover:bg-muted hover:text-foreground",
            )
          }
        >
          Matches
        </NavLink>
      </nav>
      <div className="min-h-0 overflow-hidden flex flex-col">
        <Outlet />
      </div>
    </div>
  );
}
