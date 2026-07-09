<template>
  <div
    :class="b()"
    :style="{
      '--width': props.width,
    }"
  >
    <SvgIcon :name="'svgLogo'" :class="b('logo')" />

    <LayoutMenuItemDesktop
      v-for="menuItem in menuItemsMainDesktop"
      :key="menuItem.title"
      :menu-item="menuItem"
      :svg-right-icon="false"
    />

    <div :class="b('menu-gap')" />

    <LayoutMenuItemDesktop
      v-for="menuItem in menuItemsSubDesktop"
      :key="menuItem.title"
      :menu-item="menuItem"
      :svg-right-icon="false"
    />
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style.ts';
import { LayoutMenuItemDesktop } from '~/layouts/components/catalog/desktop/menu/menu-item';
import {
  menuItemsMainDesktop,
  menuItemsSubDesktop,
} from '~/layouts/components/catalog/desktop/menu/model.ts';
import { SvgIcon } from '~/shared/ui/svg';

const props = defineProps({
  width: {
    type: String,
    default: '288px',
  },
});

const { b } = useStyle('catalog-desktop-layout-menu');
</script>

<style scoped lang="scss">
$block: 'catalog-desktop-layout-menu';

.#{$block} {
  width: var(--width);
  position: fixed;
  height: 100vh;
  top: 0;
  left: 0;
  color: color('white');
  margin-top: 20px;
  padding: 0 8px;
  display: flex;
  flex-direction: column;

  &__logo {
    padding: 8px 20px;
    margin-bottom: 12px;
    width: 148px;
  }

  &__menu-gap {
    display: block;
    margin: 12px 0;
    height: 1px;
    background-color: color('border-base-negative');
  }
}
</style>
