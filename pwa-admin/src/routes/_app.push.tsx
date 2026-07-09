import * as React from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";

import { AppPage } from "@/components/layout/AppPage";
import { PushToolbar } from "@/components/push/list/push-toolbar";
import { PushCampaignTable } from "@/components/push/list/push-campaign-table";
import { PushEmptyState } from "@/components/push/list/push-empty-state";
import { StatCards } from "@/components/shared/stat-cards";
import { PRIMARY_BTN } from "@/components/pwa/pwa-outline-btn";
import { PwaPagination } from "@/components/pwa/pwa-pagination";
import { useCampaignsStore } from "@/store/use-campaigns-store";
import { useTags } from "@/hooks/use-tags";
import { getCountries } from "@/api/pwas";
import type { CampaignStatus, CampaignType } from "@/api/campaigns";
import type { SortOrder } from "@/components/ui/list-table";

type Country = { code: string; name: string };

function presetToRange(preset: string): {
  date_from: number | null;
  date_to: number | null;
} {
  if (!preset) return { date_from: null, date_to: null };
  const now = new Date();
  const endOfDay = Math.floor(
    new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate(),
      23,
      59,
      59,
    ).getTime() / 1000,
  );
  if (preset === "today") {
    const startOfDay = Math.floor(
      new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime() /
        1000,
    );
    return { date_from: startOfDay, date_to: endOfDay };
  }
  if (preset === "week") {
    const day = now.getDay();
    const startOfWeek = Math.floor(
      new Date(
        now.getFullYear(),
        now.getMonth(),
        now.getDate() - (day === 0 ? 6 : day - 1),
      ).getTime() / 1000,
    );
    return { date_from: startOfWeek, date_to: endOfDay };
  }
  if (preset === "month") {
    const startOfMonth = Math.floor(
      new Date(now.getFullYear(), now.getMonth(), 1).getTime() / 1000,
    );
    return { date_from: startOfMonth, date_to: endOfDay };
  }
  return { date_from: null, date_to: null };
}

export const Route = createFileRoute("/_app/push")({
  component: PushPage,
  staticData: {
    breadcrumbs: [{ label: "Push рассылки" }],
  },
});

function PushPage() {
  const storeFetch = useCampaignsStore((s) => s.fetch);
  const storeSetFilters = useCampaignsStore((s) => s.setFilters);
  const items = useCampaignsStore((s) => s.items);
  const total = useCampaignsStore((s) => s.total);
  const loading = useCampaignsStore((s) => s.loading);
  const error = useCampaignsStore((s) => s.error);
  const page = useCampaignsStore((s) => s.page);
  const perPage = useCampaignsStore((s) => s.perPage);
  const filters = useCampaignsStore((s) => s.filters);
  const counts = useCampaignsStore((s) => s.counts);

  const tags = useTags();
  const [countries, setCountries] = React.useState<Country[]>([]);
  const [searchQuery, setSearchQuery] = React.useState("");
  const [datePreset, setDatePreset] = React.useState("");
  const searchTimer = React.useRef<ReturnType<typeof setTimeout>>(undefined);

  React.useEffect(() => {
    storeFetch();
    getCountries()
      .then((res) => setCountries(res.countries))
      .catch(() => {});
    return () => clearTimeout(searchTimer.current);
  }, [storeFetch]);

  const statCards = React.useMemo(
    () => [
      { label: "Всего рассылок", value: counts?.total ?? total },
      { label: "Активных", value: counts?.active ?? 0 },
      { label: "Запланировано", value: counts?.scheduled ?? 0 },
      { label: "Завершено", value: counts?.done ?? 0 },
    ],
    [counts, total],
  );

  const handleType = React.useCallback(
    (type: CampaignType) => {
      storeSetFilters({ type });
      storeFetch();
    },
    [storeSetFilters, storeFetch],
  );

  const handleStatus = React.useCallback(
    (status: CampaignStatus | "all") => {
      storeSetFilters({ status });
      storeFetch();
    },
    [storeSetFilters, storeFetch],
  );

  const handleQuery = React.useCallback(
    (q: string) => {
      setSearchQuery(q);
      clearTimeout(searchTimer.current);
      searchTimer.current = setTimeout(() => {
        storeSetFilters({ q });
        storeFetch();
      }, 300);
    },
    [storeSetFilters, storeFetch],
  );

  const handleTag = React.useCallback(
    (tag: string) => {
      storeSetFilters({ tag });
      storeFetch();
    },
    [storeSetFilters, storeFetch],
  );

  const handleCountry = React.useCallback(
    (country: string) => {
      storeSetFilters({ country });
      storeFetch();
    },
    [storeSetFilters, storeFetch],
  );

  const handleDatePreset = React.useCallback(
    (preset: string) => {
      setDatePreset(preset);
      storeSetFilters(presetToRange(preset));
      storeFetch();
    },
    [storeSetFilters, storeFetch],
  );

  const handlePageChange = React.useCallback(
    (p: number) => {
      storeFetch({ page: p });
    },
    [storeFetch],
  );

  const handlePerPageChange = React.useCallback(
    (n: number) => {
      storeFetch({ perPage: n });
    },
    [storeFetch],
  );

  const handleSortChange = React.useCallback(
    (key: string, order: SortOrder) => {
      storeSetFilters({
        sort: key as Parameters<typeof storeSetFilters>[0]["sort"],
        order,
      });
      storeFetch();
    },
    [storeSetFilters, storeFetch],
  );

  const isEmpty =
    !loading &&
    items.length === 0 &&
    filters.status === "all" &&
    !filters.q &&
    !filters.tag &&
    !filters.country &&
    !filters.date_from;

  return (
    <AppPage>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div
          role="heading"
          aria-level={1}
          className="text-2xl font-semibold tracking-tight text-foreground"
        >
          Push-рассылки
        </div>
        <Link
          to="/push/create"
          className={cn(PRIMARY_BTN, "w-full justify-center sm:w-auto")}
        >
          Создать рассылку
          <Plus className="size-3.5 shrink-0" />
        </Link>
      </div>

      <StatCards cards={statCards} loading={loading && counts === null} />

      <div className="flex min-w-0 flex-col gap-6">
        <PushToolbar
          type={filters.type}
          onType={handleType}
          status={filters.status}
          onStatus={handleStatus}
          query={searchQuery}
          onQuery={handleQuery}
          tag={filters.tag}
          onTag={handleTag}
          tags={tags}
          country={filters.country}
          onCountry={handleCountry}
          countries={countries}
          datePreset={datePreset}
          onDatePreset={handleDatePreset}
        />

        <PushCampaignTable
          rows={items}
          loading={loading}
          error={error}
          sort={filters.sort}
          order={filters.order}
          onSortChange={handleSortChange}
          emptyState={
            isEmpty ? (
              <PushEmptyState type={"empty"} />
            ) : (
              <PushEmptyState type={"filters"} />
            )
          }
        />

        <div className="min-w-0">
          <PwaPagination
            total={total}
            pageSize={perPage}
            onPageSize={handlePerPageChange}
            page={page}
            onPage={handlePageChange}
          />
        </div>
      </div>
    </AppPage>
  );
}
