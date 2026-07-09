import { useEffect, useMemo } from "react";
import { useSearchParams } from "react-router-dom";

import { Button } from "@/shared/ui/kit/button";
import { cn } from "@/shared/lib/utils";
import { hasMinRole, isSuperAdmin, useCurrentUser, type AuthUser } from "@/entities/auth";
import { ApiBudgetAdjust } from "@/widgets/api-budget-adjust/ui/api-budget-adjust";
import { ApiUsageChart } from "@/widgets/api-usage-chart/ui/api-usage-chart";
import { ApiUsageSummary } from "@/widgets/api-usage-summary/ui/api-usage-summary";
import { ChangeRequestsList } from "@/widgets/change-requests-list/ui/change-requests-list";
import { FilterLimitsTable } from "@/widgets/filter-limits-table/ui/filter-limits-table";
import { usePendingChangeRequestsQuery } from "@/features/change-requests-admin/model/queries";

type TabKey = "daily" | "approvals" | "adjustment" | "usage";

type TabDef = {
  key: TabKey;
  label: string;
  isVisible: (user: AuthUser | null) => boolean;
};

const TABS: TabDef[] = [
  { key: "daily", label: "Daily limits", isVisible: (u) => hasMinRole(u, "team_admin") },
  { key: "approvals", label: "Approvals", isVisible: (u) => hasMinRole(u, "team_admin") },
  { key: "adjustment", label: "Manual adjustment", isVisible: isSuperAdmin },
  { key: "usage", label: "Usage", isVisible: (u) => hasMinRole(u, "team_admin") },
];

function isTabKey(value: string | null): value is TabKey {
  return value === "daily" || value === "approvals" || value === "adjustment" || value === "usage";
}

export default function LimitsPage() {
  const user = useCurrentUser();
  const [searchParams, setSearchParams] = useSearchParams();

  const visibleTabs = useMemo(() => TABS.filter((t) => t.isVisible(user)), [user]);

  const tabFromUrl = searchParams.get("tab");
  const activeTab: TabKey | null = useMemo(() => {
    if (isTabKey(tabFromUrl) && visibleTabs.some((t) => t.key === tabFromUrl)) {
      return tabFromUrl;
    }
    return visibleTabs[0]?.key ?? null;
  }, [tabFromUrl, visibleTabs]);

  useEffect(() => {
    if (!activeTab) return;
    if (tabFromUrl !== activeTab) {
      const next = new URLSearchParams(searchParams);
      next.set("tab", activeTab);
      setSearchParams(next, { replace: true });
    }
  }, [activeTab, tabFromUrl, searchParams, setSearchParams]);

  const pendingQuery = usePendingChangeRequestsQuery();
  const pendingCount = pendingQuery.data?.total ?? pendingQuery.data?.items?.length ?? 0;

  const setTab = (key: TabKey) => {
    const next = new URLSearchParams(searchParams);
    next.set("tab", key);
    setSearchParams(next, { replace: false });
  };

  const tabBtn = (key: TabKey) =>
    cn(
      "h-9 px-3 text-sm",
      activeTab === key
        ? "bg-primary text-primary-foreground hover:bg-primary/70 hover:text-primary-foreground"
        : "text-muted-foreground hover:text-foreground",
    );

  if (!activeTab) {
    return (
      <div className="h-full overflow-auto">
        <p className="p-6 text-sm text-muted-foreground">No sections available for your role.</p>
      </div>
    );
  }

  return (
    <div className="h-full overflow-auto">
      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center gap-1.5">
          {visibleTabs.map((tab) => (
            <Button
              key={tab.key}
              type="button"
              variant="ghost"
              className={tabBtn(tab.key)}
              onClick={() => setTab(tab.key)}
            >
              {tab.label}
              {tab.key === "approvals" && pendingCount > 0 ? (
                <span className="ml-1.5 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-amber-100 px-1.5 text-xs font-semibold text-amber-700 dark:bg-amber-900/60 dark:text-amber-200">
                  {pendingCount}
                </span>
              ) : null}
            </Button>
          ))}
        </div>

        {activeTab === "daily" ? (
          <FilterLimitsTable onNavigateToApprovals={() => setTab("approvals")} />
        ) : null}
        {activeTab === "approvals" ? <ChangeRequestsList /> : null}
        {activeTab === "adjustment" ? <ApiBudgetAdjust /> : null}
        {activeTab === "usage" ? (
          <div className="flex flex-col gap-4">
            <ApiUsageSummary />
            <ApiUsageChart />
          </div>
        ) : null}
      </div>
    </div>
  );
}
