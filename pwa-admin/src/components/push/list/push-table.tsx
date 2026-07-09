import { ChevronsUpDown } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { PushStatusBadge } from "./push-status-badge";
import type { PushRow } from "@/lib/push-data";

const COLUMNS = [
  { key: "domain", label: "Домен", sortable: true },
  { key: "code", label: "ID" },
  { key: "status", label: "Статус", sortable: true },
  { key: "pwa", label: "PWA" },
  { key: "launchedAt", label: "Запуск", sortable: true },
  { key: "country", label: "Страна" },
  { key: "sent", label: "Отправ." },
  { key: "opened", label: "Откр." },
  { key: "cr", label: "CR" },
] as const;

function ColumnHead({
  label,
  sortable,
}: {
  label: string;
  sortable?: boolean;
}) {
  return (
    <TableHead className="px-3 text-sm font-medium tracking-normal normal-case text-muted-foreground">
      <span className="inline-flex items-center gap-1">
        {label}
        {sortable && (
          <ChevronsUpDown className="size-3.5 text-muted-foreground/50" />
        )}
      </span>
    </TableHead>
  );
}

export function PushTable({ rows }: { rows: PushRow[] }) {
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
      <Table>
        <TableHeader>
          <TableRow className="border-border">
            {COLUMNS.map((col) => (
              <ColumnHead
                key={col.key}
                label={col.label}
                sortable={"sortable" in col && col.sortable}
              />
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((row) => (
            <TableRow key={row.id} className="border-border">
              <TableCell className="px-3 py-3.5 text-sm text-foreground">
                {row.domain}
              </TableCell>
              <TableCell className="px-3 py-3.5 text-sm text-foreground">
                {row.code}
              </TableCell>
              <TableCell className="px-3 py-3.5">
                <PushStatusBadge status={row.status} />
              </TableCell>
              <TableCell className="px-3 py-3.5 text-sm text-foreground">
                {row.pwa}
              </TableCell>
              <TableCell className="px-3 py-3.5 text-sm text-foreground">
                {row.launchedAt}
              </TableCell>
              <TableCell className="px-3 py-3.5 text-sm text-foreground">
                {row.country}
              </TableCell>
              <TableCell className="px-3 py-3.5 text-sm text-foreground">
                {row.sent}
              </TableCell>
              <TableCell className="px-3 py-3.5 text-sm text-foreground">
                {row.opened}
              </TableCell>
              <TableCell className="px-3 py-3.5 text-sm text-foreground">
                {row.cr}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
