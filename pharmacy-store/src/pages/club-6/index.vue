<template>
  <div>
    <UiBreadcrumbs :list="getBreadCrumbs" />
    <UiContainer>
      <Club6 />
    </UiContainer>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRequestURL } from 'nuxt/app';
import { Club6 } from '@/pages/club-6/components';
import { Breadcrumb, UiBreadcrumbs } from '@/shared/ui/breadcrumbs';
import { UiContainer } from '@/shared/ui/blocks/container';
import { routerPath } from '@/router';
import { seoConfig } from '@/shared/config';

const pageUrl = useRequestURL();
const getBreadCrumbs = ref<Breadcrumb[]>([
  {
    name: 'Главная',
    link: routerPath.index(),
  },
  {
    name: 'Бонусная программа «Горздрав». Правила программы',
  },
]);

useSeoMeta(seoConfig.club6Page(pageUrl));
</script>

<style scoped lang="scss"></style>
