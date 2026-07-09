import { FormButtonViews } from '@/components/form/button/model';

export enum UiTableContextMenuEvents {
  delete = 'delete',
  edit = 'edit',
  show = 'show',
  hide = 'hide',
  customContextMenuEvent = 'custom-context-menu-event',
}

export interface UiTableContextItemMenuProps {
  id: string,
  text: string,
  buttonView: FormButtonViews
}
export interface UiTableContextMenuProps {
  canEdit: boolean
  canDelete: boolean,
  items?: UiTableContextItemMenuProps[],
}

export const UiTableContextMenuDefault = {
  canEdit: false,
  canDelete: false,
};

export const UiTableContextMenuTrue:UiTableContextMenuProps = {
  canEdit: true,
  canDelete: true,
};
