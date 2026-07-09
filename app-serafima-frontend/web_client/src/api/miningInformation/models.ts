export interface MiningInformationBody {
  investment_project_id?: number | string;
  investment_project?: {
    id: number;
  };
  group?: {
    id: number;
    title: string;
  };
  bonus_indicators: string;
  bonus_size: string;
  unit_ism: string;
  bonus_percentage: string;
  plan: string;
  fact: string;
  completion_percentage: string;
  responsible_user_1: string;
  reasons_not_execution: string;
  punishment_id_user: string;
  percentage_reduction: string;
  lessons_learned: string;
  events_lessons_learned: string;
  responsible_user_2: string;
  validity_period_1: string;
  compensatory_measures: string;
  responsible_user_3: string;
  validity_period_2: string;
  note: string;
  group_title?: string;
}

export interface MiningInformation extends MiningInformationBody {
  id: number;
}
