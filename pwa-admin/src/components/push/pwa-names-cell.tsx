import type { Campaign } from "@/api/campaigns";

function formatPwaNames(row: Campaign): string {
  if (row.pwa_names && row.pwa_names.length > 0) {
    return row.pwa_names.map((p) => p.name).join(", ");
  }
  if (row.pwa_ids && row.pwa_ids.length > 0) {
    return row.pwa_ids.map((id) => `#${id}`).join(", ");
  }
  return "—";
}

export function PwaNamesCell({ row }: { row: Campaign }) {
  const text = formatPwaNames(row);
  return (
    <span className="block max-w-[200px] truncate" title={text}>
      {text}
    </span>
  );
}
