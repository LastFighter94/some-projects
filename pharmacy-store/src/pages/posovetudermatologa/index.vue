<template>
  <div :class="b()">
    <UiBreadcrumbs :list="getBreadCrumbs" />
    <PosovetudermatologaWidget />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRequestURL } from 'nuxt/app';
import { PosovetudermatologaWidget } from '@/pages/posovetudermatologa/components/widget';
import { routerPath } from '@/router';
import { Breadcrumb, UiBreadcrumbs } from '@/shared/ui/breadcrumbs';
import { useStyle } from '@/shared/lib/style';
import { seoConfig } from '@/shared/config';

const getBreadCrumbs = ref<Breadcrumb[]>([
  {
    name: 'Главная',
    link: routerPath.index(),
  },
  {
    name: 'Посоветудерматолога',
  },
]);
const pageUrl = useRequestURL();
useSeoMeta(seoConfig.posovetudermatologa(pageUrl));

const { b } = useStyle('posovetudermatologa');
</script>

<style scoped lang="scss"></style>
