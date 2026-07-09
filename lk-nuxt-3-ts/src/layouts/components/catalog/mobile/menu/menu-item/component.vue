<template>
  <div
    :class="
      b({
        active: menuItem.type === 'route' && route.name === menuItem.routeName,
        isMobileView: !!isMobileView,
      })
    "
    @click="
      () => {
        if (menuItem.type === 'route') {
          navigateTo({ name: menuItem.routeName });
        } else {
          doLinkLogic(menuItem.link);
          // link logic
        }
      }
    "
  >
    <SvgIcon
      :name="menuItem.iconName"
      :width="isMobileView ? '20px' : '24px'"
      :height="isMobileView ? '20px' : '24px'"
    />

    {{ menuItem.title }}
  </div>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router';
import { useStyle } from '~/shared/lib/style.ts';
import { SvgIcon } from '~/shared/ui/svg';
import type { MenuItem } from '~/layouts/components/catalog/model.ts';

const { b } = useStyle('catalog-desktop-layout-menu-item');

const route = useRoute();

defineProps<{
  menuItem: MenuItem;
  isMobileView?: boolean;
}>();

const doLinkLogic = (link: string) => {
  console.log(link);
};
</script>

<style scoped lang="scss">
$block: 'catalog-desktop-layout-menu-item';

.#{$block} {
  display: flex;
  height: 44px;
  padding: 10px 20px;
  align-items: center;
  gap: 8px;
  align-self: stretch;
  border-radius: 20px;
  background-color: color('bg-menu');

  @include hover {
    background-color: color('border-base-negative');
  }

  &--active {
    background-color: color('border-base-negative');
  }

  &--isMobileView {
    width: 100%;
    flex-direction: column;
    height: auto;
    font-size: 10px;
    padding: 4px;
    color: color('white');
  }
}
</style>
