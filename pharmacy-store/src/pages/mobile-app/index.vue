<template>
  <div>
    <MobileApp />
  </div>
</template>

<script setup lang="ts">
import { useRequestURL } from 'nuxt/app';
import { MobileApp } from '@/pages/mobile-app/components';
import { seoConfig } from '@/shared/config';

const pageUrl = useRequestURL();
useSeoMeta(seoConfig.mobileAppPage(pageUrl));
</script>

<style scoped lang="scss"></style>
