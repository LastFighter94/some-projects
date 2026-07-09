import { h } from 'vue';
import { extendedTheme, THEME, ThemedProps } from './model.ts';

export default function useTheme(themeComponents: ThemedProps) {
  const defaultTheme = THEME.THIRTY_SIX_SIX;
  const currentTheme = (import.meta.env.VITE_THEME as THEME) || defaultTheme;
  const currentComponent =
    themeComponents[currentTheme] ||
    themeComponents[extendedTheme[currentTheme] || currentTheme];
  const theme = currentComponent || themeComponents[defaultTheme];

  return {
    render() {
      return h(theme);
    },
  };
}
