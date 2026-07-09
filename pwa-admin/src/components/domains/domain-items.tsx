import type { KeyValueItem } from "@/components/ui/key-value-card";
import { dateUtils } from "@/lib/utils/date";
import type { Domain } from "@/api/domains";
import { DomainNsBadge } from "./domain-ns-badge";

export const DOMAIN_SOURCE_LABELS: Record<string, string> = {
  own_cf: "Свой CF",
  purchased: "Купленный",
};

export function getDomainItems(row: Domain): KeyValueItem[] {
  return [
    {
      label: "Домен",
      value: <span className="truncate font-medium">{row.name}</span>,
    },
    {
      label: "Статус NS",
      value: <DomainNsBadge status={row.status} />,
    },
    {
      label: "Привязка к PWA",
      value: row.pwa_id != null ? `PWA #${row.pwa_id}` : "—",
    },
    {
      label: "Способ",
      value: DOMAIN_SOURCE_LABELS[row.source] ?? row.source,
    },
    {
      label: "Добавлен",
      value: dateUtils.shortDate(row.created_at),
    },
  ];
}
