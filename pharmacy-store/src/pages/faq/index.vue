<template>
  <UiBreadcrumbs :list="breadcrumbs" />
  <UiContainer>
    <FAQContent />
  </UiContainer>
</template>

<script setup lang="ts">
import { useRequestURL } from 'nuxt/app';
import { UiContainer } from '@/shared/ui/blocks/container';
import { UiBreadcrumbs } from '@/shared/ui/breadcrumbs';
import { useCityStore } from '@/entities/city';
import { routerPath } from '@/router';
import { FAQContent } from '@/pages/faq/components/content';
import { seoConfig } from '@/shared/config';

const cityStore = useCityStore();
const pageUrl = useRequestURL();
const breadcrumbs = [
  { name: cityStore.mainPageName, link: routerPath.index() },
  { name: 'Вопрос-Ответ' },
];

useSeoMeta(seoConfig.faqPage(pageUrl));
</script>
