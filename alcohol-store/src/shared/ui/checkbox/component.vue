<template>
  <label :class="b({ disabled: Boolean(disabled), rounded })">
    <input
      v-model="model"
      :name="name"
      :class="b('input')"
      type="checkbox"
      :disabled="disabled"
    />
    <span :class="b('icon')">
      <component :is="SvgIcons.checkboxArrow" :class="b('icon-checked')" />
    </span>
    <div v-if="label" :class="b('text')">
      {{ label }}
    </div>
    <slot />
  </label>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { FormCheckboxEvents } from '~/shared/ui/checkbox/model';
import { SvgIcons } from '~/shared/ui/svg/model.ts';
import { useStyle } from '~/shared/lib/style';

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
      background: color(grey-light);
      border: 1px solid color(grey-line);
    }

    .#{$block}__input:checked + .#{$block}__icon {
      background: color(grey-dark-silver);
      border: 1px solid color(grey-line);
    }
  }

  &:active .#{$block}__icon {
    border: 1px solid color(grey-line);
  }

  &:hover .#{$block}__input:not(:checked) + .#{$block}__icon {
    background-color: color(white-hover);
  }

  &:hover .#{$block}__input:checked + .#{$block}__icon {
    border: 1px solid color(grey-line);
  }

  &:active .#{$block}__input:checked + .#{$block}__icon {
    background: color(primary);
    border: 1px solid color(grey-line);
  }

  .#{$block}__input {
    display: none;
  }

  &__icon {
    display: flex;
    justify-content: center;
    align-items: center;
    position: relative;
    margin-top: 3px;
    min-width: 20px;
    min-height: 20px;
    border-radius: 4px;
    border: 1px solid color(grey-line);
    background-color: color(white);
    color: color(white);
    transition: all 0.2s ease;
  }

  &__icon-checked {
    color: color(white-light);
    width: 12px;
    height: 10px;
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
      background: color(amethyst-purple);
      border-color: color(amethyst-purple);
      animation: wave-46 0.4s ease;

      .#{$block}__icon-checked {
        display: block;
      }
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
