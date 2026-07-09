<template>
  <div :class="b()">
    <UiBreadcrumbs :list="getBreadcrumb" />
    <UiContainer>
      <CookieWidget />
    </UiContainer>
  </div>
</template>

<script setup lang="ts">
import { useRequestURL, useRuntimeConfig } from 'nuxt/app';
import { computed } from 'vue';
import { UiBreadcrumbs } from '@/shared/ui/breadcrumbs';
import { UiContainer } from '@/shared/ui/blocks/container';
import { useStyle } from '@/shared/lib/style';
import { routerPath } from '@/router';
import { useCityStore } from '@/entities/city';
import { seoConfig } from '@/shared/config';
import { CookieWidget } from '@/pages/cookie/components/widget';

const cityStore = useCityStore();
const pageUrl = useRequestURL();
const {
  public: { isDefaultTheme },
} = useRuntimeConfig();

const getBreadcrumb = computed(() => {
  return [
    {
      name: cityStore.mainPageName,
      link: routerPath.index(),
    },
    {
      name: getBreadCrumbTitle.value,
    },
  ];
});

const getBreadCrumbTitle = computed(() => {
  return isDefaultTheme
    ? 'Как и зачем Аптечная сеть 36,6 использует файлы cookie?'
    : 'Политика в отношении файлов cookie';
});

const { b } = useStyle('cookies');

useSeoMeta(seoConfig.cookiesPage(pageUrl));
</script>

<style scoped lang="scss">
$block: 'cookies';

.#{$block} {
}
</style>
