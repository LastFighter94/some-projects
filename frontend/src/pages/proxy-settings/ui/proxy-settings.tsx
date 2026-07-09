import { useState } from "react";
import { useQuery } from "@tanstack/react-query";

import { getProxies } from "@/entities/proxy/model/proxy.api";
import { TablePagination } from "@/shared/ui/table-pagination/table-pagination";
import { ProxySettingsHeader } from "@/widgets/proxy-settings-header/ui/ProxySettingsHeader";
import { ProxySettingsTable } from "@/widgets/proxy-settings-table/ui/ProxySettingsTable";

const PAGE_SIZE = 50;

export default function ProxySettingsPage() {
  const [page, setPage] = useState(1);

  const query = useQuery({
    queryKey: ["proxies", "list", page, PAGE_SIZE],
    queryFn: async ({ queryKey }) => {
      const [, , requestedPage, limit] = queryKey as [string, string, number, number];
      const first = await getProxies({
        limit,
        offset: (requestedPage - 1) * limit,
        sort_by: "created_at",
        sort_order: "desc",
      });
      const total = first.total ?? 0;
      const totalPages = Math.max(1, Math.ceil(total / limit));
      if (requestedPage > totalPages) {
        return getProxies({
          limit,
          offset: (totalPages - 1) * limit,
          sort_by: "created_at",
          sort_order: "desc",
        });
      }
      return first;
    },
  });

  const total = query.data?.total ?? 0;
  const items = query.data?.items ?? [];

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const effectivePage = Math.min(Math.max(1, page), totalPages);

  return (
    <div className="h-full min-h-0 flex flex-col gap-y-[10px]">
      <ProxySettingsHeader total={total} />
      <ProxySettingsTable items={items} isLoading={query.isPending} />
      <TablePagination
        className="mt-1 shrink-0"
        page={effectivePage}
        pageSize={PAGE_SIZE}
        total={total}
        onPageChange={setPage}
      />
    </div>
  );
}
