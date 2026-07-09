export interface IMenuItem {
  label: string;
  icon?: string;
  secondaryIcon?: string;
  to: string;
}

export interface IRouteState {
  menu: Record<string, IMenuItem>;
  subscriptionsCount?: number;
  catalog?: any;
  currentDevice?: number | string | null;
}
