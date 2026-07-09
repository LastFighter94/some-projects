import type { RendererElement } from 'vue';

export enum THEME {
  THIRTY_SIX_SIX = '366',
  GZ = 'gz',
  LOT = 'lot',
}
export const extendedTheme: { [key in THEME]?: THEME } = {
  [THEME.LOT]: THEME.GZ,
};
export type ThemedProps = {
  [THEME.THIRTY_SIX_SIX]: RendererElement;
  [THEME.GZ]: RendererElement;
  [THEME.LOT]?: RendererElement;
};
