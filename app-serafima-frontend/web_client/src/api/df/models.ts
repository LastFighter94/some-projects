import { CamundaCalendar } from 'src/api/camunda/models';

export interface DfEvent {
  agent_id: number;
  uuid: string;
  version: number;
  df_created_by: string;
  df_created: string; // ISO date string
  start_period: number;
  workflow_id: string | null;
  plan_type?: string;
  is_approved: boolean;
  comment: string;
  df_type: string;
  id: number;
}

export interface DfResponsibleUser {
  login: string;
  work_email: string;
  email: string;
  first_name: string;
  last_name: string;
  patronymic: string;
  sub: string;
  id: number;
}

export interface DfCatalog {
  id: number;
  row_df_data: DfEvent | null;
  responsible_user: DfResponsibleUser | null;
  name: string | null;
  source_department?: string;
  plan_date?: string;
  fact_date?: string;
  isShowData?: boolean;
}

export type MyUnionType = DfCatalog | CamundaCalendar;
