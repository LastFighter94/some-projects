import { useMemo } from "react";

import { DomainsTableWithAuction } from "@/widgets/domains-tables/ui/domains-table-with-auction";
import { Button } from "@/shared/ui/kit/button";
import { cn } from "@/shared/lib/utils";
import { getDomains } from "@/entities/domain/model/upload.api";
import { useAllDatabaseFiltersStore } from "@/features/search-features/model/store";

type SubTabKey = "waiting" | "blacklisted" | "verified";

const SUB_TAB_STATUS: Record<SubTabKey, string> = {
  waiting: "new,filtering",
  blacklisted: "blacklist",
  verified: "monitoring",
};

function detectActiveSubTab(status: string | undefined): SubTabKey {
  if (!status) return "verified";
  if (status === SUB_TAB_STATUS.blacklisted) return "blacklisted";
  if (status === SUB_TAB_STATUS.waiting) return "waiting";
  if (status === SUB_TAB_STATUS.verified) return "verified";
  if (status.includes("blacklist")) return "blacklisted";
  if (status.includes("new") || status.includes("filtering")) return "waiting";
  if (status.includes("monitoring")) return "verified";
  return "verified";
}

export function AllDatabaseTable() {
  const filters = useAllDatabaseFiltersStore((s) => s.filters);
  const setFilters = useAllDatabaseFiltersStore((s) => s.setFilters);
  const setPage = useAllDatabaseFiltersStore((s) => s.setPage);

  const activeSub = useMemo(() => detectActiveSubTab(filters.status), [filters.status]);

  const tabClass = (key: SubTabKey) =>
    cn(
      "h-9 px-3 text-sm",
      activeSub === key
        ? "bg-primary text-primary-foreground hover:bg-primary/70 hover:text-primary-foreground"
        : "text-muted-foreground hover:text-foreground",
    );

  const setSub = (key: SubTabKey) => {
    setPage(1);
    setFilters({ status: SUB_TAB_STATUS[key] });
  };

  const subTabs = (
    <div className="flex flex-wrap gap-2">
      <Button variant="ghost" className={tabClass("waiting")} onClick={() => setSub("waiting")}>
        Waiting for blacklist check
      </Button>
      <Button
        variant="ghost"
        className={tabClass("blacklisted")}
        onClick={() => setSub("blacklisted")}
      >
        Blacklisted
      </Button>
      <Button variant="ghost" className={tabClass("verified")} onClick={() => setSub("verified")}>
        Verified
      </Button>
    </div>
  );

  return (
    <DomainsTableWithAuction
      fetcher={getDomains}
      store={useAllDatabaseFiltersStore}
      queryScope="all-database"
      csvFileName="all-database"
      topSlot={subTabs}
    />
  );
}
