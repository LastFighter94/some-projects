export type MiningInformationGroup = {
  id: number;
  title: string;
};

export const actions = {
  edit: 'edit',
  delete: 'delete',
};

export type MenuAction = keyof typeof actions;
