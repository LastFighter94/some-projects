export type Permission = {
  name: string;
  codename: string;
  id?: number;
  created_at?: string;
};

export type RolePermission = Permission & {
  id: number;
  is_active?: boolean;
};

export const actions = {
  delete: 'delete',
};

export type MenuAction = keyof typeof actions;
