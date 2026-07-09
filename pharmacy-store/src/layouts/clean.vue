<template>
  <div :class="b()">
    <ServerCacheTime />

    <slot />
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '@/shared/lib/style';
import { ServerCacheTime } from '@/features/cache/server-cache-time';

const { b } = useStyle('clean-layout');
</script>

<style scoped lang="scss"></style>
