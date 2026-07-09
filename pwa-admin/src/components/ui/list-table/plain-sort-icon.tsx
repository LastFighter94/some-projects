import { ArrowDown, ArrowUp, ChevronsUpDown } from "lucide-react";
import type { SortOrder } from "./types";

export function PlainSortIcon({
  columnKey,
  sort,
  order,
}: {
  columnKey: string;
  sort?: string;
  order?: SortOrder;
}) {
  if (sort !== columnKey) {
    return <ChevronsUpDown className="size-3 opacity-50" />;
  }
  return order === "asc" ? (
    <ArrowUp className="size-3 text-[#0A0A0A] dark:text-[#F8FAFC]" />
  ) : (
    <ArrowDown className="size-3 text-[#0A0A0A] dark:text-[#F8FAFC]" />
  );
}
