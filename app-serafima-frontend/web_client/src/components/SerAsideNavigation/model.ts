import { RouteLocationRaw } from 'vue-router';

export interface INavigationItem {
  label: string;
  key: string;
  to?: RouteLocationRaw;
  exact?: boolean;
  icon?: string;
  permission?: string;
  children?: INavigationItem[];
  expanded?: boolean;
}
