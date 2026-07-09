<template>
  <q-list class="ser-aside-navigation-list" separator>
    <template v-for="item in navigation" :key="item.key">
      <q-expansion-item
        v-if="item.children && item.children.length > 0"
        :model-value="item.expanded"
        :label="item.label"
        class="ser-aside-navigation-list__block"
      >
        <ser-aside-navigation-list :navigation="item.children" />
      </q-expansion-item>
      <q-item
        v-else
        :label="item.label"
        :to="item.to"
        :exact="item.exact"
        class="ser-aside-navigation-list__item"
        v-ripple
      >
        <q-item-section v-if="item.icon" avatar>
          <q-icon :name="item.icon" />
        </q-item-section>
        <q-item-section>{{ item.label }}</q-item-section>
      </q-item>
    </template>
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

<style scoped>
.ser-aside-navigation-list__block .ser-aside-navigation-list__item:first-child {
  border-top: 1px solid rgba(0, 0, 0, 0.12);
}

.ser-aside-navigation-list__item.q-router-link--active {
  border-right: 4px solid var(--q-accent);
  font-weight: 500;
}
</style>
