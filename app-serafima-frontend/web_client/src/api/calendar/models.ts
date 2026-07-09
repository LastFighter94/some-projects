export const colorStatusValues = {
  plan: 'plan',
  late: 'fuckup',
  uncompleted: 'not_completed',
  completed: 'completed',
  unknown: 'unknown',
} as const;

export interface RowDfFactData {
  agent_id: number;
  uuid: string;
  version: number;
  df_created_by: string;
  df_created: string;
  workflow_id: number | null;
  is_approved: boolean;
  df_type: string;
  id: number;
  monitoring: string;
}

export interface ResponsibleUserCalendarData {
  name: string;
  email: string;
}

export interface DfCalendarFactData {
  id: number;
  row_df_data: RowDfFactData;
  fact_date: string | null;
  report_url: string | null;
  plan_data_id: number | null;
  name: string | null;
  source_department: string | null;
  responsible_users: ResponsibleUserCalendarData[] | null;
  deadline: string | null;
  monitoring: string;
  isShowData?: boolean;
  color_status: (typeof colorStatusValues)[keyof typeof colorStatusValues];
  dayData?: string;
}

export interface DfCalendarPlanData {
  df_type: string;
  deadline: string | null;
  description: string;
  source_department: string | null;
  responsible_users: ResponsibleUserCalendarData[] | null;
  id: number;
  isShowData?: boolean;
  color_status: (typeof colorStatusValues)[keyof typeof colorStatusValues];
  dayData?: string;
  file_name: string;
}
//
export interface CamundaCalendarPlanData {
  current_date: string;
  description: string;
  file_name: string;
  responsible_users: ResponsibleUserCalendarData[] | null;
  id: number;
  isShowData?: boolean;
  color_status: (typeof colorStatusValues)[keyof typeof colorStatusValues];
  document_status?: number;
  dayData?: string;
}

export interface CamundaDoc {
  id: number;
  actual_uploaded_file_name: string;
  mask_file_name: string;
  open_cloud_link: string;
  created_by_id: number;
  updated_by_id: number;
  report_id: number;
  created_at: string;
  updated_at: string;
  responsibles: (number | string)[];
  file_creation_date: string;
  download_file_name: null | string;
  download_file_link: string;
  source_link: string;
  document_id: number;
}

export interface CamundaHistoryLog {
  id: number;
  actual_uploaded_file_name: string;
  mask_file_name: string;
  open_cloud_link: string;
  created_by: {
    id: number;
    full_name: string;
  };
  updated_by: {
    id: number;
    full_name: string;
  };
  report_id: number;
  document_id: number;
  file_creation_date: string;
  download_file_link: string;
  download_file_name: string;
  responsibles: {
    id: number;
    full_name: string;
  }[];
  created_at: string;
  updated_at: string;
}

export interface CamundaCalendarFactData {
  id: number;
  title: string;
  content: string;
  responsibles: string[];
  owners: string[];
  actual_uploaded_file_names_list: string[] | null;
  camunda_docs: CamundaDoc[];
  is_deleted: boolean;
  document_id: number;
  completion_date: string;
  file_name: string;
  file_url: string | null;
  plan_document?: CamundaCalendarPlanData;
  plan_responsible_users: ResponsibleUserCalendarData[] | null;
  isShowData?: boolean;
  file_creation_date?: string | null;
  color_status: (typeof colorStatusValues)[keyof typeof colorStatusValues];
  dayData?: string;
}

export interface CalendarData {
  id: number;
  description: string;
  current_date: string;
  // четыре позиции ниже приходят либо с данными, либо пустым массивом
  df_catalogs: DfCalendarFactData[];
  df_plan_catalogs: DfCalendarPlanData[];
  camunda_reports: CamundaCalendarFactData[];
  plan_reports: CamundaCalendarPlanData[];
}
