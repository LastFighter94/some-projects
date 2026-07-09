<template>
  <nav :class="b(true)">
    <div :class="b('container')">
      <div
        v-for="navbarItems in navbarMenuItems"
        :key="navbarItems.id"
        :class="b('text', { active: activeId === navbarItems.id })"
        @click="handleActive(navbarItems.id)"
      >
        {{ navbarItems.label }}
      </div>
    </div>
  </nav>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useStyle } from '~/shared/lib/style';
import { navbarMenuItems } from '~/features/header/sub-search/model';
import type { NavbarMenuItem } from '~/features/header/sub-search/model';

const activeId = ref<NavbarMenuItem['id'] | null>(null);

function handleActive(id: NavbarMenuItem['id']) {
  activeId.value = id;
}

const { b } = useStyle('sub-search');
</script>

<style scoped lang="scss">
$block: 'sub-search';

.#{$block} {
  &__container {
    display: none;
    margin-top: 15px;
    padding: 8px 32px;
    border-radius: 80px;
    background-color: color(light-grey);
    gap: 10px;
    overflow: auto;

    @include small-desktop {
      display: flex;
      justify-content: space-around;
    }
  }

  &__text {
    font-weight: 500;
    cursor: pointer;
    color: color(text-pr);
    transition: color 0.2s;

    white-space: nowrap; // без переноса
    overflow: visible; // не обрезаем текст
    max-height: 1.5em; // фиксируем высоту (одна строка)
    line-height: 1.5em; // подстрой под свою высоту строки

    &--active {
      color: color(red-error);
    }

    &:hover {
      color: color(bluebell);
    }
  }
}
</style>
