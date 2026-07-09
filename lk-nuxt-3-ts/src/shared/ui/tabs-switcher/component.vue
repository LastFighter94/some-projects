<template>
  <div
    :class="b({ isWhiteBg: props.isWhiteBg, isGreyBg: props.isGreyBg })"
    :style="{ '--tabs-count': tabs.length }"
  >
    <div
      :class="
        b('indicator', { isWhiteBg: props.isWhiteBg, isGreyBg: props.isGreyBg })
      "
      :style="indicatorStyle"
    />

    <div
      v-for="(tab, index) in tabs"
      :key="tab.value"
      :class="
        b('tab', {
          active: modelValue === tab.value,
        })
      "
      role="button"
      tabindex="0"
      @click="select(tab.value, index)"
      @keydown.enter.space="select(tab.value, index)"
    >
      <span :class="b('tab--main-label-text')">{{
        tab.labelInfo.mainLabel
      }}</span>

      <p :class="b('tab--sub-label-text')">{{ tab.labelInfo?.subLabel }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { useStyle } from '~/shared/lib/style';
import type { Tab } from '~/entities/commonTypes.ts';

const props = defineProps<{
  modelValue: string | number;
  tabs: Tab[];
  isWhiteBg?: boolean;
  isGreyBg?: boolean;
}>();

const emit = defineEmits<{
  (e: 'update:modelValue', value: string | number): void;
}>();

const { b } = useStyle('tabs-switch');

const activeIndex = ref(
  props.tabs.findIndex((t) => t.value === props.modelValue),
);

watch(
  () => props.modelValue,
  (value) => {
    activeIndex.value = props.tabs.findIndex((t) => t.value === value);
  },
);

const select = (value: string | number, index: number) => {
  activeIndex.value = index;
  emit('update:modelValue', value);
};

const indicatorStyle = computed(() => ({
  transform: `translateX(${activeIndex.value * 100}%)`,
  width: `${100 / props.tabs.length}%`,
}));
</script>

<style scoped lang="scss">
$block: 'tabs-switch';

.#{$block} {
  position: relative;
  display: flex;
  width: 100%;
  border-radius: 999px;
  background-color: color('bg-base');
  overflow: hidden;
  padding: 8px 0;

  @include tablet {
    padding: 12px 0;
  }

  &--isWhiteBg {
    background-color: color('white');
  }

  &--isGreyBg {
    background-color: color('bg-base');
  }

  &__indicator {
    position: absolute;
    inset: 0;
    width: calc(100% / var(--tabs-count));
    border-radius: 999px;
    transition: transform 0.25s ease;
    z-index: 1;
    background-color: color('white');

    &--isWhiteBg,
    &--isGreyBg {
      background-color: color('bg-secondary-default');
    }
  }

  &__tab {
    user-select: none;
    display: flex;
    align-items: center;
    justify-content: center;
    flex: 1;
    position: relative;
    z-index: 2;
    border: none;
    background: transparent;
    cursor: pointer;
    transition: color 0.25s ease;
    font-style: normal;
    font-weight: 600;
    line-height: 140%; /* 19.6px */
    letter-spacing: 0.12px;
    flex-direction: column;
    gap: 4px;

    &--main-label-text {
      font-family: 'HeadingNow', sans-serif;
      font-size: 10px;

      @include tablet {
        font-size: 12px;
      }
    }

    &--sub-label-text {
      font-size: 10px;
      font-style: normal;
      font-weight: 400;
      line-height: 140%; /* 16.8px */
      letter-spacing: 0.1px;
      color: color('text-disabled');

      @include tablet {
        font-size: 12px;
      }
    }

    &--active {
      color: color('white');
    }
  }
}
</style>
