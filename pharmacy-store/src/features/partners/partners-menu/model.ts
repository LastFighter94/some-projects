import { RouteLocationRaw } from 'vue-router';
import { IconName } from '@/shared/ui/icon';

export interface PartnersMenuItem {
  id: string;
  text: string;
  icon?: IconName;
  link?: RouteLocationRaw;
}
