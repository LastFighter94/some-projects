export const TableSortOrder = {
  ASC: "asc",
  DESC: "desc",
} as const;

export type TableSortOrder =
  (typeof TableSortOrder)[keyof typeof TableSortOrder];
