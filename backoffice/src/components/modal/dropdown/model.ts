export enum ModalDropDownEvents {
  updateIsOpen = 'update:is-open',
  show = 'show',
  hide = 'hide'
}

export const Themes = [
  'primary',
  'secondary',
  'menu',
];

export const Placements = [
  'auto',
  'auto-start',
  'auto-end',
  'top',
  'top-start',
  'top-end',
  'right',
  'right-start',
  'right-end',
  'bottom',
  'bottom-start',
  'bottom-end',
  'left',
  'left-start',
  'left-end',
];

export interface DynamicProps {
  shown?: boolean
}
