import { Link } from "@tanstack/react-router";
import { ChevronsUpDown } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { PwaStatusBadge } from "./pwa-status-badge";
import { PwaTagChip } from "./pwa-tag-chip";
import { PwaRowActions } from "./pwa-row-actions";
import type { PwaRow } from "@/lib/pwa-data";

const COLUMNS = ["PWA", "Домен", "Шаблон", "Статус", "Теги", "Дата"] as const;

function ColumnHead({
  label,
  sortable,
}: {
  label: string;
  sortable?: boolean;
}) {
  return (
    <TableHead className="px-4 text-sm font-medium tracking-normal normal-case text-muted-foreground">
      <span className="inline-flex items-center gap-1">
        {label}
        {sortable && (
          <ChevronsUpDown className="size-3.5 text-muted-foreground/50" />
        )}
      </span>
    </TableHead>
  );
}

export function PwaTable({
  rows,
  onDelete,
  onDuplicate,
}: {
  rows: PwaRow[];
  onDelete: (id: number) => void;
  onDuplicate: (id: number) => void;
}) {
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
      <Table>
        <TableHeader>
          <TableRow className="border-border">
            {COLUMNS.map((col) => (
              <ColumnHead
                key={col}
                label={col}
                sortable={col === "PWA" || col === "Статус"}
              />
            ))}
            <TableHead className="w-[160px]" />
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.length === 0 ? (
            <TableRow className="hover:bg-transparent">
              <TableCell
                colSpan={COLUMNS.length + 1}
                className="h-[360px] text-center align-middle text-sm text-foreground"
              >
                Нет данных
              </TableCell>
            </TableRow>
          ) : (
            rows.map((row) => (
              <TableRow key={row.id} className="border-border">
                <TableCell className="px-4 py-3.5 font-medium">
                  <Link
                    to="/pwa/$pwaId"
                    params={{ pwaId: String(row.id) }}
                    className="text-foreground transition-colors hover:text-primary hover:underline"
                  >
                    {row.name}
                  </Link>
                </TableCell>
                <TableCell className="px-4 py-3.5 text-foreground">
                  {row.domain}
                </TableCell>
                <TableCell className="px-4 py-3.5 text-foreground">
                  {row.template}
                </TableCell>
                <TableCell className="px-4 py-3.5">
                  <PwaStatusBadge status={row.status} />
                </TableCell>
                <TableCell className="px-4 py-3.5">
                  <div className="flex items-center gap-1.5">
                    <PwaTagChip>{row.tag}</PwaTagChip>
                    <PwaTagChip>{row.country}</PwaTagChip>
                  </div>
                </TableCell>
                <TableCell className="px-4 py-3.5 text-foreground">
                  {row.date}
                </TableCell>
                <TableCell className="px-4 py-3.5">
                  <PwaRowActions
                    pwaId={row.id}
                    status={row.status}
                    onDelete={() => onDelete(row.id)}
                    onDuplicate={() => onDuplicate(row.id)}
                  />
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
}
