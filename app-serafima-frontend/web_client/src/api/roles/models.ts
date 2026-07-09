import { InvestmentProject } from 'src/api/models';
import { RolePermission } from '../permissions/models';

export type UserRole = {
  name: string;
  id: number;
  permissions: RolePermission[];
  description?: string;
  is_default?: boolean;
  created_at?: string;
  updated_at?: string;
};

export type EditUserRole = {
  investment_project: InvestmentProject;
  role: {
    id: number;
    name: string;
  };
};

export type RoleName = {
  name: string;
};

export type RoleHistoryStep = {
  action: string;
  creation_date: string;
  id: number;
  role_id: number;
};

export const actions = {
  edit: 'edit',
  copy: 'copy',
  getHistory: 'getHistory',
  delete: 'delete',
};

export type MenuAction = keyof typeof actions;
