<template>
  <div :class="b(true)">
    <UiBreadcrumbs :list="getBreadcrumb" />
    <UiContainer>
      <div :class="b('content')">
        <StaticPageSidebar :data="CertificatesSidebarData" />
        <CertificatesBody />
      </div>
    </UiContainer>
  </div>
</template>

<script setup lang="ts">
import { useRequestURL, useRuntimeConfig, useSeoMeta } from 'nuxt/app';
import { computed } from 'vue';
import { seoConfig } from '@/shared/config';
import { UiBreadcrumbs } from '@/shared/ui/breadcrumbs';
import { routerPath } from '@/router';
import { useCityStore } from '@/entities/city';
import { UiContainer } from '@/shared/ui/blocks/container';
import { useStyle } from '@/shared/lib/style';
import { StaticPageSidebar } from '@/features/static-pages/sidebar';
import { CertificatesBody } from '@/pages/certificates/components/certificates-body';
import {
  CertificatesSidebarDataGz,
  CertificatesSidebarData366,
} from '@/pages/certificates/model';

const {
  public: { isDefaultTheme },
} = useRuntimeConfig();

const cityStore = useCityStore();
const pageUrl = useRequestURL();
const CertificatesSidebarData = isDefaultTheme
  ? CertificatesSidebarData366
  : CertificatesSidebarDataGz;

const getBreadcrumb = computed(() => {
  return [
    {
      name: cityStore.mainPageName,
      link: routerPath.index(),
    },
    {
      name: 'Подарочные сертификаты',
    },
  ];
});

const { b } = useStyle('certificates');

useSeoMeta(seoConfig.certificates(pageUrl));
</script>

<style scoped lang="scss">
$block: 'certificates';

.#{$block} {
  &__content {
    display: flex;

    @include tablet {
      border: 1px solid color(grey-concrete);
      margin: 9px 0 43px;
    }
  }
}

.#{$block}--theme--gz {
  .#{$block} {
    &__content {
      flex-direction: column;

      @include tablet {
        flex-direction: row;
      }
    }
  }
}
</style>
