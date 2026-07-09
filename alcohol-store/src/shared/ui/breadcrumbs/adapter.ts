import { type Breadcrumb } from './model.ts';
import { routerName } from '@/router';
import { type BreadcrumbFromServer, ProductPageType } from '@/entities/product';

export function initBreadcrumbs(): Breadcrumb[] {
  return [{ name: 'Главная', link: { name: routerName.INDEX } }];
}

export function breadCrumbAdapter(
  serverBreadcrumbs: BreadcrumbFromServer[],
  currentBreadcrumbItem?: string,
  preBreadcrumb?: Breadcrumb[],
): Breadcrumb[] {
  const breadcrumbs = initBreadcrumbs();

  if (preBreadcrumb?.length) {
    breadcrumbs.push(...preBreadcrumb);
  }

  breadcrumbs.push(
    ...serverBreadcrumbs
      .filter((item) => item.name && item.url)
      .map((item) => {
        const breadcrumb: Breadcrumb = {
          name: item.name || '',
          link: '',
        };

        if (item.type && item.url) {
          switch (item.type) {
            case ProductPageType.CATEGORY:
              breadcrumb.link = {
                name: routerName.CATALOG_BY_CATEGORY,
                params: { id: item.url },
              };
              break;
            default:
              breadcrumb.link = '';
              break;
          }
        }

        return breadcrumb;
      }),
  );

  if (currentBreadcrumbItem) {
    const currentBreadcrumb = breadcrumbs.find(
      (item) => item.name === currentBreadcrumbItem,
    );

    if (currentBreadcrumb) {
      currentBreadcrumb.link = '';
    } else {
      breadcrumbs.push({
        name: currentBreadcrumbItem,
      });
    }
  }

  return breadcrumbs;
}
