<template>
  <div :class="b(true)">
    <UiBreadcrumbs :list="getBreadCrumbs" />
    <UiContainer>
      <div :class="b('content')">
        <PartnersMenu v-if="!isDefaultTheme" />
        <Partners />
      </div>
    </UiContainer>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRequestURL, useRuntimeConfig } from 'nuxt/app';
import { PartnersMenu } from '@/features/partners/partners-menu';
import { Partners } from '@/pages/partners/components';
import { UiContainer } from '@/shared/ui/blocks/container';
import { Breadcrumb, UiBreadcrumbs } from '@/shared/ui/breadcrumbs';
import { routerPath } from '@/router';
import { useStyle } from '@/shared/lib/style';
import { seoConfig } from '@/shared/config';

const {
  public: { isDefaultTheme },
} = useRuntimeConfig();
const pageUrl = useRequestURL();
const getBreadCrumbs = ref<Breadcrumb[]>([
  {
    name: 'Главная',
    link: routerPath.index(),
  },
  {
    name: 'Партнеры',
  },
]);

useSeoMeta(seoConfig.partnersPage(pageUrl));

const { b } = useStyle('partners-page');
</script>

<style scoped lang="scss">
$block: 'partners-page';

.#{$block} {
}

.#{$block}--theme--366 {
  .#{$block} {
    &__content {
      padding: 0 16px;
    }
  }
}

.#{$block}--theme--gz {
  .#{$block} {
    &__content {
      @include small-desktop {
        padding: 0;
        border: 1px solid color(grey-whisper);
      }

      @include desktop {
        display: flex;
        gap: 28px;
      }
    }
  }
}
</style>
