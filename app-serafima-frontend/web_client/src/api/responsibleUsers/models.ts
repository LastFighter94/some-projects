import { InvestmentProject } from 'src/api/models';
import { UserRole, EditUserRole } from 'src/api/roles/models';
import { UserPosition } from 'src/api/positions/models';

export type HistoryEvent = {
  comment: string;
  created_by_id: null;
  created_at: string;
  action_type: 'project' | 'user' | 'role';
};

export type InvestmentProjectToAdd = {
  user_id: number;
  projects_id: number[];
};

export type NewRole = {
  role_id: number;
  user_id: number;
  investment_project_id: number;
};

export type NewPosition = {
  position_id: number;
  user_id: number;
};

export interface ResponsibleUser {
  login: string;
  work_email: string;
  email: string;
  first_name: string;
  last_name: string;
  patronymic: string;
  sub: string;
  id?: number;
  assignment_history?: HistoryEvent[];
  investment_projects?: InvestmentProject[];
  users_roles?: EditUserRole[];
  investProjectsIds?: number[];
  investProjectsIdsBeforeEdit?: number[];
  roles?: UserRole[];
  positions?: UserPosition[];
  positionId?: number;
  positionIdBeforeEdit?: number;
  fio?: string;
}

export interface UserBody {
  login: string;
  work_email: string;
  email: string;
  first_name: string;
  last_name: string;
  patronymic: string;
}

export interface User extends UserBody {
  id: number;
  sub: string;
}
