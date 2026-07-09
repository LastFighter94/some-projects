import type { RouteLocationNormalized } from 'vue-router';
import { AppLayoutsEnum, AppLayoutToFileMap } from '@/components/layouts/model';
// import { defaultLayout } from '@/components/layouts/default';
// import { authLayout } from '@/components/layouts/auth';
// import { emptyLayout } from '@/components/layouts/empty';

export async function loadLayoutMiddleware(route: RouteLocationNormalized): Promise<void> {
  const { layout } = route.meta;
  const normalizedLayoutName = layout || (route.matched.length ? AppLayoutsEnum.default : AppLayoutsEnum.empty);

  // if (normalizedLayoutName === AppLayoutsEnum.default) {
  //   // @ts-ignore
  //   route.meta.layoutComponent = defaultLayout;
  // }
  //
  // if (normalizedLayoutName === AppLayoutsEnum.auth) {
  //   // @ts-ignore
  //   route.meta.layoutComponent = authLayout;
  // }
  //
  // if (normalizedLayoutName === AppLayoutsEnum.empty) {
  //   // @ts-ignore
  //   route.meta.layoutComponent = emptyLayout;
  // }

  const fileName = AppLayoutToFileMap[normalizedLayoutName];
  const fileNameWithoutExtension = fileName.split('.vue')[0];
  const [directory, file] = fileNameWithoutExtension.split('/');

  const component = await import(`../../components/layouts/${directory}/${file}.vue`);
  route.meta.layoutComponent = component.default;
}
