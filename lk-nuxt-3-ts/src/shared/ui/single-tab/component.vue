<template>
  <div :class="b()" :style="wrapperStyle">
    <div :class="b('indicator')" />

    <div :class="b('tab')">
      <span :class="b('tab--main-label-text')">{{ label.mainLabel }}</span>
      <p :class="b('tab--sub-label-text')">{{ label?.subLabel }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useStyle } from '~/shared/lib/style';
import { type LabelInfo } from '~/entities/commonTypes.ts';

const props = defineProps<{
  label: LabelInfo;
  /**
   * width:
   *  - number → px
   *  - string → любое css-значение
   *  - undefined → 50%
   */
  width?: number | string;
}>();

const { b } = useStyle('ui-single-switch');

const wrapperStyle = computed(() => {
  if (!props.width) {
    return { width: '50%' };
  }

  return {
    width: typeof props.width === 'number' ? `${props.width}px` : props.width,
  };
});
</script>

<style scoped lang="scss">
$block: 'ui-single-switch';

.#{$block} {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 999px;
  background-color: color('bg-base');
  overflow: hidden;
  padding: 12px 0;

  &__indicator {
    position: absolute;
    inset: 0;
    background-color: color('bg-secondary-default');
    border-radius: 999px;
    z-index: 1;
  }

  &__tab {
    position: relative;
    z-index: 2;
    font-size: 12px;
    font-weight: 600;
    line-height: 140%;
    letter-spacing: 0.12px;
    user-select: none;
    text-align: center;
    display: flex;
    flex-direction: column;
    gap: 4px;

    &--main-label-text {
      font-family: 'HeadingNow', sans-serif;
      color: color('white');
    }

    &--sub-label-text {
      font-size: 14px;
      font-style: normal;
      font-weight: 400;
      line-height: 140%; /* 16.8px */
      letter-spacing: 0.1px;
      color: color('text-disabled');
    }
  }
}
</style>
