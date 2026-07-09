<template>
  <UiBreadcrumbs :list="breadcrumbs" />
  <UiContainer :class="b(true)">
    <RefundContent />
  </UiContainer>
</template>

<script setup lang="ts">
import { useRuntimeConfig } from 'nuxt/app';
import { UiContainer } from '@/shared/ui/blocks/container';
import { UiBreadcrumbs } from '@/shared/ui/breadcrumbs';
import { useStyle } from '@/shared/lib/style';
import { RefundContent } from '@/pages/refund/components/content';
import { useCityStore } from '@/entities/city';
import { routerPath } from '@/router';

const cityStore = useCityStore();
const {
  public: { isDefaultTheme },
} = useRuntimeConfig();

const breadcrumbs = [
  { name: cityStore.mainPageName, link: routerPath.index() },
  {
    name: isDefaultTheme
      ? 'Правила обмена и возврата товаров в интернет-аптеке 36,6'
      : 'Возврат и обмен лекарств, товаров в интернет-аптеке Горздрав',
  },
];

const { b } = useStyle('refund-page');
</script>

<style scoped lang="scss">
$block: refund-page;

.#{$block} {
  padding: 0 16px;

  @include tablet {
    padding: 0;
  }
}
</style>
