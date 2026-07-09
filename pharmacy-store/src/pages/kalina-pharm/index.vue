<template>
  <div :class="b()">
    <UiBreadcrumbs :list="getBreadcrumb" />
    <UiContainer>
      <KalinaPharmWidget />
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
import { KalinaPharmWidget } from '@/pages/kalina-pharm/components/widget';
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
      name: 'Акции сети ЛекОптТорг',
    },
  ];
});

const { b } = useStyle('kalina-pharm');

useSeoMeta(seoConfig.kalinaPharm(pageUrl));
</script>

<style scoped lang="scss">
$block: 'kalina-pharm';

.#{$block} {
}
</style>
