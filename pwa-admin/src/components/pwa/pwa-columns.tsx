import { Link } from "@tanstack/react-router";
import type { ColumnDef } from "@/components/ui/list-table";
import type { Pwa, PwaTemplate } from "@/api/pwas";
import { PwaStatusBadge } from "./pwa-status-badge";
import { PwaTagChip } from "./pwa-tag-chip";
import { PwaRowActions } from "./pwa-row-actions";

const TEMPLATE_LABELS: Record<PwaTemplate, string> = {
  app_store: "App Store",
  google_play: "Google Play",
};

export function createPwaColumns({
  onDelete,
  onDuplicate,
}: {
  onDelete: (id: number, name: string) => void;
  onDuplicate: (id: number, name: string) => void;
}): ColumnDef<Pwa>[] {
  return [
    {
      key: "name",
      header: "PWA",
      sortable: true,
      cell: (row) => (
        <Link
          to="/pwa/$pwaId"
          params={{ pwaId: String(row.id) }}
          className="font-medium transition-colors hover:text-primary hover:underline"
        >
          {row.name}
        </Link>
      ),
    },
    {
      key: "domain",
      header: "Домен",
      cell: (row) => <span>{row.domain_name ?? "—"}</span>,
    },
    {
      key: "template",
      header: "Шаблон",
      cell: (row) => <span>{TEMPLATE_LABELS[row.template]}</span>,
    },
    {
      key: "status",
      header: "Статус",
      sortable: true,
      cell: (row) => <PwaStatusBadge status={row.status} />,
    },
    {
      key: "tags",
      header: "Теги",
      cell: (row) => {
        const tags = row.tags ?? [];
        return (
          <div className="flex flex-wrap items-center gap-1.5">
            {tags.length > 0 ? (
              tags.map((tag) => <PwaTagChip key={tag}>{tag}</PwaTagChip>)
            ) : (
              <span className="text-[#737373] dark:text-[#737F8B]">—</span>
            )}
          </div>
        );
      },
    },
    {
      key: "created_at",
      header: "Дата",
      sortable: true,
      cell: (row) => (
        <span>
          {new Date(row.created_at).toLocaleDateString("ru-RU", {
            day: "numeric",
            month: "short",
            year: "numeric",
          })}
        </span>
      ),
    },
    {
      key: "actions",
      header: "",
      headerClassName: "w-[180px]",
      cell: (row) => (
        <PwaRowActions
          pwaId={row.id}
          status={row.status}
          onDelete={() => onDelete(row.id, row.name)}
          onDuplicate={() => onDuplicate(row.id, row.name)}
        />
      ),
    },
  ];
}
