import * as React from "react";
import { Link } from "@tanstack/react-router";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import { AppPage } from "@/components/layout/AppPage";
import { DomainTable } from "@/components/domains/domain-table";
import { DomainEmptyState } from "@/components/domains/domain-empty-state";
import { DomainToolbar } from "@/components/domains/domain-toolbar";
import { StatCards } from "@/components/shared/stat-cards";
import { PRIMARY_BTN } from "@/components/pwa/pwa-outline-btn";
import { PwaPagination } from "@/components/pwa/pwa-pagination";
import { useDomainsStore } from "@/store/use-domains-store";
import type { DomainListParams, DomainStatus } from "@/api/domains";

export function DomainsPage() {
  const fetch = useDomainsStore((s) => s.fetch);
  const setFilters = useDomainsStore((s) => s.setFilters);
  const setPage = useDomainsStore((s) => s.setPage);
  const setPerPage = useDomainsStore((s) => s.setPerPage);
  const items = useDomainsStore((s) => s.items);
  const total = useDomainsStore((s) => s.total);
  const loading = useDomainsStore((s) => s.loading);
  const error = useDomainsStore((s) => s.error);
  const page = useDomainsStore((s) => s.page);
  const perPage = useDomainsStore((s) => s.perPage);
  const filters = useDomainsStore((s) => s.filters);
  const counts = useDomainsStore((s) => s.counts);

  const searchTimer = React.useRef<ReturnType<typeof setTimeout>>(undefined);
  const [searchQuery, setSearchQuery] = React.useState("");
  const [freeFilter, setFreeFilter] = React.useState<"all" | "free">("all");

  React.useEffect(() => {
    fetch();
    return () => clearTimeout(searchTimer.current);
  }, [fetch]);

  const STAT_CARDS = [
    { label: "Всего доменов", value: counts?.total ?? total },
    { label: "Подключены", value: counts?.active ?? 0 },
    { label: "Ожидают NS", value: counts?.pending_ns ?? 0 },
    { label: "Свободны", value: counts?.free ?? 0 },
  ] as const;

  const handleQuery = React.useCallback(
    (q: string) => {
      setSearchQuery(q);
      clearTimeout(searchTimer.current);
      searchTimer.current = setTimeout(() => {
        setFilters({ q: q || undefined });
        fetch();
      }, 300);
    },
    [setFilters, fetch],
  );

  const handleStatus = React.useCallback(
    (value: string) => {
      setFilters({
        status: value === "all" ? undefined : (value as DomainStatus),
      });
      fetch();
    },
    [setFilters, fetch],
  );

  const handleFreeFilter = React.useCallback(
    (value: "all" | "free") => {
      setFreeFilter(value);
      setFilters({ free: value === "free" ? true : undefined });
      fetch();
    },
    [setFilters, fetch],
  );

  const handlePageChange = React.useCallback(
    (p: number) => {
      setPage(p);
      fetch();
    },
    [setPage, fetch],
  );

  const handlePageSize = React.useCallback(
    (n: number) => {
      setPerPage(n);
      fetch();
    },
    [setPerPage, fetch],
  );

  const handleSortChange = React.useCallback(
    (key: NonNullable<DomainListParams["sort"]>, order: "asc" | "desc") => {
      setFilters({ sort: key, order });
      fetch();
    },
    [setFilters, fetch],
  );

  const isEmpty =
    !loading &&
    items.length === 0 &&
    !filters.status &&
    !filters.q &&
    freeFilter === "all";

  return (
    <AppPage>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div
          role="heading"
          aria-level={1}
          className="text-2xl font-semibold tracking-tight text-foreground"
        >
          Домены
        </div>
        <Link
          to="/domains/create"
          className={cn(PRIMARY_BTN, "w-full justify-center sm:w-auto")}
        >
          Создать домен
          <Plus className="size-3.5 shrink-0" />
        </Link>
      </div>

      <StatCards cards={STAT_CARDS} loading={loading && counts === null} />

      <div className="flex min-w-0 flex-col gap-6">
        <DomainToolbar
          query={searchQuery}
          onQuery={handleQuery}
          status={filters.status ?? "all"}
          onStatus={handleStatus}
          freeFilter={freeFilter}
          onFreeFilter={handleFreeFilter}
        />

        <DomainTable
          rows={items}
          loading={loading}
          error={error}
          emptyState={<DomainEmptyState type={isEmpty ? "empty" : "filters"} />}
          sort={filters.sort}
          order={filters.order}
          onSortChange={handleSortChange}
        />

        <div className="min-w-0">
          <PwaPagination
            total={total}
            pageSize={perPage}
            onPageSize={handlePageSize}
            page={page}
            onPage={handlePageChange}
          />
        </div>
      </div>
    </AppPage>
  );
}
