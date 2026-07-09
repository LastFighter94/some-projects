import { Link } from "react-router-dom";

import { INTERSECTIONS_PAGE_SIZE, type UploadIntersectionDomain } from "@/entities/domain-upload";
import type { DomainSource, DomainStatus } from "@/entities/domain/model/types";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/shared/ui/kit/table";
import { TablePagination } from "@/shared/ui/table-pagination/table-pagination";
import { Loader } from "@/shared/ui/loader/loader";

import type { DbIntersectionsFilters } from "../lib/upload-db-intersections-types";

const COLUMN_COUNT = 13;

const DOMAIN_STATUS_LABELS: Record<DomainStatus, string> = {
  new: "New",
  filtering: "Filtering",
  monitoring: "Monitoring",
  redemption_period: "Redemption",
  pending_delete: "Pending delete",
  free: "Free",
  server_hold: "Server hold",
  candidate: "Candidate",
  purchased: "Purchased",
  blacklist: "Blacklist",
};

const DOMAIN_SOURCE_LABELS: Record<DomainSource, string> = {
  ahrefs_batch: "Ahrefs batch",
  ahrefs_linked: "Ahrefs linked",
  manual: "Manual",
  crawler: "Crawler",
  blacklist_import: "Blacklist import",
};

function fmt(v: unknown): string {
  if (v === null || v === undefined || v === "") return "—";
  return String(v);
}

function fmtDate(iso: string | null | undefined): string {
  if (!iso) return "—";
  return new Date(iso).toLocaleDateString("ru-RU");
}

type Props = {
  items: UploadIntersectionDomain[];
  total: number;
  page: number;
  setPage: (page: number) => void;
  appliedFilters: DbIntersectionsFilters;
  isLoading?: boolean;
};

export function UploadDbIntersectionsTable({
  items,
  total,
  page,
  setPage,
  appliedFilters,
  isLoading = false,
}: Props) {
  const isEmpty = items.length === 0;
  const hasActiveFilters = Boolean(
    appliedFilters.search ||
    appliedFilters.status ||
    appliedFilters.for_sale ||
    appliedFilters.found_on_auction,
  );

  return (
    <div className="flex flex-col gap-3">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="px-4">Domain</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>TLD</TableHead>
            <TableHead>DR</TableHead>
            <TableHead>Traffic</TableHead>
            <TableHead>Ref. Domains</TableHead>
            <TableHead>Backlinks</TableHead>
            <TableHead>For Sale</TableHead>
            <TableHead>Auction</TableHead>
            <TableHead>Source</TableHead>
            <TableHead>Date Added</TableHead>
            <TableHead>Last Updated</TableHead>
            <TableHead />
          </TableRow>
        </TableHeader>
        <TableBody className="border-t">
          {isLoading ? (
            <TableRow>
              <TableCell colSpan={COLUMN_COUNT} className="px-4 py-6">
                <div className="flex justify-center">
                  <Loader />
                </div>
              </TableCell>
            </TableRow>
          ) : isEmpty ? (
            <TableRow>
              <TableCell
                colSpan={COLUMN_COUNT}
                className="px-4 py-10 text-sm text-muted-foreground text-center"
              >
                {hasActiveFilters
                  ? "No results found for the selected filters."
                  : "No intersections with the current database were found."}
              </TableCell>
            </TableRow>
          ) : (
            items.map((item) => (
              <TableRow key={item.domain_id}>
                <TableCell className="px-4 py-2 text-sm font-medium">
                  <span title={item.domain}>{item.domain}</span>
                </TableCell>
                <TableCell className="py-2 text-xs text-muted-foreground">
                  {DOMAIN_STATUS_LABELS[item.status] ?? item.status}
                </TableCell>
                <TableCell className="py-2 text-xs">{fmt(item.tld)}</TableCell>
                <TableCell className="py-2 text-xs tabular-nums">{fmt(item.dr)}</TableCell>
                <TableCell className="py-2 text-xs tabular-nums">{fmt(item.traffic)}</TableCell>
                <TableCell className="py-2 text-xs tabular-nums">
                  {fmt(item.referring_domains)}
                </TableCell>
                <TableCell className="py-2 text-xs tabular-nums">{fmt(item.backlinks)}</TableCell>
                <TableCell className="py-2 text-xs">{item.for_sale ? "Yes" : "No"}</TableCell>
                <TableCell className="py-2 text-xs">
                  {item.found_on_auction ? "Yes" : "No"}
                </TableCell>
                <TableCell className="py-2 text-xs text-muted-foreground">
                  {DOMAIN_SOURCE_LABELS[item.source] ?? item.source}
                </TableCell>
                <TableCell className="py-2 text-xs text-muted-foreground">
                  {fmtDate(item.created_at)}
                </TableCell>
                <TableCell className="py-2 text-xs text-muted-foreground">
                  {fmtDate(item.updated_at)}
                </TableCell>
                <TableCell className="py-2">
                  <Link
                    to={`/search/${item.domain_id}`}
                    className="text-xs text-primary hover:underline whitespace-nowrap"
                  >
                    Open
                  </Link>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>

      {total > INTERSECTIONS_PAGE_SIZE && (
        <div className="flex justify-end px-6 pb-4">
          <TablePagination
            className="mt-3"
            page={page}
            pageSize={INTERSECTIONS_PAGE_SIZE}
            total={total}
            onPageChange={setPage}
          />
        </div>
      )}
    </div>
  );
}
