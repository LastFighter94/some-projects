import { BreadcrumbFromServer } from '@/entities/product';

export default function breadcrumbAdapter(
  serverBreadcrumbs: BreadcrumbFromServer[],
  currentBreadcrumbItem?: string,
): BreadcrumbFromServer[] {
  const breadcrumbs = serverBreadcrumbs.filter(
    (item) => item.name && item.url && item.name !== currentBreadcrumbItem,
  );

  if (currentBreadcrumbItem) {
    breadcrumbs.push({
      name: currentBreadcrumbItem,
    });
  }

  return breadcrumbs;
}
