export interface FactorAnalysisGasProduction {
  category: string;
  value: number;
  comment: string;
}

export interface FactorAnalysis {
  id: number;
  investment_project_id: number;
  monitoring_id: number;
  field: string;
  parameter: string;
  metric: string;
  value_date: string;
  calculation_result: number;
  comment_calc: string;
  created_at: string;
}

export interface FactorAnalysisExtended extends FactorAnalysis {
  shortMetricTick: string;
}
