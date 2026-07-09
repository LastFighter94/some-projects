import { type RouteLocationRaw } from 'vue-router';

export interface Breadcrumb {
  name: string;
  link?: RouteLocationRaw;
  useI18n?: boolean;
}
