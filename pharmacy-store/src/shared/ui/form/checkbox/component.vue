<script setup lang="ts">
import { computed } from 'vue';
import { useStyle } from '@/shared/lib/style';
import { FormCheckboxEvents } from '@/shared/ui/form/checkbox/model';
import { IconName, UiIcon } from '@/shared/ui/icon';

const props = defineProps({
  /**
   * v-model:value
   */
  value: {
    type: Boolean,
    default: false,
  },
  /**
   * Атрибут name для поля input
   */
  name: {
    type: String,
    default: '',
  },
  /**
   * Лейбл
   */
  label: {
    type: String,
    default: '',
  },
  /**
   * Пропс для изменения иконки внутри самого чекбокса с ‘галки’ на ‘минус’
   */
  isMinus: {
    type: Boolean,
    default: false,
  },
  /**
   * Задисейблить
   */
  disabled: {
    type: Boolean,
    default: false,
  },
  /**
   * Закругленный
   */
  rounded: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits(Object.keys(FormCheckboxEvents));

const model = computed({
  get() {
    return props.value;
  },
  set(value: any) {
    emit(FormCheckboxEvents.updateValue, value);
  },
});

const { b } = useStyle('ui-checkbox');
</script>

<template>
  <label :class="b({ disabled: Boolean(disabled), rounded })">
    <input
      v-model="model"
      :name="name"
      :value="value"
      :class="b('input')"
      type="checkbox"
      :disabled="disabled"
    />
    <span :class="b('icon')">
      <UiIcon
        v-if="!isMinus"
        :class="b('icon-checked')"
        :name="IconName.CHECKBOX_ARROW"
        :width="rounded ? '8' : '12'"
        :height="rounded ? '8' : '12'"
      />
      <div v-else :class="b('icon-minus')" />
    </span>
    <div v-if="label" :class="b('text')">
      {{ label }}
    </div>
    <slot />
  </label>
</template>

<style lang="scss" scoped>
$block: 'ui-checkbox';

.#{$block} {
  width: max-content;
  display: flex;
  gap: 10px;
  -webkit-user-select: none;
  user-select: none;
  cursor: pointer;
  color: color(mine-shaft);
  font-size: 16px;
  font-style: normal;
  font-weight: 400;
  line-height: 22px;
  letter-spacing: -0.3px;

  &--rounded {
    .#{$block}__icon {
      border-radius: 50%;
    }
    .#{$block}__icon-checked {
      top: 3px;
      left: 3px;
    }
  }

  &--disabled {
    cursor: not-allowed;
    pointer-events: none;

    .#{$block}__icon-minus {
      position: absolute;
      top: 7px;
      left: 12%;
      width: 12px;
      height: 2px;
      background-color: color(white-light);
      border-radius: 10px;
    }

    .#{$block}__icon-checked {
      color: color(grey-concrete);
    }

    .#{$block}__icon {
      background: color(grey-concrete);
    }

    .#{$block}__input:checked + .#{$block}__icon {
      background: color(grey-dark-silver);
      border-color: color(grey-dark-silver);
    }
  }

  &:hover .#{$block}__icon {
    border: 2px solid color(primary-hover);
  }

  &:active .#{$block}__icon {
    border: 2px solid color(primary);
  }

  &:hover .#{$block}__input:checked + .#{$block}__icon {
    background: color(primary-hover);
    border-color: color(primary-hover);
  }

  &:active .#{$block}__input:checked + .#{$block}__icon {
    background: color(primary);
    border-color: color(primary);
  }

  .#{$block}__input {
    display: none;
  }

  &__icon {
    display: inline-block;
    vertical-align: middle;
    position: relative;
    margin-top: 3px;
    min-width: 18px;
    min-height: 18px;
    width: max-content;
    height: max-content;
    border-radius: 2px;
    transform: scale(1) translate3d(0, 0, 0);
    border: 2px solid color(grey-dark-silver);
    transition: all 0.2s ease;
  }

  &__icon-checked {
    color: color(white-light);
    width: 12px;
    height: 10px;
    position: absolute;
    top: 1px;
    left: 2px;
    display: none;
  }

  &__icon-minus {
    position: absolute;
    top: 7px;
    left: 11%;
    width: 12px;
    height: 2px;
    background-color: color(white-light);
    border-radius: 10px;
  }

  &__input {
    &:checked + .#{$block}__icon {
      background: color(primary);
      border-color: color(primary);
      animation: wave-46 0.4s ease;
    }
    &:checked + .#{$block}__icon .#{$block}__icon-checked {
      stroke-dashoffset: 0;
      display: block;
    }
    &:checked + .#{$block}__icon:before {
      transform: scale(3.5);
      opacity: 0;
      transition: all 0.6s ease;
    }
  }

  &__text {
    word-break: break-word;
  }
}

@keyframes wave-46 {
  50% {
    transform: scale(0.9);
  }
}
</style>
