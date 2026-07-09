import { DomainsTableWithAuction } from "@/widgets/domains-tables/ui/domains-table-with-auction";
import { getParserDomains } from "@/entities/domain/model/upload.api";
import { useParserDatabaseFiltersStore } from "@/features/search-features/model/store";

export function ParserDatabaseTable() {
  return (
    <DomainsTableWithAuction
      fetcher={getParserDomains}
      store={useParserDatabaseFiltersStore}
      queryScope="parser-database"
      csvFileName="parser-database"
    />
  );
}
