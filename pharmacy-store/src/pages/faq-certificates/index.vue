<template>
  <div>
    <UiBreadcrumbs :list="getBreadCrumbs" />
    <UiContainer>
      <div>
        <FaqCertificates />
      </div>
    </UiContainer>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRequestURL } from 'nuxt/app';
import { FaqCertificates } from '@/pages/faq-certificates/components';
import { UiContainer } from '@/shared/ui/blocks/container';
import { UiBreadcrumbs, Breadcrumb } from '@/shared/ui/breadcrumbs';
import { routerPath } from '@/router';
import { seoConfig } from '@/shared/config';

const pageUrl = useRequestURL();
const getBreadCrumbs = ref<Breadcrumb[]>([
  {
    name: 'Главная',
    link: routerPath.index(),
  },
  {
    name: 'Вопрос-ответ',
  },
]);

useSeoMeta(seoConfig.faqCertificatesPage(pageUrl));
</script>

<style scoped lang="scss"></style>
