interface InvestmentProject {
  id: number;
  name: string;
  description: string | null;
  cluster: {
    id: number;
    name: string;
  };
}

interface ChartDataMonitoring {
  id: number;
  full_name: string;
}

interface ChartDataType {
  id: number;
  data_type_name: string;
}

interface ChartDataCategory {
  id: number;
  category_name: string;
}

export interface GpunBaseType {
  id: number;
  investment_project: InvestmentProject;
  date: string;
  value: number;
  created_at: string;
  monitoring: ChartDataMonitoring;
  type: ChartDataType;
  category: ChartDataCategory;
}

export type GeologValuesNew = GpunBaseType;
export type CapexYearsNew = GpunBaseType;
export type ExpenseStructureNew = GpunBaseType;
export type RelativeStructureNew = GpunBaseType;
export type CashFlowNew = GpunBaseType;
export type DiscountFlowNew = GpunBaseType;

export interface CapexStructureNew extends GpunBaseType {
  start_value: number;
  end_value: number;
}
