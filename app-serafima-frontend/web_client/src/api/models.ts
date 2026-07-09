export interface IAuthTokens {
  accessToken: string;
  refreshToken: string;
}

export const projectCardTypes = {
  WELL_PAD: 'well_pad',
  OIL_GAS_PIPELINE: 'oil_gas_pipeline',
  STORAGE_PARK: 'storage_park',
  BUOS: 'BUOS',
  PSP: 'PSP',
} as const;

export type ProjectCardTypes =
  (typeof projectCardTypes)[keyof typeof projectCardTypes];

export interface ProjectCard {
  id: string;
  name: string;
  project_code: string;
  mvz_code: string;
  gate: string;
  type: ProjectCardTypes;
  finished_plan: string | null;
  plan_fact_days_delta: number | null;
  assignments_count: number;
  messages_count: number;
}

export interface Task {
  id: number;
  name: string;
  project_code: string;
  pneumatic_id: number;
  created_at: string;
  created_by_email: string;
  assigned_to_email: string;
  is_active: boolean;
  content: string;
}

export interface Cluster {
  id: number;
  name: string;
}

export interface InvestmentProject {
  id: number;
  name: string;
  description: string | null;
  projects_count: number;
  cluster: Cluster;
}

export interface GanttItem {
  id: number;
  parent_id: number;
  operation_name: string;
  started_plan: string;
  finished_plan: string;
  started_fact: string;
  finished_fact: string;
  level: number;
  project_code: string;
  mvz_code: string | null;
  monitoring: string | null;
  started_predict: string;
  finished_predict: string;
  is_key_milestone: boolean | null;
  is_control_milestone: boolean | null;
}

export interface OperNews {
  id: number;
  source: string;
  invest_project_id: number;
  is_critical: boolean;
  created_at: string;
  title: string;
  content: string | null;
  source_url: string;
  link: string | null;
  assignment_id: number | null;
  assignments_count: number | null;
  message_id: number | null;
}

export interface MilestoneNews {
  id: number;
  operation_id: string;
  project_code: string;
  created_at: string;
  name: string;
  reason: string | null;
  priority: string | null;
  responsibility: string;
  invest_project_id: number;
  assignments_count: number | null;
  message_id: number | null;
}

export interface InvestProjectMessageResponse {
  id: number;
  recipient: string;
  title: string;
  message: string;
  created_by: string;
  created_at: string;
  updated_at: string;
  file_name: string | null;
  file_path: string | null;
  is_urgent: boolean;
}

export interface InvestProjectPoruchenieResponse {
  title: string;
  content: string;
  assigned_to_email: string;
  control_date: string;
  is_urgent: boolean;
  status: string;
  id: number;
  message_id: null;
  is_deligated: boolean;
  deligation_commentary: null;
  commentary: null;
  created_by_email: string;
  link: string;
}

export interface MessageInVidgetBody {
  invest_project_id: number;
  title: string;
  recipient: string;
  message: string;
  is_urgent?: boolean;
}

export const circleStatuses: Record<string, string> = {
  Черный: '#000000',
  Красный: '#cb2525',
  Зелёный: '#22b624',
  Белый: '#ffffff',
  Желтый: '#ece922',
  'Жёлтый с крестиком': '#ece922',
};

export type Operations = {
  name: string;
  project_code: string;
  mvz_code: string;
  tree_gant_id: number;
  plan: number;
  fact: number;
};

type CircleStatusKey = keyof typeof circleStatuses;

export interface WellPadsStatus {
  name: string;
  project_code: string;
  mvz_code: string;
  tree_gant_id: number;
  operations: Operations[];
  geologic_traffic_light: {
    type: 'string';
    status: CircleStatusKey;
  }[];
}

export interface KprData {
  operation_name: string;
  end_plan_dt: string;
  operation_status: string | null;
  investment_project: {
    id: number;
    name: string;
    description: string | null;
    projects_count: number;
  };
  updated_at: string;
  id: number;
}

export interface AdditionalOpex {
  category: string;
  value_sum: number;
  comment: string;
}

export interface Timeline {
  investment_project_id: number;
  monitoring_version: string;
  date: string;
  value_long: string;
  value_short: string;
}
