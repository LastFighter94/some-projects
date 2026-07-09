import { useMemo } from "react";

import { useAuctionSourcesQuery } from "@/features/auction/model/queries";

import { DomainsTable, type DomainsTableProps } from "@/widgets/domains-table/ui/domains-table";

/**
 * Wires a `sourceCode -> displayName` map (from `GET /auction-sources`) into the
 * shared domains table. The auction flag itself (`found_on_auction`) and the
 * list of source codes (`auction_sources`) are already part of the list
 * response, so no extra per-row fetches are needed.
 */
export function DomainsTableWithAuction(props: Omit<DomainsTableProps, "sourceNameByCode">) {
  const sourcesQuery = useAuctionSourcesQuery({ enabled: true });

  const sourceNameByCode = useMemo(() => {
    const map = new Map<string, string>();
    for (const s of sourcesQuery.data?.items ?? []) {
      map.set(s.source, s.name);
    }
    return map;
  }, [sourcesQuery.data]);

  return <DomainsTable {...props} sourceNameByCode={sourceNameByCode} />;
}
