import { AlertTriangle, Ban, Database, ExternalLink, Gavel, Globe, User } from "lucide-react";

import { fmtAuctionMoney } from "@/entities/auction/lib/format-auction";
import type { AuctionMatchItemDto } from "@/entities/auction/model/types";
import { useDomainDetailsStore } from "@/entities/domain/model/domain-details.store";
import { formatWhoisStatus } from "@/entities/domain/lib/format-whois-status";
import {
  normalizeCrawlerSourceUrl,
  parseExportDateFromFileName,
} from "@/entities/domain/lib/parse-source-file-date";
import type { DomainSource, WhoisStatus } from "@/entities/domain/model/types";

import { cn } from "@/shared/lib/utils";
import { fmtDate, fmtDateTime, fmtRelative } from "@/shared/lib/format/date";
import { fmtCompactNumber } from "@/shared/lib/format/number";
import { useRouteTitle } from "@/shared/lib/use-route-title";

import { Card, CardContent } from "@/shared/ui/kit/card";
import { Skeleton } from "@/shared/ui/kit/skeleton";
import { LabeledValue } from "@/shared/ui/labeled-value/labeled-value";
import { Stat } from "@/shared/ui/stat/stat";
import { useAuctionSourcesQuery } from "@/features/auction/model/queries";

