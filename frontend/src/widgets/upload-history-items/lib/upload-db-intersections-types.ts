export type DbIntersectionsFilters = {
  search: string;
  status: string;
  for_sale: string;
  found_on_auction: string;
};

export const DEFAULT_DB_INTERSECTIONS_FILTERS: DbIntersectionsFilters = {
  search: "",
  status: "",
  for_sale: "",
  found_on_auction: "",
};
