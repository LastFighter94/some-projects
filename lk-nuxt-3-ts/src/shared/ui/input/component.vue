<template>
  <div
    :class="[b('', { noExpend: props.noExpend })]"
    :style="{
      '--width': props.width ?? '296px',
      '--height': props.height ?? '50px',
      '--mobileWidth': props.mobileWidth ?? props.width ?? '296px',
      '--mobileHeight': props.mobileHeight ?? '50px',
    }"
  >
    <label v-if="label" :class="b('label')">{{ label }}</label>
    <div :class="b('field')">
      <input
        :placeholder="placeholder"
        :value="inputType === 'phone' ? displayedValue : props.modelValue"
        :class="[
          b('input'),
          {
            'ui-input__input--error': wasEditedState && error,
            'ui-input__input--success': wasEditedState && success,
            'ui-input__input--hover': isHovered && !isFocused && !error,
            'ui-input__input--focused': isFocused && !error,
            'ui-input__input--filled': isFilled && !error && !isFocused,
            'ui-input__input--disabled': props.isDisabled,
          },
        ]"
        :autocomplete="autocomplete"
        :type="computedInputType"
        inputmode="numeric"
        :disabled="props.isDisabled"
        @keydown="onKeyDown"
        @input="onInput"
        @focus="isFocused = true"
        @blur="isFocused = false"
        @mouseenter="isHovered = true"
        @mouseleave="isHovered = false"
      />
      <span
        v-if="props.withIcon"
        :class="b('icon', { 'has-bg': modelValue !== '' })"
        role="button"
        tabindex="0"
        aria-label="delete input text btn or locked icon btn"
      >
        <SvgIcon
          v-if="modelValue !== ''"
          :name="'svgInputClose'"
          @click="emit('update:modelValue', '')"
        />
        <SvgIcon v-if="props.isDisabled" :name="'svgInputLocked'" />
      </span>
    </div>
    <template v-if="wasEditedState">
      <p v-if="error && errorText" :class="b('error')">{{ errorText }}</p>
      <p v-if="successText && success && !error" :class="b('success')">
        {{ successText }}
      </p>
    </template>
    <p v-if="subtext" :class="b('subtext')">{{ subtext }}</p>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { SvgIcon } from '~/shared/ui/svg';
import { useStyle } from '~/shared/lib/style.ts';
import type { FormInputTypes } from '~/shared/ui/input/model.ts';
import { formatPhone } from '~/shared/lib/glob-functions.ts';

const props = defineProps<{
  modelValue: string | number;
  label?: string | undefined;
  placeholder?: string;
  error?: boolean;
  errorText?: string;
  subtext?: string;
  success?: boolean;
  successText?: string;
  autocomplete?: string;
  width?: string;
  mobileWidth?: string;
  height?: string;
  mobileHeight?: string;
  inputType: FormInputTypes;
  noExpend?: boolean;
  withIcon?: boolean;
  isDisabled?: boolean;
  wasEditedFromParent?: boolean;
}>();

const emit = defineEmits(['update:modelValue']);

const wasEdited = ref<boolean>(false);

const wasEditedState = computed(() => {
  return props.wasEditedFromParent || wasEdited.value;
});

const isFocused = ref(false);
const isHovered = ref(false);

const isFilled = computed(() => !!props.modelValue);

const computedInputType = computed(() => {
  // Для phone используем type="text", т.к. type="number" ломает маску
  if (props.inputType === 'phone') {
    return 'text';
  }
  return props.inputType || 'text';
});

// Для маски телефона — локальное значение отображения (форматированное)
// При inputType === 'phone', отображаем форматированное, иначе просто value модели
const displayedValue = ref('');

// Обновляем отображаемое значение, если modelValue изменился снаружи
watch(
  () => props.modelValue,
  (newVal) => {
    wasEdited.value = true;
    if (props.inputType === 'phone') {
      const formatted = formatPhone(String(newVal) ?? '');
      if (formatted !== displayedValue.value) displayedValue.value = formatted;
    } else if (newVal !== displayedValue.value)
      displayedValue.value = String(newVal) ?? '';
  },
);

function onInput(e: Event) {
  const inputValue = (e.target as HTMLInputElement).value;

  if (props.inputType === 'phone') {
    displayedValue.value = formatPhone(inputValue);
    // Отправить наружу числовое значение без форматирования
  }
  emit('update:modelValue', inputValue);
}

