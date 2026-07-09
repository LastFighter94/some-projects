<template>
  <UiBreadcrumbs :list="breadcrumbs" />
  <UiContainer :class="b(true)">
    <DeliveryContent />

    <DeliveryMap />
  </UiContainer>
</template>

<script setup lang="ts">
import { useRequestURL, useRuntimeConfig } from 'nuxt/app';
import { UiContainer } from '@/shared/ui/blocks/container';
import { UiBreadcrumbs } from '@/shared/ui/breadcrumbs';
import { useStyle } from '@/shared/lib/style';
import { useCityStore } from '@/entities/city';
import { routerPath } from '@/router';
import { DeliveryContent } from '@/pages/delivery/components/content';
import { DeliveryMap } from '@/pages/delivery/components/map';
import { seoConfig } from '@/shared/config';

const cityStore = useCityStore();
const pageUrl = useRequestURL();
const {
  public: { isDefaultTheme },
} = useRuntimeConfig();

const breadcrumbs = [
  { name: cityStore.mainPageName, link: routerPath.index() },
  {
    name: isDefaultTheme
      ? 'Правила доставки заказа, условия оформления доставок в интернет-аптеке 36,6'
      : 'Доставка лекарств курьером на дом, заказать лекарства с доставкой в ближайшую аптеку через интернет',
  },
];

useSeoMeta(seoConfig.deliveryPage(pageUrl));
const { b } = useStyle('delivery');
</script>

<style scoped lang="scss">
$block: delivery;

.#{$block} {
}
</style>
