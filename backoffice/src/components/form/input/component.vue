<template>
  <div
    :class="b({
      view,
      'is-focused': isFocused,
      'is-error': isErrorMessageShown || Boolean(hasError),
      'is-disabled': disabled,
      'is-color-picker': isColorPicker,
      size,
    })"
    v-bind="testAttributes.block"
  >
    <formLabel
      v-if="label"
      :label="label"
      :is-required="isRequired"
      :class="b('label')"
      :tooltip-text="tooltipText"
    />

    <div :class="b('inner')">
      <ui-icon
        v-if="icon"
        :name="icon"
        :size="20"
        :class="b('icon')"
      />
      <component
        :is="offFormElement ? 'div' : 'form'"
        :autocomplete="type === FormInputTypes.password ? 'on' : 'off'"
        :class="b('form')"
        @submit.prevent
      >
        <input
          ref="inputElement"
          :class="b('input', {
            'with-icon': Boolean(icon),
            'with-right-icon': type === FormInputTypes.password || Boolean(canClear && localValue && !disabled),
          })"
          :placeholder="placeholder"
          :type="showPassword ? 'text' : type"
          v-model="localValue"
          :disabled="disabled"
          :data-selenium-id="dataSeleniumId"
          v-bind="{
            ...testAttributes.input,
            ...$attrs,
          }"
          @input="emitInputEvent"
          @focusin="onFocus"
          @focusout="onLostFocus"
        >
      </component>

      <ui-icon
        v-if="type === FormInputTypes.password"
        :name="!showPassword ? 'eye' : 'eye-off'"
        :size="20"
        :class="b('icon-eye')"
        @click="showPassword = !showPassword"
      />
      <ui-icon
        v-else-if="canClear && localValue && !disabled"
        name="cross"
        :class="b('cross-icon')"
        @click="clearValue"
      />
      <ui-icon
        v-else-if="rightIcon"
        :name="rightIcon"
        :class="b('right-icon')"
      />

      <slot name="inner" />
    </div>

    <input
      v-if="isColorPicker"
      v-model="localValue"
      @input="emitInputEvent"
      type="color"
      :class="b('color-picker')"
    />

    <div v-if="hint" :class="b('hint')">{{ hint }}</div>

    <formError v-if="isErrorMessageShown" :text="errorMessage" />
  </div>
</template>

<script setup lang="ts" inherit-attrs="false">
import type { PropType } from 'vue';
import { computed, ref, watch } from 'vue';
import { Mask, MaskOptions, MaskTokens, tokens } from 'maska';
import { useStyle } from '@/utils/style.ts';
import { uiIcon } from '@/components/ui/icon';
import { COMPONENT_NAME, inputTestAttributes } from './test-attributes';
import { FormInputEvents, FormInputSizes, FormInputTypes, FormInputViews } from './model';
import { formError } from '@/components/form/error';
import { formLabel } from '@/components/form/label';
import { translate } from '@/utils/i18n.ts';
import { RuleItem } from '@/utils/validations';

