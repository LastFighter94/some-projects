<template>
  <q-list class="ser-aside-navigation" separator>
    <ser-aside-navigation-list :navigation="navigation" />
  </q-list>
</template>

<script setup lang="ts">
import { INavigationItem } from './model';

withDefaults(
  defineProps<{
    navigation: INavigationItem[];
  }>(),
  {
    navigation: () => [],
  },
);
</script>

<style scoped lang="scss">
.ser-aside-navigation {
  flex: 0 0 auto;
  height: 100%;
  width: 286px;
  overflow: auto;
  color: $secondary;
  border-right: 1px solid rgba(0, 0, 0, 0.12);
}
</style>
