import { useState } from "react";
import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { ExternalLink } from "lucide-react";

import { fmtAuctionMoney } from "@/entities/auction/lib/format-auction";
import { getDomainHistory } from "@/entities/domain/model/domain-history.api";
import type {
  HistoryEventType,
  HistorySource,
  DomainHistoryItem,
} from "@/entities/domain/model/types";
import { fmtDateTime } from "@/shared/lib/format/date";
import { cn } from "@/shared/lib/utils";
import { Card, CardContent } from "@/shared/ui/kit/card";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/shared/ui/kit/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/ui/kit/select";
import { TablePagination } from "@/shared/ui/table-pagination/table-pagination";

const PAGE_SIZE = 25;

const EVENT_TYPE_LABELS: Record<HistoryEventType, string> = {
  status_change: "Status change",
  metric_change: "Metric",
  flag_change: "Flag",
  whois_change: "WHOIS",
  import_update: "Import",
  manual_action: "Manual action",
  auction_event: "Auction",
};

const EVENT_TYPE_COLORS: Record<HistoryEventType, string> = {
  status_change: "bg-blue-100 text-blue-800",
  metric_change: "bg-violet-100 text-violet-800",
  flag_change: "bg-amber-100 text-amber-800",
  whois_change: "bg-cyan-100 text-cyan-800",
  import_update: "bg-emerald-100 text-emerald-800",
  manual_action: "bg-gray-100 text-gray-800",
  auction_event: "bg-sky-100 text-sky-900 dark:bg-sky-950/50 dark:text-sky-100",
};

const SOURCE_LABELS: Record<HistorySource, string> = {
  pipeline: "Pipeline",
  whois_monitoring: "WHOIS monitoring",
  import: "Import",
  manual_reset: "Manual reset",
  manual_edit: "Manual edit",
  api: "API",
};

const EVENT_TYPES = Object.keys(EVENT_TYPE_LABELS) as HistoryEventType[];

function formatAuctionHistorySummary(details: DomainHistoryItem["details"]): string {
  const parts: string[] = [];
  if (details.auction_source?.trim()) parts.push(details.auction_source.trim());

  const price = fmtAuctionMoney(details.current_price, details.currency);
  if (price) parts.push(price);

  if (details.bids_count != null && Number.isFinite(details.bids_count)) {
    parts.push(`${details.bids_count} bids`);
  }

  if (details.end_time) {
    parts.push(`ends ${fmtDateTime(details.end_time)}`);
  }

  const buyNow = fmtAuctionMoney(details.buy_now_price, details.currency);
  if (buyNow) parts.push(`buy now ${buyNow}`);

  return parts.join(" · ") || "Auction snapshot";
}

function AuctionHistoryChangeCell({ item }: { item: DomainHistoryItem }) {
  const d = item.details;
  const summary = formatAuctionHistorySummary(d);

  return (
    <div className="flex flex-col gap-1 max-w-[420px]">
      <span className="text-xs leading-snug text-foreground">{summary}</span>
      {d.auction_url ? (
        <a
          href={d.auction_url}
          target="_blank"
          rel="noreferrer"
          className="inline-flex w-fit items-center gap-1 text-xs font-medium text-primary underline underline-offset-2 hover:text-primary/90"
        >
          Open auction
          <ExternalLink className="size-3 shrink-0 opacity-80" aria-hidden />
        </a>
      ) : null}
    </div>
  );
}

function formatChange(item: DomainHistoryItem): string {
  const { event_type, old_value, new_value, details } = item;

  switch (event_type) {
    case "auction_event":
      return formatAuctionHistorySummary(details);
    case "status_change":
      return `${old_value ?? "—"} → ${new_value ?? "—"}`;
    case "metric_change":
    case "import_update":
      return `${details?.field ?? "?"}: ${old_value ?? "—"} → ${new_value ?? "—"}`;
    case "flag_change":
      return `${details?.field ?? "?"}: ${old_value === "true" ? "Yes" : "No"} → ${new_value === "true" ? "Yes" : "No"}`;
    case "whois_change":
      return `${details?.field ?? "?"}: ${old_value ?? "—"} → ${new_value ?? "—"}`;
    case "manual_action":
      return details?.reason ?? "—";
    default:
      return `${old_value ?? ""} → ${new_value ?? ""}`;
  }
}

type Props = { domainId: number };

