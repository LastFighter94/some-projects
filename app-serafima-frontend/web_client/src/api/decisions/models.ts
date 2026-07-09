export interface IDecision {
  id: number;
  content: string;
  control_date: string;
  created_at: string;
  responsible: string[];
}
export interface ISelectOption {
  label: string;
  value: number;
}

export interface IDecisionFormValues {
  content: string;
  responsible: string[];
  control_date: string;
}
