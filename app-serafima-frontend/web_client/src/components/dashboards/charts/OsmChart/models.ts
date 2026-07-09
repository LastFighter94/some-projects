export interface ChartData {
  report_month: string;
  year?: string;
  month?: string;
  monthName?: string;
  plan1?: number;
  plan2?: number;
  fact?: number;
  kpr?: string[];
}

export interface DataByPlan {
  p1: number[];
  p2: number[];
  p3: number[];
  p4: number[];
  p1Two: number[];
  p2Two: number[];
  p3Two: number[];
  p4Two: number[];
}

export type OsmCategoryLabel = 'Нефть' | 'ПНГ' | 'ГГШ';

export type OsmCategoryValue = 'oil' | 'rg' | 'gg';