export function DomainHistorySection({ domainId }: Props) {
  const [page, setPage] = useState(1);
  const [eventTypeFilter, setEventTypeFilter] = useState<string>("all");

  const eventTypeParam = eventTypeFilter === "all" ? undefined : eventTypeFilter;

  const { data, isLoading, isError } = useQuery({
    queryKey: ["domain-history", domainId, page, eventTypeParam],
    queryFn: () =>
      getDomainHistory(domainId, {
        limit: PAGE_SIZE,
        offset: (page - 1) * PAGE_SIZE,
        event_type: eventTypeParam,
      }),
    placeholderData: keepPreviousData,
  });

  const handleEventTypeChange = (value: string) => {
    setEventTypeFilter(value);
    setPage(1);
  };

  const items = data?.items ?? [];
  const total = data?.total ?? 0;

  const emptyMessage = eventTypeParam
    ? `No records for type "${EVENT_TYPE_LABELS[eventTypeParam as HistoryEventType] ?? eventTypeParam}"`
    : "No change history records";

  return (
    <Card className="rounded-md overflow-hidden pt-0 gap-0 flex flex-col h-full">
      <div className="h-[45px] px-4 flex items-center justify-between bg-muted/40 border-b shrink-0">
        <div className="text-base font-semibold leading-none">Change history</div>
        <Select value={eventTypeFilter} onValueChange={handleEventTypeChange}>
          <SelectTrigger size="sm" className="w-[200px]">
            <SelectValue placeholder="All events" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All events</SelectItem>
            {EVENT_TYPES.map((t) => (
              <SelectItem key={t} value={t}>
                {EVENT_TYPE_LABELS[t]}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <CardContent className="px-0 py-0 flex-1 min-h-0 flex flex-col">
        {isLoading && !data && <div className="p-6 text-sm text-muted-foreground">Loading...</div>}

        {isError && !data && (
          <div className="p-6 text-sm text-muted-foreground">Failed to load history</div>
        )}

        {!isLoading && !isError && items.length === 0 && (
          <div className="p-6 text-sm text-muted-foreground">{emptyMessage}</div>
        )}

        {items.length > 0 && (
          <>
            <div className="flex-1 min-h-0 overflow-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-[170px]">Date / time</TableHead>
                    <TableHead className="w-[140px]">Type</TableHead>
                    <TableHead>Change</TableHead>
                    <TableHead className="w-[160px]">Source</TableHead>
                    <TableHead>Reason</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {items.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell className="text-muted-foreground text-xs">
                        {fmtDateTime(item.created_at)}
                      </TableCell>
                      <TableCell>
                        <EventTypeBadge type={item.event_type} />
                      </TableCell>
                      <TableCell className={cn(item.event_type === "auction_event" && "align-top")}>
                        {item.event_type === "auction_event" ? (
                          <AuctionHistoryChangeCell item={item} />
                        ) : (
                          <span className="font-mono text-xs">{formatChange(item)}</span>
                        )}
                      </TableCell>
                      <TableCell className="text-xs">
                        {item.event_type === "auction_event"
                          ? (item.details.auction_source ?? "—")
                          : item.details?.source
                            ? (SOURCE_LABELS[item.details.source as HistorySource] ??
                              item.details.source)
                            : "—"}
                      </TableCell>
                      <TableCell className="text-xs text-muted-foreground max-w-[300px] truncate">
                        {item.event_type === "auction_event"
                          ? item.details.external_id != null &&
                            String(item.details.external_id).trim() !== ""
                            ? `Lot ${item.details.external_id}`
                            : "—"
                          : (item.details?.reason ?? "—")}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            {total > PAGE_SIZE && (
              <div className="px-4 py-3 border-t shrink-0">
                <TablePagination
                  page={page}
                  pageSize={PAGE_SIZE}
                  total={total}
                  onPageChange={setPage}
                />
              </div>
            )}
          </>
        )}
      </CardContent>
    </Card>
  );
}

function EventTypeBadge({ type }: { type: string }) {
  const label = EVENT_TYPE_LABELS[type as HistoryEventType] ?? type;
  const colors = EVENT_TYPE_COLORS[type as HistoryEventType] ?? "bg-gray-100 text-gray-800";

  return (
    <span
      className={cn("inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium", colors)}
    >
      {label}
    </span>
  );
}
