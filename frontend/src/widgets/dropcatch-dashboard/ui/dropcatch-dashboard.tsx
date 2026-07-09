import { useEffect, useMemo, useState } from "react";
import { Activity, Archive, Globe, Network, ScanSearch, ShieldAlert, Tag } from "lucide-react";
import { useNavigate } from "react-router-dom";

import { getDropcatchDashboard, getDashboardDomainStatuses } from "@/entities/dashboard/model/api";
import type {
  DropcatchDashboardDto,
  DashboardDomainStatusesDto,
  MainDashboardPeriod,
} from "@/entities/dashboard/model/types";
import { useMainDashboardStore } from "@/entities/dashboard/model/main-dashboard.store";
import { useAllDatabaseFiltersStore } from "@/features/search-features/model/store";
import { getMonitoringQueueStats } from "@/entities/monitoring/model/api";
import type { MonitoringQueueStatsDto } from "@/entities/monitoring/model/types";
import { getErrorMessage } from "@/shared/lib/get-error-message";

import {
  OneTimePool,
  PeriodSwitcher,
  StatCard,
  StatList,
  type StatusTone,
} from "@/shared/ui/dashboard";
import { Text } from "@/shared/ui/typography/text";
import { CheckErrorsCard } from "@/widgets/check-errors-card/ui/check-errors-card";
import { DashboardOverviewSection } from "./dashboard-overview-section";
import { DashboardCheckQueuesSection } from "./dashboard-check-queues-section";
import { DashboardServicesStatusSection } from "./dashboard-services-status-section";
import { DashboardTldStatsSection } from "./dashboard-tld-stats-section";
import { DashboardParsersSection } from "./dashboard-parsers-section";

async function fetchDomainStatuses(
  period: MainDashboardPeriod,
): Promise<DashboardDomainStatusesDto> {
  return getDashboardDomainStatuses(period);
}

type CheckKey = Exclude<keyof DropcatchDashboardDto["checks_performed"], "whois_by_service">;

type DomainStatusDef = {
  key: keyof DashboardDomainStatusesDto;
  label: string;
  hint: string;
  tone: StatusTone;
  /** navigate to this path on click */
  to?: string;
  /** set this status filter in all-database store before navigating */
  filterStatus?: string;
};

const DOMAIN_STATUS_DEFS: DomainStatusDef[] = [
  {
    key: "active",
    label: "Active",
    hint: "Not in blacklist",
    tone: "emerald",
    to: "/search/all-database",
    filterStatus: "monitoring",
  },
  {
    key: "monitoring",
    label: "Monitoring",
    hint: "Under monitoring",
    tone: "emerald",
    to: "/search/all-database",
    filterStatus: "monitoring",
  },
  {
    key: "redemption",
    label: "Redemption",
    hint: "In redemption period",
    tone: "rose",
    to: "/search/all-database",
    filterStatus: "redemption_period",
  },
  {
    key: "pending_delete",
    label: "Pending delete",
    hint: "About to be released",
    tone: "rose",
    to: "/search/all-database",
    filterStatus: "pending_delete",
  },
  {
    key: "blacklist",
    label: "Blacklist",
    hint: "Blocked domains",
    tone: "rose",
    to: "/search/all-database",
    filterStatus: "blacklist",
  },
  {
    key: "check_error",
    label: "Check error",
    hint: "Unclosed check errors",
    tone: "rose",
    to: "/check-errors",
  },
];

type CheckDef = {
  key: CheckKey;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
};

const CHECK_DEFS: CheckDef[] = [
  { key: "whois", label: "WHOIS", icon: ScanSearch },
  { key: "ahrefs", label: "Ahrefs", icon: Activity },
  { key: "web_archive", label: "Web Archive", icon: Archive },
  { key: "spam_blacklist", label: "Spam blacklist", icon: ShieldAlert },
  { key: "ns", label: "NS lookup", icon: Network },
  { key: "http", label: "HTTP probe", icon: Globe },
  { key: "for_sale", label: "For sale detection", icon: Tag },
];

const WHOIS_SERVICE_LABELS: Record<string, string> = {
  whoxy: "Whoxy",
  whoisxmlapi: "WhoisXMLAPI",
  unknown: "Unknown",
};

const ONE_TIME_FILTER_LABELS: Record<string, string> = {
  webarchive: "Web Archive",
  spam_blacklist: "Spam blacklist",
  ahrefs_check: "Ahrefs",
};

const ONE_TIME_FILTER_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  webarchive: Archive,
  spam_blacklist: ShieldAlert,
  ahrefs_check: Activity,
};

const ONE_TIME_FILTER_ORDER: string[] = ["webarchive", "spam_blacklist", "ahrefs_check"];

