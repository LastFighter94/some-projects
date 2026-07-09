import type { ColumnDef } from "@/components/ui/list-table";
import type { KeyValueItem } from "@/components/ui/key-value-card";
import type { Campaign } from "@/api/campaigns";
import { dateUtils } from "@/lib/utils/date";
import { PushStatusBadge } from "@/components/push/list/push-status-badge";
import { PwaNamesCell } from "@/components/push/pwa-names-cell";

function formatCr(sent: number, opened: number): string {
  if (sent === 0) return "0%";
  return `${Math.round((opened / sent) * 100)}%`;
}

export function getPushCampaignItems(row: Campaign): KeyValueItem[] {
  return [
    {
      label: "Домен",
      value: <span className="truncate font-medium">{row.name}</span>,
    },
    {
      label: "ID",
      value: `#${row.id}`,
    },
    {
      label: "Статус",
      value: <PushStatusBadge status={row.status} />,
    },
    {
      label: "PWA",
      value: <PwaNamesCell row={row} />,
    },
    {
      label: "Запуск",
      value: dateUtils.shortDate(row.next_run_at ?? row.run_at),
    },
    {
      label: "Страна",
      value: row.countries?.[0] ?? "—",
    },
    {
      label: "Отправ.",
      value: row.sent_count,
    },
    {
      label: "Откр.",
      value: row.opened_count,
    },
    {
      label: "CR",
      value: formatCr(row.sent_count, row.opened_count),
    },
  ];
}

export function createPushColumns(): ColumnDef<Campaign>[] {
  return [
    {
      key: "name",
      header: "Домен",
      sortable: true,
      cell: (row) => <span className="font-medium">{row.name}</span>,
    },
    {
      key: "id",
      header: "ID",
      cell: (row) => (
        <span className="text-[#737373] dark:text-[#737F8B]">#{row.id}</span>
      ),
    },
    {
      key: "status",
      header: "Статус",
      sortable: true,
      cell: (row) => <PushStatusBadge status={row.status} />,
    },
    {
      key: "pwa_ids",
      header: "PWA",
      className: "max-w-[200px]",
      cell: (row) => <PwaNamesCell row={row} />,
    },
    {
      key: "next_run_at",
      header: "Запуск",
      sortable: true,
      cell: (row) => (
        <span>{dateUtils.shortDate(row.next_run_at ?? row.run_at)}</span>
      ),
    },
    {
      key: "countries",
      header: "Страна",
      cell: (row) => <span>{row.countries?.[0] ?? "—"}</span>,
    },
    {
      key: "sent_count",
      header: "Отправ.",
      sortable: true,
      cell: (row) => <span>{row.sent_count}</span>,
    },
    {
      key: "opened_count",
      header: "Откр.",
      cell: (row) => <span>{row.opened_count}</span>,
    },
    {
      key: "failed_count",
      header: "CR",
      cell: (row) => <span>{formatCr(row.sent_count, row.opened_count)}</span>,
    },
  ];
}
