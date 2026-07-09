export enum TabVariants {
  BORDER_BOTTOM_PADDING = 'border-bottom-padding',
  BORDER_BOTTOM = 'border-bottom',
  ROUNDED = 'rounded',
  LINE = 'line',
  DEFAULT = 'default',
}
export enum TabEventNames {
  ON_TOGGLE_ITEM = 'onToggleItem',
}
export interface TabEvents {
  (e: 'onToggleItem', tab: TabOptionsType): void;
}

export interface Identifiable<T = number> {
  id: T;
}
export interface TabOptionsType extends Identifiable {
  value: string;
}
