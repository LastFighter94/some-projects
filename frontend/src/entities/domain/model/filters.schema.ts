import type { FilterField } from "@/shared/ui/table-filters";
import type { DomainsQuery, DomainStatus, DomainSource, DomainsSortBy, SortOrder } from "./types";
import type {
  DropcatchQuery,
  DropcatchSortBy,
  HotDomainSortBy,
  HotDomainType,
} from "@/entities/dropcatch/model/types";

export const DOMAIN_STATUS_OPTIONS: { label: string; value: DomainStatus }[] = [
  { label: "New", value: "new" },
  { label: "Filtering", value: "filtering" },
  { label: "Monitoring", value: "monitoring" },
  { label: "Redemption Period", value: "redemption_period" },
  { label: "Pending Delete", value: "pending_delete" },
  { label: "No match", value: "free" },
  { label: "Server Hold", value: "server_hold" },
  { label: "Candidate", value: "candidate" },
  { label: "Purchased", value: "purchased" },
  { label: "Blacklist", value: "blacklist" },
];

export const DOMAIN_SOURCE_OPTIONS: { label: string; value: DomainSource }[] = [
  { label: "Ahrefs Batch", value: "ahrefs_batch" },
  { label: "Ahrefs Linked", value: "ahrefs_linked" },
  { label: "Manual", value: "manual" },
  { label: "Crawler", value: "crawler" },
  { label: "Imported to blacklist", value: "blacklist_import" },
];

export const DOMAIN_SORT_BY_OPTIONS: { label: string; value: DomainsSortBy }[] = [
  { label: "Created", value: "created_at" },
  { label: "Updated", value: "updated_at" },
  { label: "Domain", value: "domain" },
  { label: "Length", value: "length" },
  { label: "Status", value: "status" },
  { label: "TLD", value: "tld" },
  { label: "DR", value: "dr" },
  { label: "UR", value: "ur" },
  { label: "Traffic", value: "traffic" },
];

export const SORT_ORDER_OPTIONS: { label: string; value: SortOrder }[] = [
  { label: "Desc", value: "desc" },
  { label: "Asc", value: "asc" },
];

export const domainsFilterFields: FilterField<keyof DomainsQuery & string>[] = [
  { key: "status", type: "multiSelect", label: "Status", options: DOMAIN_STATUS_OPTIONS },
  { key: "source", type: "multiSelect", label: "Source", options: DOMAIN_SOURCE_OPTIONS },
  { key: "source_file", type: "text", label: "Source Site", placeholder: "wikipedia, ..." },
  { key: "tld", type: "text", label: "TLD", placeholder: "com, net, org" },
  { key: "category", type: "text", label: "Category", placeholder: "business, tech" },

  { key: "old_content", type: "boolean", label: "Old content" },
  { key: "for_sale", type: "boolean", label: "For sale" },
  {
    key: "found_on_auction",
    type: "boolean",
    label: "Found on auction",
    trueLabel: "Yes",
    falseLabel: "No",
    clearable: true,
  },

  { key: "min_dr", type: "numberRange", label: "DR", minKey: "min_dr", maxKey: "max_dr" },
  { key: "min_ur", type: "numberRange", label: "UR", minKey: "min_ur", maxKey: "max_ur" },
  {
    key: "min_traffic",
    type: "numberRange",
    label: "Traffic",
    minKey: "min_traffic",
    maxKey: "max_traffic",
  },

  {
    key: "min_name_length",
    type: "numberRange",
    label: "Name length",
    minKey: "min_name_length",
    maxKey: "max_name_length",
  },
  { key: "name_starts_with", type: "text", label: "Name starts with", placeholder: "abc" },
  { key: "name_ends_with", type: "text", label: "Name ends with", placeholder: "xyz" },
  {
    key: "name_starts_or_ends_with",
    type: "text",
    label: "Name starts/ends with",
    placeholder: "pattern",
  },
  {
    key: "name_not_starts_with",
    type: "text",
    label: "Name does NOT start with",
    placeholder: "bad",
  },
  { key: "name_not_ends_with", type: "text", label: "Name does NOT end with", placeholder: "end" },

  { key: "sort_by", type: "select", label: "Sort by", options: DOMAIN_SORT_BY_OPTIONS },
  { key: "sort_order", type: "select", label: "Order", options: SORT_ORDER_OPTIONS },
];

export const HOT_DOMAIN_TYPE_OPTIONS: { label: string; value: HotDomainType }[] = [
  { value: "auction", label: "Auction" },
  { value: "forsale", label: "For Sale" },
  { value: "free", label: "Free" },
];

export const DROPCATCH_SORT_BY_OPTIONS: { label: string; value: DropcatchSortBy }[] = [
  { label: "Domain", value: "domain" },
  { label: "Length", value: "length" },
  { label: "Status", value: "status" },
  { label: "DR", value: "dr" },
  { label: "UR", value: "ur" },
  { label: "Traffic", value: "traffic" },
  { label: "Ref. domains", value: "referring_domains" },
  { label: "Created", value: "created_at" },
  { label: "Updated", value: "updated_at" },
];

export const HOT_DOMAINS_SORT_BY_OPTIONS: {
  label: string;
  value: DropcatchSortBy | HotDomainSortBy;
}[] = (
  DROPCATCH_SORT_BY_OPTIONS as { label: string; value: DropcatchSortBy | HotDomainSortBy }[]
).concat([
  { label: "End time", value: "end_time" },
  { label: "Price", value: "price" },
  { label: "Score", value: "score" },
]);

export const dropcatchFilterFields: FilterField<keyof DropcatchQuery & string>[] = [
  { key: "tld", type: "text", label: "TLD", placeholder: "com, net, org" },

  { key: "min_dr", type: "numberRange", label: "DR", minKey: "min_dr", maxKey: "max_dr" },
  {
    key: "min_traffic",
    type: "numberRange",
    label: "Traffic",
    minKey: "min_traffic",
    maxKey: "max_traffic",
  },

  {
    key: "min_name_length",
    type: "numberRange",
    label: "Name length",
    minKey: "min_name_length",
    maxKey: "max_name_length",
  },
  { key: "name_starts_with", type: "text", label: "Name starts with", placeholder: "abc" },
  { key: "name_ends_with", type: "text", label: "Name ends with", placeholder: "xyz" },
  {
    key: "name_starts_or_ends_with",
    type: "text",
    label: "Name starts/ends with",
    placeholder: "pattern",
  },
  {
    key: "name_not_starts_with",
    type: "text",
    label: "Name does NOT start with",
    placeholder: "bad",
  },
  { key: "name_not_ends_with", type: "text", label: "Name does NOT end with", placeholder: "end" },

  {
    key: "found_on_auction",
    type: "boolean",
    label: "Found on auction",
    trueLabel: "Yes",
    falseLabel: "No",
    clearable: true,
  },

  { key: "sort_by", type: "select", label: "Sort by", options: DROPCATCH_SORT_BY_OPTIONS },
  { key: "sort_order", type: "select", label: "Order", options: SORT_ORDER_OPTIONS },
];
