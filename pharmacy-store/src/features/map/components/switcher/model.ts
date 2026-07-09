export enum MapSwitcherEvents {
  updateTakeToday = 'update:take-today',
  updateAroundClock = 'update:around-clock',
  selectAddress = 'select-address',
  onSwitch = 'onSwitch',
  updateValue = 'update:value',
}

export enum MapSwitcherStyles {
  DEFAULT = 'default',
  SECONDARY = 'secondary',
}

export type MapSwitcherType = 'map' | 'list';

export interface IMapSwitcher {
  text: string;
  value: MapSwitcherType;
}
