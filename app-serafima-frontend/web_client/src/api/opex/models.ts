export interface OpexItem {
  id: number;
  // source: string;
  category: string;
  monitoring: string;
  value: number;
  month: string;
}

export interface AdditionalOpex {
  category: string;
  comment: string;
  value_sum: number;
}
