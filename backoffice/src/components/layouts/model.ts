export enum AppLayoutsEnum {
  default = 'default',
  auth = 'auth',
  empty = 'empty',
}

export const AppLayoutToFileMap: Record<AppLayoutsEnum, string> = {
  default: 'default/component.vue',
  auth: 'auth/component.vue',
  empty: 'empty/component.vue',
};
