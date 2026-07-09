<template>
  <div>analog</div>
</template>

<script setup lang="ts">
import { useRoute, navigateTo } from 'nuxt/app';
import { routerPath } from '@/router';

const route = useRoute();

// задача все страницы инструкций перенаправлять
if (route.params.id) {
  navigateTo(routerPath.ospId(route.params.id as string), {
    redirectCode: 301,
  });
} else {
  navigateTo(routerPath.index(), {
    redirectCode: 301,
  });
}
</script>

<style scoped lang="scss">
$block: 'osp-instruction';

.#{$block} {
  margin-bottom: 40px;
}
</style>
