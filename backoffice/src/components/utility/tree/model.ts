export enum UtilityTreeGaps {
  small = 'small',
  medium = 'medium',
}

export enum UtilityTreeEvents {
  rowClicked = 'row-clicked',
}

export enum UtilityTreeHoverEffects {
  none = 'none',
  bg = 'bg',
  border = 'border',
}

export interface UtilityTreeItem {
  [key: string]: any
}

export type UtilityTreeItemWithChildren<T> = {
  [K in keyof T]: T[K]
} & UtilityTreeItem & {
  children: Array<UtilityTreeItemWithChildren<T>>
}

export interface UtilityTreeMapKeys {
  [key: string | number]: number
}

export interface UtilityTreeOpened {
  [key: string]: boolean
}

export type ToggleFn = (item: any) => void
