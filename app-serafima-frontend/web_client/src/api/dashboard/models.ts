export interface OilProductionPlan {
  investment_project_id: number;
  investment_project_name: string;
  report_month: string;
  total_value: string;
  monitoring: string;
}

export interface OsmChart {
  date: string;
  product_type: 'План' | 'Факт';
  created_at: string;
  p1: number;
  p2: number;
  p3: number;
  p4: number;
  total: number;
  investment_project: {
    id: number;
    name: string;
    description: string | null;
    projects_count: number;
  };
  id: number;
}

export interface ChartInfo {
  created_at: string;
  updated_by: {
    full_name: string | null;
    id: string | number | null;
  };
}

export interface OsmChartRow extends OsmChart {
  // в связи с тем что компонент тоже называется OsmChart
  // todo - переименовать тип OsmChart выше
  unusedKey?: string;
}

export interface OilProductionFact {
  investment_project_id: number;
  investment_project_name: string;
  report_month: string;
  total_value: string;
}

export interface KPRValueOperations {
  investment_project_id: number;
  investment_project_name: string;
  operation_name: string;
  started_plan: string; // Дата в формате ISO (строка)
  finished_plan: string; // Дата в формате ISO (строка)
  started_fact: string; // Дата в формате ISO (строка)
  finished_fact: string; // Дата в формате ISO (строка)
  status: string;
}
export interface BarValueOperations {
  report_date: string;
  report_time: string;
  object_id: number;
  plan_uvs: string | number;
  fact_uvs: string | number;
  delta_uvs: string | number;
  network_comment: string | null;
  investment_project: string;
  plan_before?: string | number; // расчетное свойство
}

export interface TotalProductionNewData {
  investment_project_id: number;
  investment_project_name: string;
  object_id: number | null;
  report_date: string;
  plan: number;
  fact: number;
  accum_plan: number;
  deviation_day: number;
  deviation: number;
  comments: null | string;
}

export type PeriodVariant =
  | 'custom'
  | '6_months'
  | '1_year'
  | '2_years'
  | '5_years';

export interface TotalProductionSubsoil {
  category: string;
  investment_project_id: number;
  investment_project_name: string;
  monitoring_version: string;
  month_year: string;
  sum: number;
}

export interface GRRItem {
  subsoil_area: string;
  kgis_url: string | null;
  work_amt: number;
  responsible: string;
  plan_start: string;
  plan_end: string;
  fact_start: string;
  fact_end: string;
  lag_description: string;
  year: number;
  value: number | null;
  work_description: string | null;
  id: number;
  investment_project: {
    id: number;
    name: string;
    description: string | null;
    projects_count: number;
    cluster: {
      id: number;
      name: string;
    };
  };
  created_at: string;
  cluster: {
    id: number;
    name: string;
  };
  created_by: {
    id: number;
    full_name: string;
  };
  monitoring: {
    id: number;
    full_name: string;
  };
  status: {
    name: string;
    id: number;
  };
  season: {
    name: string;
    id: number;
  };
  work_type: {
    name: string;
    id: number;
  };
  work_name: {
    name: string;
    id: number;
  };
}

export interface DataCompositionItem {
  id: number;
  created_at: string;
  updated_at: string;
  name: string;
  row: number;
  column: number;
  can_edit: boolean;
  value: null | string;
  link: null | string;
  updated_by: null | {
    id: number;
    full_name: string;
  };
}
