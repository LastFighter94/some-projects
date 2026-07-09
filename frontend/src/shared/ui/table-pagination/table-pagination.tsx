import * as React from "react";
import { cn } from "@/shared/lib/utils";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/shared/ui/kit/pagination";

type Props = {
  page: number; // 1..N
  pageSize: number;
  total: number;
  onPageChange: (page: number) => void;
  className?: string;
  siblingCount?: number;
};

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}

function getTotalPages(total: number, pageSize: number) {
  return Math.max(1, Math.ceil(total / Math.max(1, pageSize)));
}

function buildPageItems(page: number, totalPages: number, siblingCount: number) {
  const items: Array<number | "ellipsis"> = [];

  const start = clamp(page - siblingCount, 1, totalPages);
  const end = clamp(page + siblingCount, 1, totalPages);

  items.push(1);

  if (start > 2) items.push("ellipsis");

  for (let p = Math.max(2, start); p <= Math.min(totalPages - 1, end); p++) {
    items.push(p);
  }

  if (end < totalPages - 1) items.push("ellipsis");

  if (totalPages > 1) items.push(totalPages);

  return items.filter((v, i, arr) => arr.indexOf(v) === i);
}

export function TablePagination({
  page,
  pageSize,
  total,
  onPageChange,
  className,
  siblingCount = 1,
}: Props) {
  const totalPages = getTotalPages(total, pageSize);
  const safePage = clamp(page, 1, totalPages);

  const items = React.useMemo(
    () => buildPageItems(safePage, totalPages, siblingCount),
    [safePage, totalPages, siblingCount],
  );

  const go = (p: number) => onPageChange(clamp(p, 1, totalPages));

  return (
    <Pagination className={cn("justify-end bg-transparent", className)}>
      <PaginationContent className="">
        <PaginationItem>
          <PaginationPrevious
            href="#"
            className="bg-transparent shadow-none"
            onClick={(e) => {
              e.preventDefault();
              go(safePage - 1);
            }}
          />
        </PaginationItem>

        {items.map((it, idx) => {
          if (it === "ellipsis") {
            return (
              <PaginationItem key={`e-${idx}`}>
                <PaginationEllipsis />
              </PaginationItem>
            );
          }

          const p = it;
          return (
            <PaginationItem key={p}>
              <PaginationLink
                href="#"
                isActive={p === safePage}
                className="shadow-none"
                onClick={(e) => {
                  e.preventDefault();
                  go(p);
                }}
              >
                {p}
              </PaginationLink>
            </PaginationItem>
          );
        })}

        <PaginationItem>
          <PaginationNext
            href="#"
            className="bg-transparent shadow-none"
            onClick={(e) => {
              e.preventDefault();
              go(safePage + 1);
            }}
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}
