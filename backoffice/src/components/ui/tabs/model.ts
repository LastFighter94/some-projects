export type TabItemValue = string | number | null

export interface TabItem {
  label: string
  value: TabItemValue,
  textColor?: string // пример --color-accent-yellow
}

export enum TabViews {
  primary = 'primary',
  secondary = 'secondary',
  tertiary = 'tertiary',
}

export enum TabsEvents {
  updateValue = 'update:value',
}
