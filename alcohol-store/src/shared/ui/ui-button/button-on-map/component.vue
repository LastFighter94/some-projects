<template>
  <NuxtLink :to="to" :class="b({ isActive })">
    {{ name }}
  </NuxtLink>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style.ts';

const props = defineProps({
  to: {
    type: String,
    default: '/',
  },
  name: {
    type: String,
    default: 'text',
  },
  active: {
    type: Boolean,
    default: false,
  },
});

const { b } = useStyle('button-nuxt-link');

const route = useRoute();
const isActive = computed(() => route.path === props.to || props.active);
</script>

<style lang="scss" scoped>
$block: button-nuxt-link;

.#{$block} {
  display: inline-flex;
  padding: 8px 12px;
  justify-content: center;
  align-items: center;
  gap: 10px;
  border-radius: 8px;
  box-shadow: 0 4px 13px 2px rgba(62, 0, 137, 0.11);
  background-color: color('white');
  color: color('amethyst-purple');
  text-decoration: none;
  transition:
    background 0.2s,
    color 0.2s,
    box-shadow 0.2s,
    border 0.2s;
  font-style: normal;
  font-weight: 600;
  font-size: 14px;
  line-height: 130%; /* 18.2px */

  @include tablet {
    font-size: 16px;
    line-height: 140%; /* 18.2px */
  }

  /* DEFAULT HOVER */
  &:hover:not(&--isActive) {
    background-color: color('ice-moon');
    color: color('amethyst-purple');
  }
  /* ACTIVE */
  &--isActive {
    background-color: color('amethyst-purple');
    color: color('white');
  }
  /* ACTIVE HOVER */
  &--isActive:hover {
    background-color: color('lite-violet');
    color: color('amethyst-purple');
  }
}
</style>
