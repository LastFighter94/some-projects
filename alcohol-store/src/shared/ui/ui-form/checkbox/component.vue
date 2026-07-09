<template>
  <div :class="b({ size })">
    <label :class="b('container', { checked: value, disabled })">
      <input
        :class="b('input')"
        type="checkbox"
        :checked="value"
        :disabled="disabled"
        @input="emitUpdateValue"
      />
      <div :class="b('box', { disabled, requiredField })">
        <SvgIcon
          v-show="value"
          :class="b('icon')"
          :size="size === FormCheckboxSizes.small ? 13 : 20"
          name="checkmark"
        />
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
} from '~/shared/ui/ui-form/checkbox/model.ts';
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

const { b } = useStyle('form-checkbox');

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
          box-shadow: inset 0 0 0 2px color('bluebell');
        }
      }
    }

    &--disabled {
      .#{$block} {
        &__box {
          box-shadow: inset 0 0 0 2px color('wisteria-cloud');
        }
      }

      @include hover {
        .#{$block} {
          &__box {
            box-shadow: inset 0 0 0 2px color('wisteria-cloud');
          }
        }
      }
    }

    &--checked {
      .#{$block} {
        &__box {
          background-color: color('amethyst-purple');
          box-shadow: inset 0 0 0 2px color('amethyst-purple');

          @include hover {
            box-shadow: inset 0 0 0 2px color('bluebell');
            background-color: color('bluebell');
          }

          &--disabled {
            pointer-events: none;
            border-color: color('wisteria-cloud');
            background-color: color('wisteria-cloud');
            box-shadow: inset 0 0 0 2px color('wisteria-cloud');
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
    box-shadow: inset 0 0 0 2px color('grey-line');
    display: flex;
    align-items: center;
    justify-content: center;
    transition:
      box-shadow 0.25s,
      background-color 0.25s;
    position: relative;

    &--disabled {
      pointer-events: none;
      border-color: color('wisteria-cloud');
      background-color: color('wisteria-cloud');

      @include hover {
        box-shadow: inset 0 0 0 2px color('wisteria-cloud');
        background-color: color('wisteria-cloud');
      }
    }

    &--requiredField {
      box-shadow: inset 0 0 0 2px color('red-error');
    }
  }

  &__icon {
    position: absolute;
    color: color('white');
  }
}
</style>
