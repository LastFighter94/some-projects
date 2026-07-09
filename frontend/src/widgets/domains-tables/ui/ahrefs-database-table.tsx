import { DomainsTableWithAuction } from "@/widgets/domains-tables/ui/domains-table-with-auction";
import { getAhrefsDomains } from "@/entities/domain/model/upload.api";
import { useAhrefsDatabaseFiltersStore } from "@/features/search-features/model/store";

export function AhrefsDatabaseTable() {
  return (
    <DomainsTableWithAuction
      fetcher={getAhrefsDomains}
      store={useAhrefsDatabaseFiltersStore}
      queryScope="ahrefs-upload-database"
      csvFileName="ahrefs-upload-database"
    />
  );
}
