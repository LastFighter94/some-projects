export type FilterLimit = {
  filter_name: string;
  daily_limit: number;
  default_limit: number;
  is_override: boolean;
  pending_change: boolean;
};

export type UpdateFilterLimitBody = {
  daily_limit: number;
};

/**
 * Filter names allowed by the backend PUT validator.
 * GET response may include more (it returns all known filters from ENV/DB).
 */
export const EDITABLE_FILTER_NAMES = [
  "whois_monitoring",
  "ahrefs_check",
  "aftermarket_auction",
  "dynadot_auction",
] as const;

export type EditableFilterName = (typeof EDITABLE_FILTER_NAMES)[number];

export function isEditableFilter(name: string): name is EditableFilterName {
  return (EDITABLE_FILTER_NAMES as readonly string[]).includes(name);
}
