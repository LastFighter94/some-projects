<template>
  <div :class="b()">
    <UiBreadcrumbs :list="getBreadcrumb" />
    <UiContainer>
      <EvalarLabWidget />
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
import { EvalarLabWidget } from '@/pages/evalar-lab/components/widget';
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
      name: 'Evalar Laboratory',
    },
  ];
});

const { b } = useStyle('evalar-lab');

useSeoMeta(seoConfig.evalarLab(pageUrl));
</script>

<style scoped lang="scss">
$block: 'evalar-lab';

.#{$block} {
}
</style>