export function DomainInfo() {
  const details = useDomainDetailsStore((s) => s.details);

  const foundOnAuction = details?.domain.found_on_auction === true;
  const activeAuctions = details?.active_auctions ?? [];
  const sourcesQuery = useAuctionSourcesQuery({
    enabled: foundOnAuction,
  });

  useRouteTitle(details?.domain.domain);

  const isLoading = useDomainDetailsStore((s) => s.isLoading);
  const error = useDomainDetailsStore((s) => s.error);

  const status = details?.domain?.status;

  const drValue = toFiniteNumber(details?.metrics?.dr);
  const urValue = toFiniteNumber(details?.metrics?.ur);

  return (
    <Card className="gap-0 rounded-md py-4">
      <CardContent className="text-sm">
        {error ? <div className="text-destructive">{error}</div> : null}
        {!error && (isLoading || !details) ? (
          isLoading ? (
            <DomainInfoSkeleton />
          ) : (
            <div className="text-muted-foreground">No data</div>
          )
        ) : null}

        {!isLoading && !error && details ? (
          <div className="flex flex-col gap-5">
            {status === "pending_delete" ? (
              <DropAlertStrip
                drop={details.drop_date ?? details.metrics?.expiry_date ?? null}
                days={details.days_to_drop ?? null}
              />
            ) : null}

            {foundOnAuction ? (
              <AuctionFoundStrip
                items={activeAuctions}
                resolveSourceName={(code) => {
                  const row = sourcesQuery.data?.items?.find((x) => x.source === code);
                  return row?.name ?? code;
                }}
              />
            ) : null}

            <section className="grid grid-cols-2 gap-3 md:grid-cols-4">
              <Stat
                label="DR"
                value={drValue ?? details.metrics?.dr ?? "—"}
                bar={drValue ?? undefined}
                barThresholds={{ warn: 15, good: 40 }}
                size="lg"
              />
              <Stat
                label="UR"
                value={urValue ?? details.metrics?.ur ?? "—"}
                bar={urValue ?? undefined}
                size="lg"
              />
              <Stat
                label="Traffic"
                value={fmtCompactNumber(details.metrics?.traffic)}
                sub="organic"
                size="lg"
              />
              <Stat
                label="Ref. domains"
                value={fmtCompactNumber(details.metrics?.referring_domains)}
                sub="all"
                size="lg"
              />
            </section>

            <section className="grid grid-cols-2 gap-3 md:grid-cols-4">
              <Stat
                label="Keywords"
                value={fmtCompactNumber(details.metrics?.keywords)}
                sub="organic / total"
                size="sm"
              />
              <Stat
                label="Backlinks"
                value={fmtCompactNumber(details.metrics?.backlinks)}
                sub="all"
                size="sm"
              />
              <Stat label="Ahrefs Rank" value="—" size="sm" />
              <Stat label="Domain age" value="—" size="sm" />
            </section>

            <section className="flex flex-wrap items-center gap-2">
              <FlagBadge active={Boolean(details.domain.old_content)} tone="danger">
                {details.domain.old_content ? "Old content" : "No old content"}
              </FlagBadge>
              <FlagBadge active={Boolean(details.domain.for_sale)} tone="success">
                {details.domain.for_sale ? "For sale" : "Not for sale"}
              </FlagBadge>
            </section>

            <section className="grid grid-cols-1 gap-x-8 gap-y-4 md:grid-cols-2">
              <div className="flex flex-col gap-3">
                <SectionTitle>Identity & registration</SectionTitle>
                <dl className="grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2">
                  <LabeledValue
                    label="TLD"
                    value={details.domain.tld ? <Chip>.{details.domain.tld}</Chip> : null}
                  />
                  <LabeledValue
                    label="Category"
                    value={details.domain.category ? <Chip>{details.domain.category}</Chip> : null}
                  />
                  <LabeledValue
                    label="Registration expiry"
                    value={fmtDate(details.metrics?.expiry_date, "")}
                    hint={fmtRelative(details.metrics?.expiry_date)}
                  />
                  <LabeledValue
                    label="WHOIS status"
                    value={<WhoisStatusBadge value={details.metrics?.whois_status ?? null} />}
                  />
                  <LabeledValue
                    label="WHOIS checked"
                    value={fmtDateTime(details.metrics?.whois_checked_at, "")}
                    hint={fmtRelative(details.metrics?.whois_checked_at)}
                    title={fmtDateTime(details.metrics?.whois_checked_at, "")}
                  />
                </dl>
              </div>

              <div className="flex flex-col gap-3">
                <SectionTitle>Source & timeline</SectionTitle>
                <dl className="grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2">
                  <LabeledValue
                    label="Source"
                    value={
                      details.domain.source ? <SourceChip source={details.domain.source} /> : null
                    }
                  />
                  <LabeledValue
                    label={details.domain.source === "crawler" ? "Source website" : "Export file"}
                    value={details.domain.source_file?.trim() || ""}
                    href={
                      details.domain.source === "crawler" && details.domain.source_file
                        ? normalizeCrawlerSourceUrl(details.domain.source_file)
                        : undefined
                    }
                    title={details.domain.source_file?.trim()}
                    hint={
                      details.domain.source !== "crawler" && details.domain.source_file
                        ? fmtDate(
                            parseExportDateFromFileName(details.domain.source_file) ?? undefined,
                            "",
                          )
                        : undefined
                    }
                    className="sm:col-span-2"
                  />
                  <LabeledValue
                    label="Date added"
                    value={fmtDateTime(details.domain.created_at, "")}
                    hint={fmtRelative(details.domain.created_at)}
                  />
                  <LabeledValue
                    label="Record updated"
                    value={fmtDateTime(details.domain.updated_at, "")}
                    hint={fmtRelative(details.domain.updated_at)}
                  />
                  <LabeledValue
                    label="Metrics updated"
                    value={fmtDateTime(details.metrics?.updated_at, "")}
                    hint={fmtRelative(details.metrics?.updated_at)}
                    className="sm:col-span-2"
                  />
                </dl>
              </div>
            </section>
          </div>
        ) : null}
      </CardContent>
    </Card>
  );
}

function toFiniteNumber(value: number | string | null | undefined): number | null {
  if (value == null) return null;
  const n = typeof value === "number" ? value : Number(value);
  return Number.isFinite(n) ? n : null;
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
      {children}
    </h3>
  );
}

function Chip({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border bg-muted/50 px-2 py-0.5 text-xs font-medium text-foreground",
        className,
      )}
    >
      {children}
    </span>
  );
}

