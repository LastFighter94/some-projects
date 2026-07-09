<template>
  <UiBreadcrumbs :list="breadcrumbs" />
  <UiContainer :class="b(true)">
    <RentWidget />
  </UiContainer>
</template>

<script setup lang="ts">
import { UiContainer } from '@/shared/ui/blocks/container';
import { UiBreadcrumbs } from '@/shared/ui/breadcrumbs';
import { useStyle } from '@/shared/lib/style';
import { RentWidget } from '@/pages/rent/components/widget';
import { useCityStore } from '@/entities/city';
import { routerPath } from '@/router';

const cityStore = useCityStore();

const breadcrumbs = [
  { name: cityStore.mainPageName, link: routerPath.index() },
  { name: 'Аренда помещений' },
];

const { b } = useStyle('rent');
</script>

<style scoped lang="scss">
$block: 'rent';

.#{$block} {
}
</style>
