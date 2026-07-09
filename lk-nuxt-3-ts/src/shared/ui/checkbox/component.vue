<template>
  <div :class="b({ size: size! })">
    <label :class="b('container', { checked: !!value, disabled: !!disabled })">
      <input
        :class="b('input')"
        type="checkbox"
        :checked="value"
        :disabled="disabled"
        @input="emitUpdateValue"
      />
      <div
        :class="
          b('box', { disabled: !!disabled, requiredField: !!requiredField })
        "
      >
        <SvgIcon v-show="value" :class="b('icon')" name="svgCheckMark" />
      </div>

      <span v-if="label">
        {{ label }}
      </span>
    </label>
  </div>
</template>

<script setup lang="ts">
import type { PropType } from 'vue';
import { useStyle } from '~/shared/lib/style.ts';
import {
  FormCheckboxEvent,
  FormCheckboxSizes,
} from '~/shared/ui/checkbox/model.ts';
import { SvgIcon } from '~/shared/ui/svg';

const emit = defineEmits(Object.values(FormCheckboxEvent));

defineProps({
  value: {
    type: Boolean,
    default: false,
  },
  label: {
    type: String,
    default: '',
  },
  /**
   * Варианты отступов
   */
  size: {
    type: String as PropType<FormCheckboxSizes>,
    validator: (val: FormCheckboxSizes) =>
      Object.values(FormCheckboxSizes).includes(val),
    default: FormCheckboxSizes.medium,
  },
  disabled: {
    type: Boolean,
    default: false,
  },
  requiredField: {
    type: Boolean,
    default: false,
  },
});

const { b } = useStyle('ui-checkbox');

function emitUpdateValue(e: Event) {
  emit(FormCheckboxEvent.updateValue, (e.target as HTMLInputElement).checked);
}
</script>

<style scoped lang="scss">
$block: 'ui-checkbox';

.#{$block} {
  display: block;
  user-select: none;
  position: relative;

  &--size {
    &--medium {
      .#{$block} {
        &__box {
          display: flex;
          flex-shrink: 0;
          width: 24px;
          height: 24px;
          border-radius: 6px;
        }
      }
    }

    &--small {
      .#{$block} {
        &__box {
          display: flex;
          flex-shrink: 0;
          width: 16px;
          height: 16px;
          border-radius: 4px;
        }
      }
    }
  }

  &__container {
    display: flex;
    grid-column-gap: 12px;
    align-items: center;
    cursor: pointer;

    @include hover {
      .#{$block} {
        &__box {
          box-shadow: inset 0 0 0 2px color('bg-secondary-default');
        }
      }
    }

    &--disabled {
      .#{$block} {
        &__box {
          box-shadow: inset 0 0 0 2px color('text-disabled');
        }
      }

      @include hover {
        .#{$block} {
          &__box {
            box-shadow: inset 0 0 0 2px color('text-disabled');
          }
        }
      }
    }

    &--checked {
      .#{$block} {
        &__box {
          background-color: color('bg-secondary-default');
          box-shadow: inset 0 0 0 2px color('bg-secondary-default');

          @include hover {
            box-shadow: inset 0 0 0 2px color('bg-secondary-default');
            background-color: color('bg-secondary-default');
          }

          &--disabled {
            pointer-events: none;
            border-color: color('text-disabled');
            background-color: color('text-disabled');
            box-shadow: inset 0 0 0 2px color('text-disabled');
          }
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

  &__box {
    background-color: color('bg-neutral-subtle');
    display: flex;
    align-items: center;
    justify-content: center;
    transition:
      box-shadow 0.25s,
      background-color 0.25s;
    position: relative;

    &--disabled {
      pointer-events: none;
      border-color: color('text-disabled');
      background-color: color('text-disabled');

      @include hover {
        box-shadow: inset 0 0 0 2px color('text-disabled');
        background-color: color('text-disabled');
      }
    }

    &--requiredField {
      box-shadow: inset 0 0 0 2px color('border-accent-error-default');
    }
  }

  &__icon {
    position: absolute;
    color: color('white');
  }
}
</style>
