export const actions = {
  edit: 'edit',
  newVersion: 'newVersion',
  tasks: 'tasks',
  delete: 'delete',
};

export interface ISchedule {
  id?: number;
  investment_project_id?: number;
  name: string;
  start_date: string;
  end_date: string;
}

export type MenuAction = keyof typeof actions;
