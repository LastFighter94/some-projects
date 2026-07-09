export const actions = {
  edit: 'edit',
  editUser: 'editUser',
  open: 'open',
  delete: 'delete',
  create: 'create',
  showUserHistory: 'showUserHistory',
} as const;

export type responsibleUsersActionForm =
  | 'create'
  | 'edit'
  | 'open'
  | 'showUserHistory';

export interface FilterProps {
  login: string[];
  work_email: string[];
  investmentProjects: string[];
  roles: string[];
}
