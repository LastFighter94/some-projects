<template>
  <div :class="b(true)">
    <UiBreadcrumbs :list="getBreadCrumbs" />
    <UiContainer>
      <div :class="b('content')">
        <PartnersMenu />
        <Benefits />
      </div>
    </UiContainer>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRequestURL } from 'nuxt/app';
import { Benefits } from '@/pages/benefits/components';
import { PartnersMenu } from '@/features/partners/partners-menu';
import { UiContainer } from '@/shared/ui/blocks/container';
import { Breadcrumb, UiBreadcrumbs } from '@/shared/ui/breadcrumbs';
import { useStyle } from '@/shared/lib/style';
import { routerPath } from '@/router';
import { seoConfig } from '@/shared/config';

const pageUrl = useRequestURL();
const getBreadCrumbs = ref<Breadcrumb[]>([
  {
    name: 'Главная',
    link: routerPath.index(),
  },
  {
    name: 'Выгоды с картой «Горздрав»',
  },
]);

useSeoMeta(seoConfig.benefitsPage(pageUrl));

const { b } = useStyle('benefits');
</script>

<style scoped lang="scss">
$block: 'benefits';

.#{$block} {
  &__content {
    border: 1px solid color(grey-whisper);

    @include desktop {
      display: flex;
    }
  }
}
</style>
