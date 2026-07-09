<template>
  <component :is="route.meta.layoutComponent">
    <slot />
  </component>
</template>

<script setup lang="ts">
/**
 * Лейаут который динамически меняет все остальные лейауты (auth, main)
 */
import { useRoute } from 'vue-router';

const route = useRoute();
</script>
