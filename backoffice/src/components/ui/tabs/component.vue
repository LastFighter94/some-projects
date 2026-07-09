<template>
  <div :class="b({ view })">
    <component
      :is="wrapComponent"
      :key="`tab-${view}`"
      :class="b('inner', { view })"
      v-bind="componentProps"
    >
      <div
        :class="b('item', { active: value === item.value })"
        v-for="(item, index) in tabs"
        :key="item.value as string"
        :style="`${item.textColor ? `color: rgb(var(${item.textColor}))` : ''}`"
        :data-selenium-id="`${dataSeleniumId}-${index}`"
        :data-id="item.value"
        is-tab-item
        @click="onClick(item.value)"
      >
        {{ item.label }}
      </div>
    </component>
  </div>
</template>

<script setup lang="ts">
import { computed, PropType } from 'vue';
import { useStyle } from '@/utils/style.ts';
import { TabItem, TabItemValue, TabsEvents, TabViews } from './model';
import { utilityReel } from '@/components/utility/reel';

const props = defineProps({
  /**
     * Массив табов
     */
  tabs: {
    type: Array as PropType<Array<TabItem>>,
    default: () => [],
  },
  /**
   * v-model:value
   */
  value: {
    type: [String, Number] as PropType<TabItemValue>,
    default: '',
  },
  /**
   * Вариант отображения
   */
  view: {
    type: String as PropType<TabViews>,
    validator: (val: TabViews) => Object.values(TabViews).includes(val),
    default: TabViews.primary,
  },
  /**
   * Добавляет отступ справа - если view === TabViews.primary
   */
  paddingRight: {
    type: Number,
    default: 0,
  },
  /**
   * Атрибут для e2e тестов
   */
  dataSeleniumId: {
    type: String,
    default: '',
    required: false,
  },
});

const emit = defineEmits(Object.values(TabsEvents));

const { b } = useStyle('ui-tabs');

const wrapComponent = computed(() => {
  return props.view === TabViews.primary ? utilityReel : 'div';
});

const componentProps = computed(() => {
  return props.view === TabViews.primary ? {
    dragToScroll: true,
    scrollToClickedElement: true,
    paddingRight: props.paddingRight,
    gap: 'none',
  } : {};
});

function onClick(value: TabItemValue) {
  emit(TabsEvents.updateValue, value);
}
</script>

<style scoped lang="scss">
$block: "ui-tabs";

.#{$block} {
  display: block;
  user-select: none;

  &--view--primary {
    border-bottom: 2px solid color('secondary-gray-2');
  }

  &__inner {
    &--view {
      &--primary {
        display: flex;

        .#{$block} {
          &__item {
            @include fontSemi16;
            cursor: pointer;
            color: color('secondary-gray-4');
            padding: 10px 0;
            white-space: nowrap;

            &:not(:last-child) {
              margin-right: 24px;
            }

            @include hover {
              color: color('primary-black', 0.9);
            }

            &--active {
              color: color('primary-blue');
              border-bottom: 2px solid color('primary-blue');

              @include hover {
                color: color('primary-blue');
              }
            }
          }
        }
      }

      &--secondary {
        display: inline-flex;
        padding: 2px;
        background-color: color('white');
        border-radius: 8px;

        .#{$block} {
          &__item {
            @include fontSemi16;
            cursor: pointer;
            color: color('secondary-gray-4');
            padding: 10px 16px;
            transition: color 0.25s;
            white-space: nowrap;

            @include hover {
              color: color('primary-black', 0.9);
            }

            &--active {
              transition: none;
              border-radius: 8px;
              color: color('white');
              background-color: color('primary-blue');

              @include hover {
                transition: none;
                color: color('white');
              }
            }
          }
        }
      }

      &--tertiary {
        display: inline-flex;

        .#{$block} {
          &__item {
            @include fontSemi16;
            cursor: pointer;
            color: color('secondary-gray-4');
            padding: 10px 16px;
            transition: color 0.25s;
            white-space: nowrap;
            background-color: color('secondary-gray-2');
            border-radius: 8px;
            border-bottom-left-radius: 0;
            border-bottom-right-radius: 0;

            &:not(:last-child) {
              margin-right: 1px;
            }

            @include hover {
              color: color('primary-black', 0.9);
            }

            &--active {
              transition: none;
              color: color('primary-blue');
              background-color: color('white');
            }
          }
        }
      }
    }
  }
}
</style>
