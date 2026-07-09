export type ParserCategory = {
  id: number;
  category_name: string;
};

export const actions = {
  edit: 'edit',
  delete: 'delete',
};

export type MenuAction = keyof typeof actions;