function onKeyDown(e: KeyboardEvent) {
  if (props.inputType !== 'phone') return;

  const inputEl = e.target as HTMLInputElement;
  const currentValue = inputEl.value;
  const selectionStart = inputEl.selectionStart ?? 0;
  const selectionEnd = inputEl.selectionEnd ?? 0;

  // Разрешаем служебные клавиши (Backspace, Delete, стрелки)
  const allowedKeys = ['Backspace', 'Delete', 'ArrowLeft', 'ArrowRight', 'Tab'];
  if (allowedKeys.includes(e.key)) return;

  // Если ввод не цифры — запрещаем
  if (!/\d/.test(e.key)) {
    e.preventDefault();
    return;
  }

  // Проверяем, превысит ли ввод длину 18 (с учётом замещения)
  const newLength = currentValue.length - (selectionEnd - selectionStart) + 1; // вводится 1 символ

  if (newLength > 18) {
    e.preventDefault();
  }
}

const { b } = useStyle('ui-input');
</script>

<style scoped lang="scss">
$block: 'ui-input';

$border1: color('border-base-default'); // дефолт
$border2: color('border-interactive-hover'); // hover
$border3: color('border-interactive-default'); // typing (focus+nonempty)
$border4: color('border-accent-error-default'); // error
$border5: color('bg-accent-success-default'); // success

.#{$block} {
  flex: 1 1 0;
  min-width: 0;
  width: var(--mobileWidth);
  position: relative;

  @include tablet {
    width: var(--width);
  }

  // Floating label — абсолютно позиционирован внутри инпута
  &__label {
    position: absolute;
    z-index: 2;
    pointer-events: none;
    left: 18px;
    top: 6px;
    display: block;
    font-size: 12px;
    font-style: normal;
    font-weight: 500;
    line-height: 130%;
    color: color('base-secondary');
    margin: 0;
    padding: 0;
    opacity: 0;
    transition: opacity 0.18s ease;
    letter-spacing: 0.12px;
  }

  // Лейбл всплывает при фокусе или когда поле заполнено
  &:has(input:focus) &__label,
  &:has(input:not(:placeholder-shown)) &__label {
    opacity: 1;
  }

  &__field {
    position: relative;
    display: flex;
    align-items: center;
  }

  &__input {
    display: flex;
    flex: 1 1 0%;
    align-items: center;
    align-self: stretch;
    background: color('white');
    width: var(--mobileWidth);
    height: var(--height);
    padding: 18px 44px 18px 16px;
    border-radius: 24px;
    border: 2px solid $border1;
    outline: none;
    font-size: 16px;
    font-style: normal;
    font-weight: 400;
    line-height: 140%;
    letter-spacing: 0.16px;
    transition:
      border-color 0.18s ease,
      padding-top 0.18s ease,
      padding-bottom 0.18s ease;

    @include tablet {
      height: var(--height);
      width: var(--width);
    }

    // Сдвигаем текст вниз, освобождая место для floating label
    &:focus,
    &:not(:placeholder-shown) {
      padding-top: 22px;
      padding-bottom: 10px;
    }

    &--hover {
      border-color: $border2;
    }
    &--focused {
      border-color: $border3;
    }
    &--error {
      border-color: $border4;
    }
    &--success {
      border-color: $border5;
    }

    &--filled {
      border-color: color('bg-base');
      background-color: color('bg-base');
    }

    &--disabled {
      border-color: color('bg-neutral-muted');
      background-color: color('bg-neutral-muted');
    }
  }

  &__icon {
    position: absolute;
    right: 12px;
    top: 50%;
    transform: translateY(-50%);
    height: 24px;
    width: 24px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #b0b0b0;
    background-color: inherit;
    border-radius: 50%;

    &--has-bg {
      background-color: color('bg-base');
    }

    // "если нужна разная окраска состояния"
    .ui-input__input--error + & {
      color: $border4;
    }
    .ui-input__input--success + & {
      color: $border5;
    }

    .ui-input__input--filled + & {
      background-color: color('white');
    }

    .ui-input__input--disabled + & {
      background-color: inherit;
    }
  }

  // второй способ записи "если нужна разная окраска состояния"
  //.ui-input__input--error + .ui-input__icon {
  //  color: $border4;
  //}
  //
  //.ui-input__input--success + .ui-input__icon {
  //  color: $border5;
  //}

  &__error,
  &__success,
  &__subtext {
    display: flex;
    padding: 0 8px;
    align-items: flex-start;
    align-self: stretch;
    font-size: 14px;
    font-style: normal;
    font-weight: 500;
    line-height: 130%;
  }

  &__subtext {
    color: color('dark-grey');
    margin-top: 5px;
  }
  &__error {
    color: $border4;
    margin-top: 5px;
  }
  &__success {
    color: $border5;
    margin-top: 5px;
  }
}
</style>
