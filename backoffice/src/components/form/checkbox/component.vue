<template>
  <div :class="b({ size })">
    <label :class="b('container', { checked: value, disabled })">
      <input
        :class="b('input')"
        type="checkbox"
        :value="value"
        :disabled="disabled"
        :data-selenium-id="dataSeleniumId"
        @input="emitUpdateValue"
      />
      <div :class="b('box', { disabled })">
        <ui-icon
          v-show="value"
          :class="b('icon')"
          :size="size === FormCheckboxSizes.small ? 13 : 20"
          name="check"
        />
      </div>

      <formLabel
        v-if="label"
        tag="span"
        :class="b('label')"
        :label="label"
        :tooltip-text="tooltipText"
      />

      <slot />
    </label>
  </div>
</template>

<script setup lang="ts">
import type { PropType } from 'vue';
import { COMPONENT_NAME } from '@/components/form/checkbox/test-attributes.ts';
import { useStyle } from '@/utils/style.ts';
import { uiIcon } from '@/components/ui/icon';
import { formLabel } from '@/components/form/label';
import { FormCheckboxEvent, FormCheckboxSizes } from '@/components/form/checkbox/model.ts';

const emit = defineEmits(Object.values(FormCheckboxEvent));

defineProps({
  /**
   * Значение v-model
   */
  value: {
    type: Boolean,
    default: false,
  },
  /**
   * Лейбл
   */
  label: {
    type: String,
    default: '',
  },
  /**
   * Варианты отступов
   */
  size: {
    type: String as PropType<FormCheckboxSizes>,
    validator: (val: FormCheckboxSizes) => Object.values(FormCheckboxSizes).includes(val),
    default: FormCheckboxSizes.medium,
  },
  /**
   * Текст подсказки
   */
  tooltipText: {
    type: String,
    default: '',
  },
  disabled: {
    type: Boolean,
    default: false,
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

const { b } = useStyle(COMPONENT_NAME);

function emitUpdateValue(e: Event) {
  emit(FormCheckboxEvent.updateValue, (e.target as HTMLInputElement).checked);
}
</script>

<style scoped lang="scss">
$block: 'form-checkbox';

.#{$block} {
  display: block;
  user-select: none;
  position: relative;

  &--size {
    &--medium {
      .#{$block} {
        &__box {
          width: 24px;
          height: 24px;
          border-radius: 6px;
        }
      }
    }

    &--small {
      .#{$block} {
        &__box {
          width: 16px;
          height: 16px;
          border-radius: 4px;
        }
      }
    }
  }

  &__input {
    opacity: 0;
    width: 1px;
    height: 1px;
    position: absolute;
  }

  &__container {
    display: flex;
    grid-column-gap: 12px;
    align-items: center;
    cursor: pointer;

    @include hover {
      .#{$block} {
        &__box {
          box-shadow: inset 0 0 0 1px color(secondary-gray-3);
        }
      }
    }

    &--checked {
      .#{$block} {
        &__box {
          background-color: color(primary-blue);
          box-shadow: inset 0 0 0 1px color(primary-blue);
        }
      }

      @include hover {
        .#{$block} {
          &__box {
            box-shadow: inset 0 0 0 1px color(primary-blue);
          }
        }
      }
    }

    &--disabled {
      pointer-events: none;

      @include hover {
        .#{$block} {
          &__box {
            box-shadow: inset 0 0 0 1px color(secondary-gray-2);
          }
        }
      }
    }
  }

  &__box {
    box-shadow: inset 0 0 0 1px color(secondary-gray-2);
    display: flex;
    align-items: center;
    justify-content: center;
    transition: box-shadow 0.25s, background-color 0.25s;
    position: relative;

    &--disabled {
      pointer-events: none;
      border-color: color(secondary-gray-2);
      background-color: color(secondary-gray-1);
    }
  }

  &__icon {
    position: absolute;
    color: color('white');
  }
}
</style>
