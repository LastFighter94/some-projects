import { Deviation } from 'src/api/deviations/models';

export type { Deviation };

export interface UserAssignment {
  title: string;
  content: string;
  assigned_to_email: string;
  control_date: number;
  is_urgent: boolean;
  status: string;
  id: number;
  message_id: number;
  deligated_to: string;
  commentary: string;
  created_by_email: string;
  parent_id: number;
  pneumatic_url: string;
  created_bi_fio: string;
  responsibles: string[];
}

export interface UserMessages {
  id: number;
  recipient: string[];
  title: string;
  message: string;
  created_by: string;
  created_at: string;
  updated_at: string;
  file_name: string;
  file_path: string;
  is_urgent: boolean;
  assignments_count: number;
  created_by_str: string;
}

export interface UserInvestmentProjects {
  investment_projects_ids: number[];
}
export interface UserInvestmentPermission {
  id: number;
  codename: string;
  name: string;
}
