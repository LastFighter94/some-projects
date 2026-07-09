import { THEME } from '../shared/lib/theme';
import { pagesByTheme, RouteTheme } from './model.ts';

const defaultTheme = THEME.THIRTY_SIX_SIX;

export const currentThemePages: RouteTheme =
  pagesByTheme[(import.meta.env.VITE_THEME || defaultTheme) as THEME];
