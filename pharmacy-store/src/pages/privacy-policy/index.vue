<template>
  <div>
    <UiBreadcrumbs :list="getBreadCrumbs" />

    <UiContainer>
      <PrivacyPolicy />
    </UiContainer>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRequestURL } from 'nuxt/app';
import { UiContainer } from '@/shared/ui/blocks/container';
import { UiBreadcrumbs, Breadcrumb } from '@/shared/ui/breadcrumbs';
import { routerPath } from '@/router';
import { seoConfig } from '@/shared/config';
import { PrivacyPolicy } from '@/pages/privacy-policy/components';

const pageUrl = useRequestURL();
const getBreadCrumbs = ref<Breadcrumb[]>([
  {
    name: 'Главная',
    link: routerPath.index(),
  },
  {
    name: 'Политика конфиденциальности',
  },
]);

useSeoMeta(seoConfig.privacyPolicy(pageUrl));
</script>

<style scoped lang="scss"></style>
