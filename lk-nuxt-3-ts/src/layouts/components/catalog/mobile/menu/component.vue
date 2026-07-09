<template>
  <div :class="b()">
    <LayoutMenuItemMobile
      v-for="menuItem in menuItemsMobile"
      :key="menuItem.title"
      :menu-item="menuItem"
      :is-mobile-view="true"
    />
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style.ts';
import { menuItemsMobile } from '~/layouts/components/catalog/mobile/menu/model.ts';
import { LayoutMenuItemMobile } from '~/layouts/components/catalog/mobile/menu/menu-item';

const { b } = useStyle('catalog-mobile-layout-menu');
</script>

<style scoped lang="scss">
$block: 'catalog-mobile-layout-menu';

.#{$block} {
  position: sticky;
  bottom: 0;
  margin-top: auto;
  background-color: color('bg-menu');
  border-radius: 20px;
  padding: 4px;
  display: flex;
  justify-content: space-around;
}
</style>
