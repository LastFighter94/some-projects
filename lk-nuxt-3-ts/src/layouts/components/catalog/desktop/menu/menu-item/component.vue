<template>
  <div
    :class="
      b({
        active: menuItem.type === 'route' && route.name === menuItem.routeName,
        isProfileViews: !!isProfileViews,
        noHover: !!noHover,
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
    <div :class="b('menu-item-content')">
      <div :class="b('menu-item-content--left')">
        <SvgIcon
          :class="b('icon', { isProfileViews: !!isProfileViews })"
          :name="menuItem.iconName"
          :width="'24px'"
          :height="'24px'"
        />

        {{ menuItem.title }}
      </div>

      <SvgIcon v-if="svgRightIcon !== false" :name="'svgArrowRight'" />
    </div>

    <div v-if="!!displayHr" :class="b('hr')" />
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
  isProfileViews?: boolean;
  displayHr?: boolean;
  svgRightIcon?: boolean;
  noHover?: boolean;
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
  flex-direction: column;
  gap: 10px;
  align-self: stretch;
  border-radius: 20px;
  background-color: color('bg-menu');

  &__menu-item-content {
    display: flex;
    align-items: center;
    justify-content: space-between;

    &--left {
      display: flex;
      align-items: center;
      gap: 8px;
    }
  }

  @include hover {
    background-color: color('border-base-negative');
  }

  &--noHover {
    @include hover {
      background-color: inherit;
    }
  }

  &--active {
    background-color: color('border-base-negative');
  }

  &--isProfileViews {
    background-color: color('white');
    padding: 6px 0;
    height: auto;

    font-size: 14px;
    font-style: normal;
    font-weight: 500;
    line-height: 140%; /* 19.6px */
    letter-spacing: 0.12px;
  }

  &__icon {
    color: color('white');

    &--isProfileViews {
      color: color('bg-grey-color');
    }
  }

  &__hr {
    height: 1px;
    width: 100%;
    background-color: color('bg-neutral-subtle');
  }
}
</style>
