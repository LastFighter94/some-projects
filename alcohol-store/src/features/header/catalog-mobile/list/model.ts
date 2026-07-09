import { SvgIcons } from '~/shared/ui/svg/model';

export interface ICatalogMobileData {
  text: string;
  link: string;
  icon: object;
}

export const catalogMobileData: ICatalogMobileData[] = [
  { text: 'Водка', link: '/', icon: SvgIcons.vodka },
  { text: 'Вино', link: '/', icon: SvgIcons.wine },
  { text: 'Шампанское', link: '/', icon: SvgIcons.champagne },
  { text: 'Виски', link: '/', icon: SvgIcons.wine },
  { text: 'Коньяк', link: '/', icon: SvgIcons.champagne },
];