const props = defineProps({
  value: {
    type: [String, Number] as PropType<string | number | null>,
    default: () => null,
  },
  /**
     * Варианты - text, number, password
     */
  type: {
    type: String as PropType<FormInputTypes>,
    default: FormInputTypes.default,
  },
  /**
     * Варианты отображения
     */
  view: {
    type: String as PropType<FormInputViews>,
    validator: (val: FormInputViews) => Object.values(FormInputViews).includes(val),
    default: FormInputViews.primary,
  },
  /**
   * Варианты размеров
   */
  size: {
    type: String as PropType<FormInputSizes>,
    validator: (val: FormInputSizes) => Object.values(FormInputSizes).includes(val),
    default: FormInputSizes.medium,
  },
  /**
     * Лейбл
     */
  label: {
    type: String,
    default: '',
  },
  /**
     * Hint
     */
  hint: {
    type: String,
    default: '',
  },
  /**
     * Плейсхолдер
     */
  placeholder: {
    type: String,
    default: translate('ui.input.placeholder'),
  },
  /**
     * Сообщение об ошибке
     */
  errorMessage: {
    type: String,
    default: '',
  },
  /**
   * Покрасить бордер в красный
   */
  hasError: {
    type: Boolean,
    default: false,
  },
  /**
     * Заблокировать
     */
  disabled: {
    type: Boolean,
    default: false,
  },
  /**
     * Наименование иконки https://heroicons.com/solid
     */
  icon: {
    type: String,
    default: undefined,
  },
  /**
   * Наименование иконки https://heroicons.com/solid
   */
  rightIcon: {
    type: String,
    default: undefined,
  },
  /**
     * Маска
     * @values phone, date или своя версия (##-##-##-####)
     */
  mask: {
    type: String,
    default: '',
  },
  maskTokens: {
    type: Object as PropType<MaskTokens>,
    default: () => null,
  },
  /**
   * Возможность очистить инпут
   */
  canClear: {
    type: Boolean,
    default: true,
  },
  /**
   * Список правил
   */
  rules: {
    type: Array as PropType<RuleItem>,
    default: () => [],
  },
  /**
   * Текст подсказки
   */
  tooltipText: {
    type: String,
    default: '',
  },
  /**
   * Возможность выбрать цвет
   */
  isColorPicker: {
    type: Boolean,
    default: false,
  },
  /**
   * Не рисует элемент с тегом <form>
   */
  offFormElement: {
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
  /**
   * Только буквенный ввод
   */
  allowOnlyLetters: {
    type: Boolean,
    default: false,
  },
  /**
   * Только буквенный ввод
   */
  allowOnlyCode: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits(Object.values(FormInputEvents));

const { b } = useStyle(COMPONENT_NAME);

const inputElement = ref(null);

const localValue = ref(props.value);

const testAttributes = inputTestAttributes;

const isFocused = ref(false);

const showPassword = ref(false);

const isErrorMessageShown = computed((): boolean => Boolean(props.errorMessage));

const isRequired = computed((): boolean => {
  if (!Array.isArray(props.rules)) {
    return false;
  }

  return props.rules.includes('required');
});

watch(() => props.value, (value) => {
  localValue.value = formValue(value as string);
});

const inputMask = computed(() => {
  const maskOptions: MaskOptions = {
    mask: undefined,
  };

  if (props.mask) {
    switch (props.mask) {
      case 'phone':
        maskOptions.mask = '+7 (###) ###-##-##';
        break;
      case 'phone-full':
        maskOptions.mask = ['+7 (###) ###-##-##', '+7 (###) ###-##-## доб. ##0000'];
        maskOptions.tokens = {
          0: { pattern: /[0-9]/, optional: true },
        };
        break;
      case 'date':
        maskOptions.mask = '##.##.####';
        break;
      case 'sortIndex':
        maskOptions.mask = '######';
        maskOptions.tokens = {
          '#': { pattern: /[1-9]/ },
        };
        break;
      default:
        maskOptions.mask = props.mask;
        maskOptions.tokens = props.maskTokens ?? tokens;
        break;
    }
  }

  return maskOptions;
});

function focus(): void {
  if (inputElement.value) {
    (inputElement.value as HTMLInputElement).focus();
  }
}

function onFocus(): void {
  isFocused.value = true;
}

function onLostFocus(): void {
  isFocused.value = false;
  emit(FormInputEvents.blur, localValue.value);
}

function emitInputEvent(e: Event): void {
  const target = e.target as HTMLInputElement;
  const { value } = target;

  let filteredValue = value;

  if (props.allowOnlyLetters) {
    filteredValue = value.replace(/[^a-zA-Zа-яА-ЯёЁ\s]/g, '');
  }

  if (props.allowOnlyCode) {
    filteredValue = value.replace(/[^a-zA-Z.-]/g, '');
  }

  localValue.value = formValue(filteredValue);

  emit(FormInputEvents.updateValue, localValue.value);
}

function formValue(value: string) {
  if (inputMask.value && inputMask.value.mask) {
    const mask = new Mask({ ...inputMask.value });

    return mask.masked(String(value));
  }

  return value;
}

function clearValue() {
  localValue.value = '';
  emit(FormInputEvents.updateValue, localValue.value);
  emit(FormInputEvents.clear);
}

defineExpose({ focus });
</script>

<style lang="scss" scoped>
$block: "form-input";

.#{$block} {
  position: relative;
  display: block;
  width: 100%;

  &--view {
    &--primary {
      .#{$block} {
        &__inner {
          border: 1px solid color(secondary-gray-2);
          border-radius: 8px;
          transition: border-color 0.25s;

          @include hover {
            border-color: color(secondary-gray-3);
          }
        }
      }
    }
  }

  &--is-focused {
    .#{$block} {
      &__inner {
        border-color: color(primary-blue);

        @include hover {
          border-color: color(primary-blue);
        }
      }

      &__icon {
        color: color(primary-black);
      }
    }
  }

  &--is-error {
    .#{$block} {
      &__inner {
        border-color: color(secondary-red);

        @include hover {
          border-color: color(secondary-red);
        }
      }
    }
  }

  &--is-disabled {
    .#{$block} {
      &__input {
        color: color(secondary-gray-4);
        border-color: color(secondary-gray-2);
        background-color: color(secondary-gray-1);
      }
    }
  }

  &--size--small {
    .#{$block} {
      &__input {
        @include font12;
        height: 30px;
        padding: 0 8px;

        &--with-icon {
          padding-left: 38px;
        }
      }
    }
  }

  &--size--medium {
    .#{$block} {
      &__input {
        @include font16;
        height: 46px;
        padding: 0 16px;

        &--with-icon {
          padding-left: 46px;
        }
      }
    }
  }

  &__inner {
    position: relative;
    display: flex;
    align-items: center;
    width: 100%;
    overflow-y: hidden;
  }

  &__label {
    margin-bottom: 4px;
  }

  &__hint {
    @include font12;

    color: color('secondary-gray-4');
    margin-top: 6px;
  }

  &__icon {
    position: absolute;
    top: 50%;
    left: 16px;
    transform: translateY(-50%);
    pointer-events: none;
    color: color(secondary-gray-4);
  }

  &__icon-eye {
    position: absolute;
    top: 50%;
    right: 11px;
    transform: translateY(-50%);
    padding: 5px;
    color: color(secondary-gray-3);
    transition: color 0.25s;
    user-select: none;

    @include hover {
      color: color(primary-black);
      cursor: pointer;
    }
  }

  &__cross-icon {
    position: absolute;
    right: 16px;
    top: 50%;
    transform: translateY(-50%);
    color: color(secondary-gray-4);
    transition: color 0.25s;
    cursor: pointer;

    @include hover {
      color: color(primary-black);
    }
  }

  &__right-icon {
    position: absolute;
    right: 8px;
    top: 50%;
    transform: translateY(-50%);
    color: color(secondary-gray-4);
    pointer-events: none;
  }

  &__input {
    width: 100%;
    background: color('white');
    border: none;
    box-shadow: none;
    font-family: inherit;
    box-sizing: border-box;

    &--with-icon {
      padding-left: 46px;
    }

    &:focus {
      outline: none;
    }

    &::-webkit-outer-spin-button,
    &::-webkit-inner-spin-button {
      -webkit-appearance: none;
      margin: 0;
    }

    &:placeholder-shown {
      text-overflow: ellipsis;
    }

    &[type=number] {
      -moz-appearance: textfield;
    }
  }

  &__search-icon {
    position: absolute;
    pointer-events: none;
    color: var(--color-white);
    left: 16px;
    top: 50%;
    transform: translateY(-50%);
  }

  &__form {
    width: 100%;
  }

  &__color-picker {
    position: absolute;
    bottom: 0;
    right: 0;
    height: 46px;
    width: 46px;
    border: 0;
    outline: 0;
    margin: 0;
    padding: 0;
    background: transparent;
  }

  &--is-color-picker {
    .#{$block} {
      &__inner {
        width: calc(100% - 46px - 8px);
      }
    }
  }
}
</style>
