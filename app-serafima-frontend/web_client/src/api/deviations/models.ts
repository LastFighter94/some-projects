export interface DeviationBody {
  operation_topic: string;
  reason: string;
  root_reason?: string;
  reason_category_id?: string;
}

export interface Deviation extends DeviationBody {
  id: number;
  operation_id: number;
  operation_topic: string;
  author: string;
  created_at: string;
}

export interface DeviationCategory {
  id: number;
  category: string;
  parent_id: null | number;
}
