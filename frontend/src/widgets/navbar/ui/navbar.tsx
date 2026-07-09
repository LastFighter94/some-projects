import * as React from "react";
import { Database, Settings, Download, LogOut, Crosshair, Component } from "lucide-react";

import { cn } from "@/shared/lib/utils";
import {
  isAllDomainsNavbarActive,
  isDropcatchNavbarActive,
} from "@/shared/lib/domain-details-location";
import { Button } from "@/shared/ui/kit/button/button";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { Text } from "@/shared/ui/typography/text";
import {
  canEditDomains,
  canSeeAllDomainsTab,
  canSeeModulesTab,
  hasMinRole,
  isSuperAdmin,
  useCurrentUser,
} from "@/entities/auth";
import { useLogout } from "@/features/auth";
import { useTeamSilentQuery, useTeamsQuery } from "@/features/teams/model/queries";

type NavKey = "dropcatch" | "sandbox" | "settings" | "download" | "modules";

type Item = {
  key: NavKey;
  label: string;
  icon: React.ElementType;
};

const leftItems: Item[] = [
  { key: "dropcatch", label: "DropCatch", icon: Crosshair },
  { key: "sandbox", label: "All Domains", icon: Database },
  { key: "settings", label: "Settings", icon: Settings },
];

const rightItems: Item[] = [
  { key: "download", label: "Upload", icon: Download },
  { key: "modules", label: "Modules", icon: Component },
];

function Divider() {
  return <div className="mx-2 h-6 w-px bg-border" />;
}

const routes: Record<NavKey, string> = {
  dropcatch: "/dropcatch",
  sandbox: "/search",
  settings: "/settings",
  download: "/download",
  modules: "/modules",
};

function NavItemLink({ item }: { item: Item }) {
  const Icon = item.icon;
  const location = useLocation();
  const end =
    item.key === "download" ||
    item.key === "settings" ||
    item.key === "modules" ||
    item.key === "dropcatch" ||
    item.key === "sandbox"
      ? false
      : true;

  const manualActive =
    item.key === "dropcatch"
      ? isDropcatchNavbarActive(location.pathname, location.state)
      : item.key === "sandbox"
        ? isAllDomainsNavbarActive(location.pathname, location.state)
        : null;

  return (
    <NavLink
      to={routes[item.key]}
      end={end}
      className={({ isActive }) =>
        cn(
          "inline-flex h-8 items-center gap-2 rounded-md px-3 text-sm font-regular transition-colors",
          "text-muted-foreground hover:bg-muted hover:text-foreground",
          (manualActive !== null ? manualActive : isActive) &&
            "bg-primary text-primary-foreground hover:bg-primary/70 hover:text-primary-foreground",
        )
      }
    >
      <Icon className="h-4 w-4" />
      <span className="whitespace-nowrap">{item.label}</span>
    </NavLink>
  );
}

export function Navbar() {
  const user = useCurrentUser();
  const logout = useLogout();
  const navigate = useNavigate();

  const teamsQuery = useTeamsQuery({ enabled: isSuperAdmin(user) });
  const myTeamQuery = useTeamSilentQuery(
    !isSuperAdmin(user) && user?.team_id != null ? user.team_id : null,
  );

  const teamName =
    user?.team_id == null
      ? null
      : isSuperAdmin(user)
        ? (teamsQuery.data?.find((t) => t.id === user.team_id)?.name ?? null)
        : (myTeamQuery.data?.name ?? null);

  const showSettings = hasMinRole(user, "team_admin");

  const visibleLeftItems = leftItems.filter((item) => {
    if (item.key === "sandbox") return canSeeAllDomainsTab(user);
    if (item.key === "settings") return showSettings;
    return true;
  });

  const visibleRightItems = rightItems.filter((item) => {
    if (item.key === "modules") return canSeeModulesTab(user);
    if (item.key === "download") return canEditDomains(user);
    return true;
  });

  const subtitle = teamName ?? "";

  return (
    <header className="w-full">
      <div className="mx-auto max-w">
        <div
          className={cn(
            "flex items-center justify-between h-16.5",
            "rounded-md border border-border bg-card px-2 py-2 pl-[14px]",
          )}
        >
          <div className="flex items-center">
            <Text className="mr-4" size="xl" weight="semibold">
              PBN.BOT
            </Text>

            <div className="flex items-center gap-3">
              {visibleLeftItems.map((item) => (
                <NavItemLink key={item.key} item={item} />
              ))}
            </div>

            {visibleRightItems.length > 0 ? <Divider /> : null}

            <div className="flex items-center gap-3">
              {visibleRightItems.map((item) => (
                <NavItemLink key={item.key} item={item} />
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2">
            {user ? (
              <button
                type="button"
                onClick={() => navigate("/settings/profile")}
                className={cn(
                  "flex flex-col items-end justify-center text-right rounded-md px-2 py-1 max-w-[260px]",
                  "transition-colors hover:bg-muted",
                )}
                title="Open profile"
              >
                <span className="text-sm font-medium leading-tight truncate w-full">
                  {user.email}
                </span>
                {subtitle ? (
                  <span className="text-xs text-muted-foreground leading-tight truncate w-full">
                    {subtitle}
                  </span>
                ) : null}
              </button>
            ) : null}

            <Button
              variant={"ghost"}
              type="button"
              className={cn(
                "inline-flex h-10 w-10 items-center justify-center rounded-xl transition-colors",
                "text-muted-foreground hover:bg-muted hover:text-foreground",
              )}
              aria-label="Log out"
              onClick={() => {
                void logout();
              }}
            >
              <LogOut className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
