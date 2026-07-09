import { RouteLocationRaw } from 'vue-router';

export interface Breadcrumb {
  name: string;
  link?: RouteLocationRaw;
}
