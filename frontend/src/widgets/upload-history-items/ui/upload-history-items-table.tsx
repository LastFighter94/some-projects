import { Link } from "react-router-dom";

import {
  UploadItemStatusBadge,
  type DomainUploadItem,
  type DomainUploadItemsDto,
  type DomainUploadItemsQuery,
} from "@/entities/domain-upload";
import { useDomainUploadItemsQuery } from "@/features/domain-uploads";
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

import { ITEMS_PAGE_SIZE } from "@/pages/upload-history-detail/lib/use-upload-items-params";

function formatValue(value: unknown): string {
  if (value === null || value === undefined || value === "") return "—";
  if (typeof value === "object") {
    try {
      return JSON.stringify(value);
    } catch {
      return String(value);
    }
  }
  return String(value);
}

function ChangesCell({ item }: { item: DomainUploadItem }) {
  const changes = item.changes;
  if (!changes || changes.length === 0) {
    if (item.error_message) {
      return <span className="text-xs text-red-700">{item.error_message}</span>;
    }
    return <span className="text-muted-foreground">—</span>;
  }
  return (
    <div className="flex flex-col gap-0.5 text-[12.5px]">
      {changes.map((change) => (
        <div key={`${item.id}-${change.field}`}>
          <span className="font-medium">{change.field}</span>:{" "}
          <span className="text-muted-foreground tabular-nums">
            {formatValue(change.old_value)}
          </span>{" "}
          → <span className="tabular-nums">{formatValue(change.new_value)}</span>
        </div>
      ))}
    </div>
  );
}

type Props = {
  uploadId: number;
  query: DomainUploadItemsQuery;
  page: number;
  setPage: (page: number) => void;
};

export function UploadHistoryItemsTable({ uploadId, query, page, setPage }: Props) {
  const itemsQuery = useDomainUploadItemsQuery(uploadId, query);
  const data: DomainUploadItemsDto | undefined = itemsQuery.data;
  const rows = data?.items ?? [];
  const total = data?.total ?? 0;

  return (
    <div className="flex flex-col gap-3">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="px-4">Domain</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Changes</TableHead>
            <TableHead>File</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody className="border-t">
          {itemsQuery.isPending ? (
            <TableRow>
              <TableCell colSpan={4} className="px-4 py-6">
                <div className="flex justify-center">
                  <Loader />
                </div>
              </TableCell>
            </TableRow>
          ) : rows.length === 0 ? (
            <TableRow>
              <TableCell
                colSpan={4}
                className="px-4 py-6 text-sm text-muted-foreground text-center"
              >
                No domains
              </TableCell>
            </TableRow>
          ) : (
            rows.map((row) => (
              <TableRow key={row.id}>
                <TableCell className="px-4 py-2 text-sm font-medium">
                  {row.domain_id != null ? (
                    <Link
                      to={`/search/${row.domain_id}`}
                      className="text-primary hover:underline"
                      title={row.domain}
                    >
                      {row.domain}
                    </Link>
                  ) : (
                    <span title={row.domain}>{row.domain}</span>
                  )}
                </TableCell>
                <TableCell className="py-2 text-sm">
                  <UploadItemStatusBadge status={row.status} />
                </TableCell>
                <TableCell className="py-2 text-sm align-top whitespace-normal">
                  <ChangesCell item={row} />
                </TableCell>
                <TableCell
                  className="py-2 text-xs text-muted-foreground"
                  title={row.file?.original_filename ?? undefined}
                >
                  {row.file?.original_filename ?? "—"}
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>

      {total > ITEMS_PAGE_SIZE ? (
        <div className="flex justify-end px-6 pb-4">
          <TablePagination
            className="mt-3"
            page={page}
            pageSize={ITEMS_PAGE_SIZE}
            total={total}
            onPageChange={setPage}
          />
        </div>
      ) : null}
    </div>
  );
}
