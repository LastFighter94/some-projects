export const PLAIN_TABLE_STYLES = {
  wrapper:
    "overflow-hidden rounded-lg border border-[#E5E5E5] dark:border-[#222636]",
  header:
    "[&>tr]:bg-[#F4F6F9] [&>tr]:hover:bg-[#F4F6F9] dark:[&>tr]:bg-[#222636] dark:[&>tr]:hover:bg-[#222636]",
  headerRow: "border-[#E5E5E5] hover:bg-transparent dark:border-[#222636]",
  head: "h-auto px-3 py-3 text-xs font-medium tracking-normal normal-case text-[#0A0A0A] dark:text-[#F8FAFC]",
  bodyRow: "border-[#E5E5E5] hover:bg-transparent dark:border-[#222636]",
  cell: "px-3 py-3 text-xs text-[#0A0A0A] dark:text-[#F8FAFC]",
  emptyText: "text-xs text-[#0A0A0A] dark:text-[#F8FAFC]",
} as const;

export const LIST_TABLE_VARIANT = {
  card: {
    wrapper:
      "overflow-hidden rounded-xl border border-border bg-card shadow-sm",
    header: "",
    headerRow: "border-border",
    head: "px-4 text-sm font-medium tracking-normal normal-case text-muted-foreground",
    headSortable: "cursor-pointer select-none hover:text-foreground",
    bodyRow: "border-border",
    cell: "px-4 py-3.5",
    emptyText: "text-sm text-muted-foreground",
    pagination: "border-t border-border px-4 py-3",
  },
  plain: {
    ...PLAIN_TABLE_STYLES,
    headSortable:
      "cursor-pointer select-none transition-opacity hover:opacity-80",
    pagination: "",
  },
} as const;
