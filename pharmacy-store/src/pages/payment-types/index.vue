<template>
  <div>
    <UiBreadcrumbs :list="getBreadCrumbs" />
    <UiContainer>
      <PaymentTypes />
    </UiContainer>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { PaymentTypes } from '@/pages/payment-types/components';
import { UiContainer } from '@/shared/ui/blocks/container';
import { UiBreadcrumbs, Breadcrumb } from '@/shared/ui/breadcrumbs';
import { routerPath } from '@/router';

const getBreadCrumbs = ref<Breadcrumb[]>([
  {
    name: 'Главная',
    link: routerPath.index(),
  },
  {
    name: 'Способы оплаты лекарственных препаратов и товаров в интернет-аптеке 36,6',
  },
]);
</script>

<style scoped lang="scss"></style>
