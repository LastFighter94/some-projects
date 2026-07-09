<template>
  <div
    :class="[
      b(true, { noTabMinScale: props.noTabMinScale }),
      `ui-tabs--${variant}`,
    ]"
    :style="{
      '--active': activeIndex.toString(),
      '--count': tabs.length.toString(),
      '--width': props.width ?? '100%',
      '--border-radius': props.borderRadius ?? '40px',
    }"
  >
    <button
      v-for="(tab, index) in tabs"
      :key="index"
      type="button"
      :class="[b('tab'), { active: activeIndex === index }]"
      @click="activeIndex = index"
    >
      <template v-if="!subStringText">
        <template v-if="usualText">
          {{ tab }}
        </template>
        <template v-else>
          <SvgIcon
            width="20"
            height="20"
            :name="tab as keyof typeof SvgIcons"
          />
        </template>
      </template>
      <template v-else>
        <div
          v-if="typeof tab === 'object' && 'subString' && 'string' in tab"
          :class="[b('tab-text'), { active: activeIndex === index }]"
        >
          <span :class="b('desktop')">{{ tab.string }}</span>
          <p :class="b('desktop')">{{ tab.subString }}</p>

          <span :class="b('mobile')">{{ tab.mobString }}</span>
          <p :class="b('mobile')">{{ tab.mobSubString }}</p>
        </div>
      </template>
    </button>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useStyle } from '~/shared/lib/style.ts';
import { SvgIcon } from '~/shared/ui/svg';
import { SvgIcons } from '~/shared/ui/svg/model.ts';
import type { TabsTypes } from './model';

const props = withDefaults(
  defineProps<{
    tabs: readonly (
      | string
      | {
          string: string;
          subString: string;
          mobString: string;
          mobSubString: string;
        }
      | keyof typeof SvgIcons
    )[];
    usualText?: boolean;
    activeTabIndex: number;
    width?: string;
    borderRadius?: string;
    noTabMinScale?: boolean;
    subStringText?: boolean;
    variant?: TabsTypes;
  }>(),
  { variant: 'default', borderRadius: undefined, width: undefined },
);

const emit = defineEmits<{
  (e: 'update:activeTabIndex', value: number): void;
}>();

const activeIndex = computed({
  get: () => props.activeTabIndex ?? 0,
  set: (v) => emit('update:activeTabIndex', v),
});

const { b } = useStyle('ui-tabs');
</script>

<style scoped lang="scss">
$block: 'ui-tabs';

@mixin mixin-transform($scale-low: 'true') {
  @if $scale-low == 'true' {
    transform: scale(0.94, 0.8);
  }
}

.#{$block} {
  display: grid;
  grid-template-columns: repeat(var(--count), minmax(0, 1fr));
  width: 100%;
  max-width: calc(var(--count) * var(--width));
  background-color: color('white-tab');
  border-radius: var(--border-radius);
  position: relative;
  overflow: hidden;
  isolation: isolate;

  --count: 2;
  --active: 0;

  &__tab {
    padding: 16px 0;
    color: color('grey-tab');
    background: none;
    border: none;
    outline: none;
    cursor: pointer;
    z-index: 1;
    transition: color 0.2s;
    font-family: Manrope, serif;
    font-size: 16px;
    font-style: normal;
    font-weight: 600;
    line-height: 140%;
    display: flex;
    align-items: center;
    justify-content: center;

    &.active {
      font-weight: bold;
      color: color('white');
    }
  }

  &__tab-text {
    > span {
      color: color('text-pr');
      font-size: 16px;
      font-style: normal;
      font-weight: 700;
      line-height: 140%; /* 22.4px */
      margin-bottom: 4px;
    }

    > p {
      color: color('dark-grey');
      font-size: 14px;
      font-style: normal;
      font-weight: 500;
      line-height: 130%; /* 18.2px */
    }

    &.active {
      > span,
      > p {
        color: color('white');
      }
    }
  }

  &__desktop {
    display: none;

    @include tablet {
      display: block;
    }
  }

  &__mobile {
    display: block;

    @include tablet {
      display: none;
    }
  }
}

.#{$block}::after {
  content: '';
  position: absolute;
  inset: 0;
  --width: calc(100% / var(--count));
  transform: scale(0.94, 0.8);
  width: var(--width);
  margin-left: calc(var(--active) * var(--width));
  transition: margin-left 0.3s ease;
  background-color: color('grey-tab');
  z-index: -1;
  border-radius: inherit;
}

.#{$block} {
  &--noTabMinScale::after {
    transform: none;
  }
}

.#{$block}--primary {
  padding: 4px;
  min-width: 74px;

  .#{$block}__tab {
    width: 100%;
    padding: 6px;
  }
}
</style>