const QUEUE_REFRESH_MS = 15000;

export function DropcatchDashboard() {
  const period = useMainDashboardStore((s) => s.period);
  const setPeriod = useMainDashboardStore((s) => s.setPeriod);
  const navigate = useNavigate();
  const resetAllDbFilters = useAllDatabaseFiltersStore((s) => s.resetFilters);
  const setAllDbFilters = useAllDatabaseFiltersStore((s) => s.setFilters);

  const [data, setData] = useState<DropcatchDashboardDto | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const [domainStatuses, setDomainStatuses] = useState<DashboardDomainStatusesDto | null>(null);
  const [isDomainStatusesLoading, setIsDomainStatusesLoading] = useState(false);
  const [domainStatusesError, setDomainStatusesError] = useState<string | null>(null);

  const [queue, setQueue] = useState<MonitoringQueueStatsDto | null>(null);
  const [isQueueLoading, setIsQueueLoading] = useState<boolean>(false);
  const [queueError, setQueueError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      setIsLoading(true);
      setError(null);
      try {
        const payload = await getDropcatchDashboard();
        if (!cancelled) setData(payload);
      } catch (e) {
        if (!cancelled) setError(getErrorMessage(e));
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    let cancelled = false;
    let timer: ReturnType<typeof setTimeout> | null = null;

    const tick = async (showLoader: boolean) => {
      if (showLoader) setIsQueueLoading(true);
      try {
        const payload = await getMonitoringQueueStats();
        if (!cancelled) {
          setQueue(payload);
          setQueueError(null);
        }
      } catch (e) {
        if (!cancelled) setQueueError(getErrorMessage(e));
      } finally {
        if (!cancelled && showLoader) setIsQueueLoading(false);
        if (!cancelled) {
          timer = setTimeout(() => void tick(false), QUEUE_REFRESH_MS);
        }
      }
    };

    void tick(true);

    return () => {
      cancelled = true;
      if (timer) clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      setIsDomainStatusesLoading(true);
      setDomainStatusesError(null);
      try {
        const payload = await fetchDomainStatuses(period);
        if (!cancelled) setDomainStatuses(payload);
      } catch (e) {
        if (!cancelled) setDomainStatusesError(getErrorMessage(e));
      } finally {
        if (!cancelled) setIsDomainStatusesLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [period]);

  const checks = data?.checks_performed;

  const checksTotal = useMemo(() => {
    if (!checks) return null;
    return CHECK_DEFS.reduce((acc, def) => acc + (checks[def.key] ?? 0), 0);
  }, [checks]);

  const whoisSubRows = useMemo(() => {
    const byService = checks?.whois_by_service;
    if (!byService) return [];
    return Object.entries(byService)
      .sort((a, b) => (b[1] ?? 0) - (a[1] ?? 0))
      .map(([key, value]) => ({
        label: WHOIS_SERVICE_LABELS[key] ?? key,
        value,
      }));
  }, [checks]);

  const handleStatusClick = (def: DomainStatusDef) => {
    if (!def.to) return;
    if (def.filterStatus) {
      resetAllDbFilters();
      setAllDbFilters({ status: def.filterStatus });
    }
    navigate(def.to);
  };

  const oneTime = queue?.one_time;

  const oneTimeRows = useMemo(() => {
    const filters = oneTime?.filters ?? [];
    if (filters.length === 0) return [];
    const order = new Map(ONE_TIME_FILTER_ORDER.map((key, idx) => [key, idx]));
    return [...filters]
      .sort((a, b) => {
        const ai = order.get(a.filter) ?? Number.MAX_SAFE_INTEGER;
        const bi = order.get(b.filter) ?? Number.MAX_SAFE_INTEGER;
        if (ai !== bi) return ai - bi;
        return a.filter.localeCompare(b.filter);
      })
      .map((f) => ({
        key: f.filter,
        label: ONE_TIME_FILTER_LABELS[f.filter] ?? f.filter,
        pending: f.pending,
        deferred: f.deferred,
        icon: ONE_TIME_FILTER_ICONS[f.filter],
      }));
  }, [oneTime]);

  const oneTimeTotals = useMemo(() => {
    if (!oneTime) return null;
    return oneTime.filters.reduce(
      (acc, f) => ({
        pending: acc.pending + (f.pending ?? 0),
        deferred: acc.deferred + (f.deferred ?? 0),
      }),
      { pending: 0, deferred: 0 },
    );
  }, [oneTime]);

  return (
    <div className="h-full overflow-y-auto overflow-x-hidden scrollbar-thin pr-1">
      <div className="flex flex-col gap-8 pb-2">
        {/* Page header */}
        <header className="flex items-end justify-between gap-3 flex-wrap">
          <div className="flex flex-col gap-1.5">
            <Text size="xl" weight="semibold" className="leading-none tracking-tight">
              Dashboard
            </Text>
            <Text size="sm" variant="secondary" className="leading-tight">
              System-wide overview of the domain database and services.
            </Text>
          </div>
          <div className="flex items-center gap-3">
            <PeriodSwitcher value={period} onChange={setPeriod} />
          </div>
        </header>

        {/* Overview block */}
        <DashboardOverviewSection />

        {/* Section 1 — Domain statuses */}
        <section className="flex flex-col gap-3">
          <div className="flex flex-col gap-1">
            <Text size="md" weight="semibold" className="leading-none tracking-tight">
              Domain statuses
            </Text>
            <Text size="xs" variant="muted" className="leading-tight">
              Click a status to open the filtered domain table.
            </Text>
          </div>

          {domainStatusesError ? (
            <Text variant="danger" size="sm">
              {domainStatusesError}
            </Text>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3">
              {DOMAIN_STATUS_DEFS.map((def) => (
                <button
                  key={def.key}
                  type="button"
                  disabled={!def.to}
                  onClick={() => handleStatusClick(def)}
                  className="text-left disabled:cursor-default"
                >
                  <StatCard
                    label={def.label}
                    value={domainStatuses?.[def.key]}
                    hint={def.hint}
                    indicator={def.tone}
                    isLoading={isDomainStatusesLoading}
                    className={def.to ? "hover:border-black/[0.18]" : undefined}
                  />
                </button>
              ))}
            </div>
          )}
        </section>

        {/* Section 2 — Check queues */}
        <DashboardCheckQueuesSection />

        {/* Section 3 — Services status */}
        <DashboardServicesStatusSection />

        {/* Section 4 — Checks performed */}
        <section className="flex flex-col gap-3">
          <div className="flex items-baseline justify-between gap-3">
            <div className="flex flex-col gap-1">
              <Text size="md" weight="semibold" className="leading-none tracking-tight">
                Checks performed
              </Text>
              <Text size="xs" variant="muted" className="leading-tight">
                Independent counters — each check runs on its own schedule.
              </Text>
            </div>
          </div>

          {error ? (
            <Text variant="danger" size="sm">
              {error}
            </Text>
          ) : (
            <StatList
              rows={CHECK_DEFS.map((c) => ({
                label: c.label,
                value: checks?.[c.key],
                icon: c.icon,
                subRows: c.key === "whois" ? whoisSubRows : undefined,
              }))}
              isLoading={isLoading}
              footerLabel="Total"
              footerValue={checksTotal}
            />
          )}
        </section>

        {/* Section 5 — One-time checks (live) */}
        {!queueError ? (
          <section className="flex flex-col gap-3">
            <div className="flex items-baseline justify-between gap-3">
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2">
                  <Text size="md" weight="semibold" className="leading-none tracking-tight">
                    One-time checks
                  </Text>
                  <span className="relative inline-flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-500/60 opacity-75 animate-ping" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  </span>
                  <Text
                    size="xs"
                    variant="muted"
                    className="leading-none uppercase tracking-[0.08em]"
                  >
                    live
                  </Text>
                </div>
                <Text size="xs" variant="muted" className="leading-tight">
                  Per-filter progress for domains processed once through the pool.
                </Text>
              </div>
              {oneTimeTotals ? (
                <div className="flex items-center gap-3">
                  <Text size="xs" variant="muted">
                    Pending{" "}
                    <span className="font-semibold text-foreground tabular-nums">
                      {new Intl.NumberFormat("en-US").format(oneTimeTotals.pending)}
                    </span>
                  </Text>
                  <span aria-hidden className="h-1 w-1 rounded-full bg-muted-foreground/40" />
                  <Text size="xs" variant="muted">
                    Deferred{" "}
                    <span className="font-semibold text-foreground tabular-nums">
                      {new Intl.NumberFormat("en-US").format(oneTimeTotals.deferred)}
                    </span>
                  </Text>
                </div>
              ) : null}
            </div>

            <OneTimePool
              rows={oneTimeRows}
              isLoading={isQueueLoading && !oneTime}
              footerLabel="Pool total"
              footerValue={oneTime?.pool_total}
              emptyLabel="Pool is empty"
            />
          </section>
        ) : null}

        <CheckErrorsCard />

        {/* Section 6 — TLD stats */}
        <DashboardTldStatsSection />

        {/* Section 7 — Parsers */}
        <DashboardParsersSection />
      </div>
    </div>
  );
}
