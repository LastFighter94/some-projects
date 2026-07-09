<template>
  <div :class="b()">
    <UiBreadcrumbs :list="getBreadcrumb" />
    <UiContainer>
      <LaRochePosayWidget />
    </UiContainer>
  </div>
</template>

<script setup lang="ts">
import { useRequestURL, useSeoMeta } from 'nuxt/app';
import { computed } from 'vue';
import { seoConfig } from '@/shared/config';
import { UiBreadcrumbs } from '@/shared/ui/breadcrumbs';
import { routerPath } from '@/router';
import { useCityStore } from '@/entities/city';
import { LaRochePosayWidget } from '@/pages/la-roche-posay/components/widget';
import { UiContainer } from '@/shared/ui/blocks/container';
import { useStyle } from '@/shared/lib/style';

const cityStore = useCityStore();
const pageUrl = useRequestURL();
const getBreadcrumb = computed(() => {
  return [
    {
      name: cityStore.mainPageName,
      link: routerPath.index(),
    },
    {
      name: 'La Roche-Posay',
    },
  ];
});

const { b } = useStyle('la-roche-posay-widget');

useSeoMeta(seoConfig.laRochePosay(pageUrl));
</script>

<style scoped lang="scss">
$block: 'la-roche-posay-widget';

.#{$block} {
}
</style>
