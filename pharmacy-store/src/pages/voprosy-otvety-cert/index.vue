<template>
  <div :class="b(true)">
    <UiBreadcrumbs :list="getBreadcrumb" />
    <UiContainer>
      <div :class="b('content')">
        <StaticPageSidebar
          :is-question-answer-page="true"
          :data="CertificatesSidebarData"
        />
        <QuestionAnswer />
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
import { QuestionAnswer } from '@/pages/voprosy-otvety-cert/components/question-answer';
import {
  CertificatesSidebarData366,
  CertificatesSidebarDataGz,
} from '@/pages/voprosy-otvety-cert/model';

const {
  public: { isDefaultTheme },
} = useRuntimeConfig();
const pageUrl = useRequestURL();
const CertificatesSidebarData = isDefaultTheme
  ? CertificatesSidebarData366
  : CertificatesSidebarDataGz;

const cityStore = useCityStore();

const getBreadcrumb = computed(() => {
  return [
    {
      name: cityStore.mainPageName,
      link: routerPath.index(),
    },
    {
      name: 'Вопрос-ответ',
    },
  ];
});

const { b } = useStyle('voprosy-otvety-cert');

useSeoMeta(seoConfig.questionsAnswers(pageUrl));
</script>

<style scoped lang="scss">
$block: 'voprosy-otvety-cert';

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
