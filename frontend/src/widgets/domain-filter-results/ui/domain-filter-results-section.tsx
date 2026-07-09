import { useState } from "react";
import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { getDomainFilterResults } from "@/entities/domain/model/domain-history.api";
import type { FilterStatus, FilterResultItem } from "@/entities/domain/model/types";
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
import { ChevronDown, ChevronRight } from "lucide-react";
import { JsonTree } from "@/shared/ui/json-tree/json-tree";

const PAGE_SIZE = 25;

const FILTER_NAMES = [
  "domain_cleaner",
  "webarchive",
  "spam_blacklist",
  "ahrefs_check",
  "nameservers",
  "old_content",
  "for_sale",
  "whois_monitoring",
] as const;

const FILTER_NAME_LABELS: Record<string, string> = {
  domain_cleaner: "Domain Cleaner",
  webarchive: "Web Archive",
  spam_blacklist: "Spam Blacklist",
  ahrefs_check: "Ahrefs Check",
  nameservers: "Nameservers",
  old_content: "Old Content",
  for_sale: "For Sale",
  whois_monitoring: "WHOIS Monitoring",
};

const STATUS_OPTIONS: FilterStatus[] = ["passed", "failed", "error", "skipped"];

const STATUS_CONFIG: Record<FilterStatus, { label: string; className: string; dot: string }> = {
  passed: { label: "Passed", className: "bg-green-100 text-green-800", dot: "bg-green-500" },
  failed: { label: "Failed", className: "bg-orange-100 text-orange-800", dot: "bg-orange-500" },
  error: { label: "Error", className: "bg-red-100 text-red-800", dot: "bg-red-500" },
  skipped: { label: "Skipped", className: "bg-gray-100 text-gray-600", dot: "bg-gray-400" },
};

type Props = { domainId: number };

export function DomainFilterResultsSection({ domainId }: Props) {
  const [page, setPage] = useState(1);
  const [filterName, setFilterName] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const { data, isLoading, isError } = useQuery({
    queryKey: ["domain-filter-results", domainId, page, filterName, statusFilter],
    queryFn: () =>
      getDomainFilterResults(domainId, {
        limit: PAGE_SIZE,
        offset: (page - 1) * PAGE_SIZE,
        filter_name: filterName === "all" ? undefined : filterName,
        status: statusFilter === "all" ? undefined : (statusFilter as FilterStatus),
      }),
    placeholderData: keepPreviousData,
  });

  const resetPage = () => setPage(1);

  const items = data?.items ?? [];
  const total = data?.total ?? 0;

  const hasActiveFilters = filterName !== "all" || statusFilter !== "all";
  const emptyMessage = hasActiveFilters ? "No records for selected filters" : "No check records";

  return (
    <Card className="rounded-md overflow-hidden pt-0 gap-0 flex flex-col h-full">
      <div className="h-[45px] px-4 flex items-center justify-between bg-muted/40 border-b shrink-0">
        <div className="text-base font-semibold leading-none">Check history</div>
        <div className="flex items-center gap-2">
          <Select
            value={filterName}
            onValueChange={(v) => {
              setFilterName(v);
              resetPage();
            }}
          >
            <SelectTrigger size="sm" className="w-[180px]">
              <SelectValue placeholder="All filters" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All filters</SelectItem>
              {FILTER_NAMES.map((name) => (
                <SelectItem key={name} value={name}>
                  {FILTER_NAME_LABELS[name] ?? name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select
            value={statusFilter}
            onValueChange={(v) => {
              setStatusFilter(v);
              resetPage();
            }}
          >
            <SelectTrigger size="sm" className="w-[140px]">
              <SelectValue placeholder="All statuses" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All statuses</SelectItem>
              {STATUS_OPTIONS.map((s) => (
                <SelectItem key={s} value={s}>
                  {STATUS_CONFIG[s].label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <CardContent className="px-0 py-0 flex-1 min-h-0 flex flex-col">
        {isLoading && !data && <div className="p-6 text-sm text-muted-foreground">Loading...</div>}

        {isError && !data && (
          <div className="p-6 text-sm text-muted-foreground">Failed to load checks</div>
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
                    <TableHead className="w-[32px]" />
                    <TableHead className="w-[170px]">Date / time</TableHead>
                    <TableHead className="w-[160px]">Filter</TableHead>
                    <TableHead className="w-[80px]">Type</TableHead>
                    <TableHead className="w-[100px]">Status</TableHead>
                    <TableHead className="w-[120px]">Time (ms)</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {items.map((item) => (
                    <FilterResultRow
                      key={item.id}
                      item={item}
                      expanded={expandedId === item.id}
                      onToggle={() => setExpandedId(expandedId === item.id ? null : item.id)}
                    />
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

function FilterResultRow({
  item,
  expanded,
  onToggle,
}: {
  item: FilterResultItem;
  expanded: boolean;
  onToggle: () => void;
}) {
  const statusMeta = STATUS_CONFIG[item.status] ?? STATUS_CONFIG.skipped;
  const ChevronIcon = expanded ? ChevronDown : ChevronRight;

  return (
    <>
      <TableRow className="cursor-pointer" onClick={onToggle}>
        <TableCell className="w-[32px] px-2">
          <ChevronIcon className="size-4 text-muted-foreground" />
        </TableCell>
        <TableCell className="text-muted-foreground text-xs">
          {fmtDateTime(item.created_at)}
        </TableCell>
        <TableCell className="text-xs font-medium">
          {FILTER_NAME_LABELS[item.filter_name] ?? item.filter_name}
        </TableCell>
        <TableCell>
          <span
            className={cn(
              "inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium",
              item.filter_type === "fatal" ? "bg-red-50 text-red-700" : "bg-sky-50 text-sky-700",
            )}
          >
            {item.filter_type}
          </span>
        </TableCell>
        <TableCell>
          <span
            className={cn(
              "inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 text-xs font-medium",
              statusMeta.className,
            )}
          >
            <span className={cn("h-1.5 w-1.5 rounded-full", statusMeta.dot)} />
            {statusMeta.label}
          </span>
        </TableCell>
        <TableCell className="text-xs text-muted-foreground">
          {item.processing_time_ms != null ? `${item.processing_time_ms}` : "—"}
        </TableCell>
      </TableRow>

      {expanded && (
        <TableRow className="bg-muted/30 hover:bg-muted/30">
          <TableCell colSpan={6} className="p-4">
            <ExpandedDetails item={item} />
          </TableCell>
        </TableRow>
      )}
    </>
  );
}

function ExpandedDetails({ item }: { item: FilterResultItem }) {
  return (
    <div className="space-y-3 text-xs">
      {item.error_message && (
        <div>
          <div className="font-medium text-red-600 mb-1">Error</div>
          <div className="text-red-600/80 whitespace-pre-wrap">{item.error_message}</div>
        </div>
      )}

      {item.data != null && (
        <div>
          <div className="font-medium text-muted-foreground mb-1">Data</div>
          <JsonTree value={item.data} defaultExpandDepth={2} />
        </div>
      )}

      {!item.error_message && item.data == null && (
        <div className="text-muted-foreground">No additional data</div>
      )}
    </div>
  );
}
