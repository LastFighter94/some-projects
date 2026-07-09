<template>
  <div>this is cache test page Yeasss!</div>
</template>

<script setup lang="ts">
// import { useRouteCache } from 'nuxt-multi-cache/dist/runtime/composables';
import { CACHE_TIME } from '@/shared/config';

useRouteCache((helper) => {
  helper.setMaxAge(CACHE_TIME).setCacheable().addTags(['page:test-cache']);
});

definePageMeta({
  layout: 'clean',
});
</script>

<style scoped lang="scss"></style>
