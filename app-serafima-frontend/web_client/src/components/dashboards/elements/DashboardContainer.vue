<template>
  <div :class="`dashboard-container container-${view}`">
    <slot></slot>
  </div>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    view?: string;
  }>(),
  {
    view: 'default',
  },
);
</script>

<style lang="scss">
.dashboard-container {
  display: grid;
  grid-template-columns: 1fr;
  justify-items: center;
  gap: 16px;
  // min-height: 100%;

  @media (min-width: 1400px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));

    .item-full-width {
      grid-column: 1 / 3;
    }
  }

  @media (min-width: 1900px) {
    grid-template-columns: repeat(3, minmax(0, 1fr));

    .item-full-width {
      grid-column: 1 / 4;
    }
  }

  &.container-5-3-5 {
    @media (min-width: 1900px) {
      grid-template-columns: minmax(0, 5fr) minmax(0, 3fr) minmax(0, 5fr);
    }
  }

  &.container-full-height {
    height: 100%;
  }

  &.container-two-column {
    @media (min-width: 1900px) {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }

  &.container-one-column {
    @media (min-width: 1900px) {
      grid-template-columns: minmax(0, 1fr);
    }

    @media (min-width: 1400px) {
      grid-template-columns: minmax(0, 1fr);
    }
  }
}
</style>
