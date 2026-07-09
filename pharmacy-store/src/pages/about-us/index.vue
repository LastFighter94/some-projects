<template>
  <div :class="b()">
    <UiBreadcrumbs :list="getBreadCrumbs" />

    <UiContainer>
      <div :class="b('content')">
        <AboutUs />
      </div>
    </UiContainer>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRequestURL } from 'nuxt/app';
import { AboutUs } from '@/pages/about-us/components';
import { UiContainer } from '@/shared/ui/blocks/container';
import { Breadcrumb, UiBreadcrumbs } from '@/shared/ui/breadcrumbs';
import { routerPath } from '@/router';
import { seoConfig } from '@/shared/config';
import { useStyle } from '@/shared/lib/style';
import { useCityStore } from '@/entities/city';

const cityStore = useCityStore();
const getBreadCrumbs = ref<Breadcrumb[]>([
  {
    name: cityStore.mainPageName,
    link: routerPath.index(),
  },
  {
    name: 'О компании',
  },
]);

const pageUrl = useRequestURL();

useSeoMeta(seoConfig.aboutUsPage(pageUrl));

const { b } = useStyle('about-us-page');
</script>

<style scoped lang="scss">
$block: 'about-us-page';

.#{$block} {
  &__content {
    padding: 0 16px;

    @include tablet {
      padding: 0;
    }
  }
}
</style>
