<template>
  <div :class="b(true)">
    <UiBreadcrumbs :list="getBreadCrumbs" />

    <UiContainer>
      <div :class="b('content')">
        <p :class="b('title')">
          {{ getTitle }}
        </p>

        <Warranty />
      </div>
    </UiContainer>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { useRequestURL, useRuntimeConfig } from 'nuxt/app';
import { Warranty } from '@/pages/warranty/components/content';
import { UiContainer } from '@/shared/ui/blocks/container';
import { UiBreadcrumbs, Breadcrumb } from '@/shared/ui/breadcrumbs';
import { routerPath } from '@/router';
import { useStyle } from '@/shared/lib/style';
import { seoConfig } from '@/shared/config';

const {
  public: { isDefaultTheme },
} = useRuntimeConfig();
const pageUrl = useRequestURL();
const getBreadCrumbName = computed(() => {
  return isDefaultTheme
    ? 'Гарантии по обмену и возврату товаров в интернет-аптеке 36,6'
    : 'Гарантия на товары в интернет-аптеке Горздрав';
});

const getTitle = computed(() => {
  return isDefaultTheme
    ? 'Гарантии'
    : 'Гарантия на товары в интернет-аптеке Горздрав, положения о замене и возврате товара';
});

const getBreadCrumbs = ref<Breadcrumb[]>([
  {
    name: 'Главная',
    link: routerPath.index(),
  },
  {
    name: getBreadCrumbName.value,
  },
]);

useSeoMeta(seoConfig.warrantyPage(pageUrl));

const { b } = useStyle('warranty');
</script>

<style scoped lang="scss">
$block: 'warranty';

.#{$block} {
  &__content {
    padding: 0 16px;

    @include tablet {
      padding: 0;
    }
  }
  &__title {
    margin-bottom: 10px;
  }
}

.#{$block}--theme--gz {
  .#{$block} {
    &__title {
      @include fontMedH3Little;

      @include tablet {
        @include fontMedH2;
      }

      @include desktop {
        @include fontMed34;
      }
    }
  }
}
.#{$block}--theme--366 {
  .#{$block} {
    &__title {
      @include fontH2;
    }
  }
}
</style>