function FlagBadge({
  active,
  tone,
  children,
}: {
  active: boolean;
  tone: "danger" | "success";
  children: React.ReactNode;
}) {
  const activeClass =
    tone === "danger"
      ? "border-rose-500/50 bg-rose-500/10 text-rose-700 dark:text-rose-300"
      : "border-emerald-500/50 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300";

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium",
        active ? activeClass : "border-border bg-transparent text-muted-foreground",
      )}
    >
      <span
        className={cn(
          "h-1.5 w-1.5 rounded-full",
          active
            ? tone === "danger"
              ? "bg-rose-500"
              : "bg-emerald-500"
            : "bg-muted-foreground/40",
        )}
      />
      {children}
    </span>
  );
}

const WHOIS_STATUS_TONE: Record<WhoisStatus, string> = {
  registered: "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
  redemption_period: "border-amber-500/40 bg-amber-500/10 text-amber-700 dark:text-amber-300",
  pending_delete: "border-rose-500/40 bg-rose-500/10 text-rose-700 dark:text-rose-300",
  server_hold: "border-orange-500/40 bg-orange-500/10 text-orange-700 dark:text-orange-300",
  free: "border-border bg-muted/40 text-muted-foreground",
  not_match: "border-border bg-muted/40 text-muted-foreground",
  no_match: "border-border bg-muted/40 text-muted-foreground",
};

function WhoisStatusBadge({ value }: { value: WhoisStatus | string | null | undefined }) {
  const label = formatWhoisStatus(value ?? undefined);
  if (!value) {
    return <span className="text-muted-foreground">—</span>;
  }
  const tone =
    WHOIS_STATUS_TONE[value as WhoisStatus] ?? "border-border bg-muted/40 text-foreground";
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-medium",
        tone,
      )}
    >
      {label}
    </span>
  );
}

const SOURCE_META: Record<
  DomainSource,
  { label: string; Icon: React.ComponentType<{ className?: string }> }
> = {
  ahrefs_batch: { label: "Ahrefs · batch", Icon: Database },
  ahrefs_linked: { label: "Ahrefs · linked", Icon: Database },
  manual: { label: "Manual", Icon: User },
  crawler: { label: "Crawler", Icon: Globe },
  blacklist_import: { label: "Blacklist import", Icon: Ban },
};

function SourceChip({ source }: { source: DomainSource | string }) {
  const meta = SOURCE_META[source as DomainSource];
  if (!meta) {
    return <Chip>{source}</Chip>;
  }
  const { label, Icon } = meta;
  return (
    <Chip>
      <Icon className="mr-1 size-3 text-muted-foreground" aria-hidden />
      {label}
    </Chip>
  );
}

