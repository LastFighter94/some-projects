<template>
  <div
    :class="[b('', { noExpend: props.noExpend }), `ui-input--${variant}`]"
    :style="{
      '--width': props.width ?? '296px',
      '--height': props.height ?? '50px',
      '--mobileWidth': props.mobileWidth ?? props.width ?? '296px',
      '--mobileHeight': props.height ?? '50px',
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
            'ui-input__input--error': error,
            'ui-input__input--success': success,
            'ui-input__input--hover': isHovered && !isFocused && !error,
            'ui-input__input--focused': isFocused && !error,
            'ui-input__input--filled': isFilled && !error && !isFocused,
            'ui-input__input--preset':
              isPreset && !isFocused && !isFilled && !error,
          },
        ]"
        :autocomplete="autocomplete"
        :type="computedInputType"
        inputmode="numeric"
        @keydown="onKeyDown"
        @input="onInput"
        @focus="isFocused = true"
        @blur="isFocused = false"
        @mouseenter="isHovered = true"
        @mouseleave="isHovered = false"
      />
      <span
        v-if="inputType === 'password'"
        :class="b('icon')"
        role="button"
        tabindex="0"
        aria-label="Toggle password visibility"
        @click="togglePasswordVisibility"
        @keydown.enter.prevent="togglePasswordVisibility"
      >
        <SvgIcon :name="showPassword ? 'eyeVisible' : 'eyeInvisible'" />
      </span>
    </div>
    <p v-if="error" :class="b('error')">{{ error }}</p>
    <p v-if="subtext && !error" :class="b('subtext')">{{ subtext }}</p>
    <p v-if="successText && success" :class="b('success')">
      {{ successText }}
    </p>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { SvgIcon } from '~/shared/ui/svg';
import { useStyle } from '~/shared/lib/style.ts';
import type {
  FormInputTypes,
  InputVariants,
} from '~/shared/ui/ui-input/input/model.ts';

const props = defineProps<{
  modelValue: string | number;
  label?: string | undefined;
  placeholder?: string;
  error?: string;
  subtext?: string;
  success?: boolean;
  successText?: string;
  preset?: boolean;
  autocomplete?: string;
  width?: string;
  mobileWidth?: string;
  height?: string;
  inputType: FormInputTypes;
  variant?: InputVariants;
  noExpend?: boolean;
}>();

const emit = defineEmits(['update:modelValue']);

const isFocused = ref(false);
const isHovered = ref(false);
const showPassword = ref(false); // состояние видимости пароля

const isFilled = computed(() => !!props.modelValue);
const isPreset = computed(() => props.preset && !isFilled.value);

// вычисляемый тип для input: для password переключаем на text при showPassword, иначе — исходный
const computedInputType = computed(() => {
  if (props.inputType === 'password') {
    return showPassword.value ? 'text' : 'password';
  }
  // Для number используем type text (т.к. number не подходит для маски)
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

/**
 * Форматирование для +7 (XXX) XXX-XX-XX
 */
function formatPhone(value: string): string {
  let number = value.replace(/\D/g, '');
  if (!number.startsWith('7')) number = `7${number}`;

  const part1 = number.slice(0, 1);
  const part2 = number.slice(1, 4);
  const part3 = number.slice(4, 7);
  const part4 = number.slice(7, 9);
  const part5 = number.slice(9, 11);

  let formatted = '+';
  if (part1) formatted += part1;
  if (part2) formatted += ` (${part2}`;
  if (part2.length === 3) formatted += ')';
  if (part3) formatted += ` ${part3}`;
  if (part4) formatted += `-${part4}`;
  if (part5) formatted += `-${part5}`;

  return formatted;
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

function togglePasswordVisibility() {
  showPassword.value = !showPassword.value;
}

const { b } = useStyle('ui-input');
</script>

<style scoped lang="scss">
$block: 'ui-input';

$border1: color('grey-line'); // дефолт
$border2: color('bluebell'); // hover
$border3: color('amethyst-purple'); // typing (focus+nonempty)
$border4: color('low-violet'); // preset заполнено заранее
$border5: color('red-error'); // error
$border6: color('success-input'); // success

.#{$block} {
  font-family: Manrope, serif;
  flex: 1 1 0;
  min-width: 0;

  //&--no-expend {
  //  flex: auto;
  //}

  &__label,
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
    line-height: 130%; /* 18.2px */
    margin-bottom: 5px;
  }

  &__label {
    color: color('dark-grey');
    margin-bottom: 5px;
    width: var(--mobileWidth);

    @include tablet {
      width: var(--width);
    }
  }

  &__subtext {
    color: color('dark-grey');
    margin-top: 5px;
  }

  &__error {
    color: $border5;
    margin-top: 5px;
  }

  &__success {
    color: $border6;
    margin-top: 5px;
  }

  &__input {
    display: flex;
    height: var(--height);
    align-items: center;
    gap: 8px;
    align-self: stretch;
    background: color('white');
    padding: 13px 8px 13px 16px;
    border-radius: 24px;
    border: 2px solid $border1;
    outline: none;
    transition: border-color 0.18s;
    font-size: 16px;
    font-style: normal;
    font-weight: 400;
    line-height: 140%; /* 22.4px */
    letter-spacing: 0.16px;
    position: relative;
    width: var(--mobileWidth);

    @include tablet {
      width: var(--width);
    }

    &--hover {
      border-color: $border2;
    }
    &--focused {
      border-color: $border3;
    }
    &--error {
      border-color: $border5;
    }
    &--filled {
      border-color: $border3; // typing: пользователь пишет
    }
    &--preset {
      border-color: $border4;
    }
    &--success {
      border-color: $border6;
    }
  }

  &__field {
    position: relative;
    display: flex;
    align-items: center;
  }

  &__input {
    flex: 1 1 0%;
    padding-right: 44px; // чтобы текст не налезал под иконку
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

    // "если нужна разная окраска состояния"
    .ui-input__input--error + & {
      color: $border5;
    }
    .ui-input__input--success + & {
      color: $border6;
    }
  }

  // второй способ записи "если нужна разная окраска состояния"
  //.ui-input__input--error + .ui-input__icon {
  //  color: $border5;
  //}
  //
  //.ui-input__input--success + .ui-input__icon {
  //  color: $border6;
  //}
}

.#{$block}--primary {
  @include tablet {
    width: 296px;
  }
  .#{$block}__field {
    width: 169px;
    height: 46px;

    @include tablet {
      width: 296px;
    }
  }

  .#{$block}__input {
    width: 100%;
    height: 100%;
  }

  .#{$block}__error {
    min-width: 280px;
  }
}

// password type - styles

//input[type='password'] {
//  -webkit-text-security: circle;
//  letter-spacing: 2px;
//
//  &::placeholder {
//    letter-spacing: normal;
//  }
//}
</style>
