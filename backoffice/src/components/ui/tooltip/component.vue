<template>
  <modalDropdown
    theme="secondary"
    :placement="placement"
    :triggers="triggers"
    :width="width"
    :max-width="maxWidth"
    :offset-main="offsetMain"
    :offset-cross="offsetCross"
    :delay="200"
    component="menu"
  >
    <slot name="icon">
      <ui-icon
        name="question-mark-circle"
        type="solid"
        :class="b('mark-icon')"
        :size="20"
      />
    </slot>

    <template #popper>
      <div :class="b('content')">
        <slot>
          {{ text }}
        </slot>
      </div>
    </template>
  </modalDropdown>
</template>

<script setup lang="ts">
import { TriggerEvent } from 'floating-vue';
import { PropType } from 'vue';
import { uiIcon } from '@/components/ui/icon';
import { modalDropdown } from '@/components/modal/dropdown';
import { useStyle } from '@/utils/style.ts';
import { Placements } from '@/components/modal/context/model.ts';

const { b } = useStyle('ui-tooltip');

defineProps({
  text: {
    type: String,
    default: '',
  },
  /**
   * На какие события будет открываться или закрываться
   * Если передать :triggers=[] тогда нужно будет управлять открытием и закрытием через open() и close()
   */
  triggers: {
    type: Array as PropType<Array<TriggerEvent>>,
    default: () => ['hover'],
  },
  /**
   * Позиционирование
   */
  placement: {
    type: String,
    validator: (value: string) => Placements.includes(value),
    default: 'right',
  },
  /**
   * Ширина раскрываемой части
   */
  width: {
    type: String,
    default: '150px',
  },
  /**
   * Ширина раскрываемой части
   */
  maxWidth: {
    type: String,
    default: '',
  },
  /**
   * Отступ по главной оси
   */
  offsetMain: {
    type: Number,
    default: 8,
  },
  /**
   * Отступ по дополнительной оси
   */
  offsetCross: {
    type: Number,
    default: 0,
  },
});
</script>

<style scoped lang="scss">
.ui-tooltip {
  &__mark-icon {
    cursor: pointer;
    color: color(secondary-gray-3);
    transition: color 0.25s;

    @include hover {
      color: color(secondary-gray-4);
    }
  }

  &__content {
    @include font14;
    padding: 4px 8px;
  }
}
</style>