function AuctionFoundStrip({
  items,
  resolveSourceName,
}: {
  items: AuctionMatchItemDto[];
  resolveSourceName: (code: string) => string;
}) {
  const active = items.filter((i) => i.status === "active");
  if (active.length === 0) return null;

  return (
    <div className="flex items-start gap-3 rounded-md border border-sky-500/40 bg-sky-500/10 px-3 py-2 text-sm dark:bg-sky-950/35">
      <Gavel className="size-4 shrink-0 text-sky-600 dark:text-sky-400" aria-hidden />
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <span className="font-medium leading-snug text-sky-900 dark:text-sky-100">
          Found on auction
        </span>
        <ul className="flex min-w-0 flex-col gap-1.5">
          {active.map((item) => {
            const price = fmtAuctionMoney(item.current_price, item.currency);
            const endLabel = item.end_time ? fmtDateTime(item.end_time) : null;
            return (
              <li
                key={item.id}
                className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-0.5 text-xs leading-snug text-sky-800/95 dark:text-sky-200/90 sm:text-sm"
              >
                <span className="font-medium">{resolveSourceName(item.source)}</span>
                {price ? (
                  <>
                    <span className="text-sky-700/70 dark:text-sky-300/70" aria-hidden>
                      ·
                    </span>
                    <span>{price}</span>
                  </>
                ) : null}
                {item.bids_count != null && Number.isFinite(item.bids_count) ? (
                  <>
                    <span className="text-sky-700/70 dark:text-sky-300/70" aria-hidden>
                      ·
                    </span>
                    <span>{item.bids_count} bids</span>
                  </>
                ) : null}
                {endLabel ? (
                  <>
                    <span className="text-sky-700/70 dark:text-sky-300/70" aria-hidden>
                      ·
                    </span>
                    <span>ends {endLabel}</span>
                  </>
                ) : null}
                {item.buy_now_price != null && Number.isFinite(item.buy_now_price) ? (
                  <>
                    <span className="text-sky-700/70 dark:text-sky-300/70" aria-hidden>
                      ·
                    </span>
                    <span>buy now {fmtAuctionMoney(item.buy_now_price, item.currency)}</span>
                  </>
                ) : null}
                {item.auction_url ? (
                  <>
                    <span
                      className="text-sky-700/70 dark:text-sky-300/70 hidden sm:inline"
                      aria-hidden
                    >
                      ·
                    </span>
                    <a
                      href={item.auction_url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-medium text-sky-900 underline underline-offset-2 hover:text-sky-950 dark:text-sky-100 dark:hover:text-white"
                    >
                      Open auction
                      <ExternalLink className="size-3 shrink-0 opacity-80" aria-hidden />
                    </a>
                  </>
                ) : null}
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

function DropAlertStrip({
  drop,
  days,
}: {
  drop: string | null | undefined;
  days: number | null | undefined;
}) {
  const dropDate = fmtDate(drop, "");
  const daysSafe = days != null && Number.isFinite(days) ? days : null;
  const daysText =
    daysSafe == null
      ? null
      : daysSafe <= 0
        ? "today"
        : daysSafe === 1
          ? "in 1 day"
          : `in ${daysSafe} days`;

  return (
    <div className="flex items-center gap-3 rounded-md border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-sm">
      <AlertTriangle className="size-4 shrink-0 text-rose-600 dark:text-rose-400" aria-hidden />
      <div className="flex min-w-0 flex-1 items-center gap-2">
        <span className="font-medium text-rose-700 dark:text-rose-200">
          {daysText ? `Drops ${daysText}` : "Pending delete"}
        </span>
        {dropDate ? (
          <span className="text-rose-700/80 dark:text-rose-300/80">· {dropDate}</span>
        ) : null}
      </div>
    </div>
  );
}

function StatSkeleton({ size = "lg" }: { size?: "lg" | "sm" }) {
  return (
    <div
      className={cn(
        "flex min-w-0 flex-col gap-1 rounded-md border bg-card px-3",
        size === "lg" ? "py-2.5" : "py-1.5",
      )}
    >
      <Skeleton className="h-3 w-12" />
      <Skeleton className={cn("mt-0.5", size === "lg" ? "h-7 w-16" : "h-5 w-20")} />
      <Skeleton className="mt-1 h-3 w-20" />
    </div>
  );
}

function LabeledValueSkeleton({ wide = false }: { wide?: boolean }) {
  return (
    <div className="flex min-w-0 flex-col gap-1.5">
      <Skeleton className="h-3 w-20" />
      <Skeleton className={cn("h-4", wide ? "w-40" : "w-28")} />
    </div>
  );
}

function DomainInfoSkeleton() {
  return (
    <div className="flex flex-col gap-5" aria-busy="true" aria-live="polite">
      <section className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <StatSkeleton key={i} size="lg" />
        ))}
      </section>

      <section className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <StatSkeleton key={i} size="sm" />
        ))}
      </section>

      <section className="flex flex-wrap items-center gap-2">
        <Skeleton className="h-7 w-28 rounded-full" />
        <Skeleton className="h-7 w-28 rounded-full" />
      </section>

      <section className="grid grid-cols-1 gap-x-8 gap-y-4 md:grid-cols-2">
        {[0, 1].map((col) => (
          <div key={col} className="flex flex-col gap-3">
            <Skeleton className="h-3 w-40" />
            <div className="grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2">
              <LabeledValueSkeleton />
              <LabeledValueSkeleton />
              <LabeledValueSkeleton />
              <LabeledValueSkeleton />
              <LabeledValueSkeleton wide />
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
