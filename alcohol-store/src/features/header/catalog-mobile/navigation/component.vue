<template>
  <div :class="b()">
    <template v-if="!selectedMenu">
      <div
        v-for="navbarItems in headerNavbarItems"
        :key="navbarItems.id"
        :class="b('title')"
        @click="handleClick(navbarItems)"
      >
        <span :class="b('label')">{{ navbarItems.label }}</span>
        <component
          :is="navbarItems.icon"
          v-if="navbarItems.menu"
          :class="b('arrow')"
        />
      </div>
    </template>

    <template v-else>
      <div :class="b('submenu')">
        <UiAppBar
          :text="selectedMenu.label"
          @navigate-back="selectedMenu = null"
        />
        <div :class="b('submenu-content')">
          <div
            v-for="item in selectedMenu.menu"
            :key="item.label"
            :class="b('submenu-item')"
          >
            <NuxtLink v-if="item.link" :to="item.link" :class="b('link')">
              {{ item.label }}
            </NuxtLink>
            <p v-else>{{ item.label }}</p>
          </div>
        </div>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import {
  headerNavbarItems,
  type HeaderNavbarItem,
} from '~/features/header/line/model';
import { useStyle } from '~/shared/lib/style';
import { UiAppBar } from '~/shared/ui/app-bar';

const { b } = useStyle('header-catalog-navigation');

const selectedMenu = ref<HeaderNavbarItem | null>(null);

function handleClick(item: HeaderNavbarItem) {
  if (item.menu) selectedMenu.value = item;
}
</script>

<style scoped lang="scss">
$block: 'header-catalog-navigation';

.#{$block} {
  margin-top: 10px;
  padding: 0 14px;
  background-color: color(light-grey);
  border-radius: 12px;

  @include small-desktop {
    display: none;
  }

  &__title {
    display: flex;
    justify-content: space-between;
    align-items: center;
    color: color(amethyst-purple);
    font-weight: 500;
    font-size: 16px;
    line-height: 140%;
    padding: 12px 0;

    &:nth-of-type(2) {
      border-top: 1px solid color(low-grey);
      border-bottom: 1px solid color(low-grey);
    }
  }

  &__label {
    text-decoration: none;
  }

  &__submenu {
    position: fixed;
    inset: 60px 0 0 0;
    z-index: 1000;

    display: flex;
    flex-direction: column;
    gap: 12px;

    background-color: color(white);
    padding: 0 16px;

    overflow-y: auto;
    max-height: calc(100vh - 60px);

    overscroll-behavior: contain;
    -webkit-overflow-scrolling: touch;
    touch-action: pan-y;
  }

  &__submenu-content {
    padding: 0 14px;
    background-color: color(light-grey);
    border-radius: 12px;
  }

  &__submenu-item {
    font-size: 16px;
    padding: 12px 0;
    position: relative;

    &:before {
      content: '';
      position: absolute;
      bottom: 0;
      width: 100%;
      border: 1px solid color(low-grey);
    }

    &:last-child::before {
      content: none;
    }
  }

  &__link {
    display: flex;
    font-weight: 500;
    font-size: 16px;
    line-height: 140%;
    text-decoration: none;
    color: color(text-pr);
  }
}
</style>
