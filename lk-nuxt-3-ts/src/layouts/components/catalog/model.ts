import { SvgIcons } from '~/shared/ui/svg/model.ts';
import { routerName, routerRusNameByRouterName } from '~/router/model.ts';

export type MenuItem =
  | {
      type: 'route';
      iconName: keyof typeof SvgIcons;
      title: (typeof routerRusNameByRouterName)[keyof typeof routerRusNameByRouterName];
      routeName: (typeof routerName)[keyof typeof routerName];
    }
  | {
      type: 'custom';
      iconName: keyof typeof SvgIcons;
      title: string;
      link: string;
    };
