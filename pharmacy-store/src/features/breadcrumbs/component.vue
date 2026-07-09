<template>
  <UiBreadcrumbs :list="updatedList" />
</template>

<script setup lang="ts">
import { PropType } from 'vue';
import { Breadcrumb, UiBreadcrumbs } from '@/shared/ui/breadcrumbs';
import { useCityStore } from '@/entities/city';
import { routerPathContext } from '@/router';
import { BreadcrumbFromServer, ProductPageType } from '@/entities/product';

const props = defineProps({
  list: {
    type: Array as PropType<BreadcrumbFromServer[]>,
    default: () => [],
  },
  preBreadcrumb: {
    type: Object as PropType<Breadcrumb | null>,
    default: () => null,
  },
  includeHome: {
    type: Boolean,
    default: false,
  },
});

const cityStore = useCityStore();
const router = routerPathContext({ cityPrefix: cityStore.cityPrefix });

const updatedList = computed<Breadcrumb[]>(() => {
  const breadcrumbs: Breadcrumb[] = [];

  if (props.includeHome) {
    breadcrumbs.push({
      name: cityStore.mainPageName,
      link: router.index(),
    });
  }

  if (props.preBreadcrumb) {
    breadcrumbs.push(props.preBreadcrumb);
  }

  breadcrumbs.push(
    ...props.list.map((item) => {
      const breadcrumb: Breadcrumb = {
        name: item.name || '',
        link: '',
      };

      if (item.type && item.url) {
        switch (item.type) {
          case ProductPageType.CATEGORY:
            breadcrumb.link = router.categoryId({ id: item.url });
            break;
          case ProductPageType.PRODUCT_UNION:
            breadcrumb.link = router.ospId(item.url);
            break;
          case ProductPageType.PRODUCT:
            breadcrumb.link = router.productId(item.url);
            break;
          default:
            breadcrumb.link = '';
            break;
        }
      }

      return breadcrumb;
    }),
  );

  return breadcrumbs;
});
</script>
