<template>
  <div>
    <UiBreadcrumbs :list="getBreadCrumbs" />
    <UiContainer>
      <HowToOrder />
    </UiContainer>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRequestURL } from 'nuxt/app';
import { seoConfig } from '@/shared/config';
import { UiContainer } from '@/shared/ui/blocks/container';
import { HowToOrder } from '@/pages/how-to-order/components';
import { UiBreadcrumbs, Breadcrumb } from '@/shared/ui/breadcrumbs';
import { routerPath } from '@/router';

const pageUrl = useRequestURL();
const getBreadCrumbs = ref<Breadcrumb[]>([
  {
    name: 'Главная',
    link: routerPath.index(),
  },
  {
    name: 'Как сделать заказ',
  },
]);

useSeoMeta(seoConfig.howToOrderPage(pageUrl));
</script>

<style scoped lang="scss"></style>
