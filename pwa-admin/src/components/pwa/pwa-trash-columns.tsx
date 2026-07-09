import { ArchiveRestore } from "lucide-react";
import type { ColumnDef } from "@/components/ui/list-table";
import type { Pwa, PwaTemplate } from "@/api/pwas";
import { OUTLINE_BTN } from "@/components/pwa/pwa-outline-btn";
import { PwaStatusBadge } from "./pwa-status-badge";
import { PwaTagChip } from "./pwa-tag-chip";

const TEMPLATE_LABELS: Record<PwaTemplate, string> = {
  app_store: "App Store",
  google_play: "Google Play",
};

export function createPwaTrashColumns({
  onRestore,
}: {
  onRestore: (id: number) => void;
}): ColumnDef<Pwa>[] {
  return [
    {
      key: "name",
      header: "PWA",
      sortable: true,
      cell: (row) => <span className="font-medium">{row.name}</span>,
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
      cell: (row) => (
        <div className="flex flex-wrap items-center gap-1.5">
          {(row.tags ?? []).length > 0 ? (
            (row.tags ?? []).map((tag) => (
              <PwaTagChip key={tag}>{tag}</PwaTagChip>
            ))
          ) : (
            <span className="text-[#737373] dark:text-[#737F8B]">—</span>
          )}
        </div>
      ),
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
      headerClassName: "w-[140px]",
      cell: (row) => (
        <div className="flex justify-end">
          <button
            type="button"
            onClick={() => onRestore(row.id)}
            className={OUTLINE_BTN}
          >
            <ArchiveRestore />
            Восстановить
          </button>
        </div>
      ),
    },
  ];
}
