<template>
  <span class="refresh-btn">
    <span v-if="props.withText">Сбросить</span>
    <SvgCached v-if="props.withIcon" />
  </span>
</template>

<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    withText?: boolean;
    withIcon?: boolean;
  }>(),
  {
    withText: true,
  },
);
</script>

<style scoped lang="scss">
.refresh-btn {
  line-height: 20px;
  font-weight: 500;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 2px;
  color: $tertiary;
  cursor: pointer;
}
</style>
