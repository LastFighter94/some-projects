<template>
  <div :class="b()">
    <UiBreadcrumbs :list="getBreadcrumb" />
    <UiContainer>
      <ArtraWidget />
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
import { ArtraWidget } from '@/pages/artra/components/widget';
import { UiContainer } from '@/shared/ui/blocks/container';
import { useStyle } from '@/shared/lib/style';

const pageUrl = useRequestURL();
const cityStore = useCityStore();

const getBreadcrumb = computed(() => {
  return [
    {
      name: cityStore.mainPageName,
      link: routerPath.index(),
    },
    {
      name: ' Artra, Vitrum, Кальций-Д3',
    },
  ];
});

const { b } = useStyle('artra');

useSeoMeta(seoConfig.artra(pageUrl));
</script>

<style scoped lang="scss">
$block: 'artra';

.#{$block} {
}
</style>
