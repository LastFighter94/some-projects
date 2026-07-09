<template>
  <UtilityReel drag-to-scroll scroll-to-clicked-element>
    <div :class="b({ variant })">
      <div
        v-for="(tab, index) in options"
        :key="index"
        :class="b('item', { active: activeTab === index, gz: isGzTheme })"
        is-tab-item
        @click="onToggleTab(tab, index)"
      >
        {{ tab.value }}
      </div>
    </div>
  </UtilityReel>
</template>

<script setup lang="ts">
import { PropType, ref } from 'vue';
import { useRuntimeConfig } from 'nuxt/app';
import { useStyle } from '@/shared/lib/style';
import { TabEventNames, TabEvents, TabOptionsType, TabVariants } from './model';
import { UtilityReel } from '@/shared/ui/utility/reel/index.ts';

const props = defineProps({
  options: {
    type: Array as PropType<TabOptionsType[]>,
    default: () => [],
  },
  variant: {
    type: String as PropType<TabVariants>,
    validator: (val: TabVariants) => Object.values(TabVariants).includes(val),
    default: TabVariants.DEFAULT,
  },
  defaultActiveTab: {
    type: Number,
    default: 0,
  },
});

const {
  public: { isGzTheme },
} = useRuntimeConfig();
const emit = defineEmits<TabEvents>();

const activeTab = ref(props.defaultActiveTab);

const onToggleTab = (tab: TabOptionsType, index: number) => {
  activeTab.value = index;
  emit(TabEventNames.ON_TOGGLE_ITEM, tab);
};

const { b } = useStyle('ui-tab');
</script>

<style scoped lang="scss">
$block: 'ui-tab';

.#{$block} {
  display: flex;

  &__item {
    display: flex;
    justify-content: center;
    align-items: center;
    text-align: center;
    cursor: pointer;
    white-space: nowrap;

    @include desktop {
      white-space: inherit;
    }

    &--active {
      border-bottom: 1px solid;
      cursor: default;
    }
  }
}

.#{$block}--variant--default {
  width: 100%;
  padding: 0 40px;
  gap: 40px;

  .#{$block} {
    &__item {
      width: 100%;
      padding: 8px 0;
      gap: 10px;
      font-size: 14px;
      font-weight: 400;
      line-height: 20px;
      color: color(mine-shaft);

      &--active {
        @include fontMedCapture;
        color: color(primary);
        border-color: color(primary);
      }
    }
  }
}

.#{$block}--variant--border-bottom {
  gap: 18px;

  .#{$block} {
    &__item {
      @include fontRegular;
      padding: 20px 0;
      color: color(primary);
      border-bottom: 2px solid transparent;
      transition: color 0.3s ease;

      &:hover:not(.#{$block}__item--active) {
        color: color(secondary);
      }

      &--active {
        @include fontBoldRegular;
        color: color(mine-shaft);
        border-color: color(primary);
      }

      &--gz {
        border-width: 3px;
      }
    }
  }
}

.#{$block}--variant--border-bottom-padding {
  .#{$block} {
    &__item {
      @include fontRegular;
      padding: 8px 24px 14px;
      color: color(grey-dim);
      border-bottom: 2px solid transparent;
      transition: color 0.3s ease;

      &:hover:not(.#{$block}__item--active) {
        color: color(secondary);
      }

      &--active {
        @include fontBoldRegular;
        color: color(primary);
        border-color: color(primary);
      }
    }
  }
}

.#{$block}--variant--rounded {
  gap: 12px;
  margin-bottom: 20px;
  padding: 0 28px;

  @include tablet {
    padding: 0 28px 0 0;
  }

  .#{$block} {
    &__item {
      @include fontRegular;
      padding: 9px 23px;
      color: color(mine-shaft);
      border-radius: 70px;
      border: 1px solid color(grey-whisper);
      transition-property: color, background-color;
      transition-timing-function: ease;
      transition-duration: 0.3s;

      &:hover:not(.#{$block}__item--active) {
        background-color: color(grey-concrete);
      }

      //&--active {
      //  @include fontBoldRegular;
      //  color: color(primary);
      //  border-width: 2px;
      //  border-color: color(primary);
      //}
    }
  }
}

.#{$block}--variant--line {
  display: block;
  padding-left: 16px;
  margin: 23px 0;

  @include tablet {
    display: flex;
    padding: 0 24px;
    gap: 28px;
    margin-top: 28px;
    margin-bottom: 0;
  }

  .#{$block} {
    &__item {
      @include fontRegular;
      color: color(primary);
      text-decoration-line: underline;
      text-decoration-color: color(primary);
      border-bottom: 3px solid transparent;
      transition-property: color, border-bottom-color;
      transition-timing-function: ease;
      transition-duration: 0.3s;
      justify-content: flex-start;

      &:hover:not(.#{$block}__item--active) {
        color: color(secondary);
      }

      //&--active {
      //  @include fontBoldRegular;
      //  color: color(mine-shaft);
      //  border-color: color(primary);
      //  text-decoration: none;
      //}

      @include tablet {
        padding-bottom: 28px;
      }
    }
  }
}
</style>
