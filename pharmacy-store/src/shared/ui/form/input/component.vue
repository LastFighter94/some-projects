<script setup lang="ts">
import { computed, ref, PropType } from 'vue';
import { Mask } from 'maska';
import { useRuntimeConfig } from 'nuxt/app';
import {
  FormInputEvents,
  FormInputSizes,
  FormInputMasks,
} from '@/shared/ui/form/input/model.ts';
import { useStyle } from '@/shared/lib/style.ts';
import { IconName, UiIcon } from '@/shared/ui/icon';
import { FormError } from '@/shared/ui/form/error';

const props = defineProps({
  /**
   * v-model:value
   */
  value: {
    type: [String, Number],
    default: '',
  },
  /**
   * Тип input-а
   */
  type: {
    type: String,
    default: 'text',
  },
  /**
   * Лейбл, Виден когда нет placeholder-а
   */
  label: {
    type: String,
    default: '',
  },
  /**
   * размера шрифта 16px
   */
  defaultFontSize: {
    type: Boolean,
    default: false,
  },

  labelColor: {
    type: String,
    default: '',
  },
  /**
   * Высота input-а
   */
  size: {
    type: String as PropType<FormInputSizes>,
    default: FormInputSizes.medium,
  },
  /**
   * Показывает иконку поиска
   */
  search: {
    type: Boolean,
    default: false,
  },
  /**
   * Показывает иконку поиска справа
   */
  searchRight: {
    type: Boolean,
    default: false,
  },
  /**
   * Плейсхолдер
   */
  placeholder: {
    type: String,
    default: '',
  },
  /**
   * Задисейблить
   */
  disabled: {
    type: Boolean,
    default: false,
  },
  /**
   * Вспомогательный текст, виден когда error равно false
   */
  helperText: {
    type: String,
    default: '',
  },
  /*
    рамку красную сделает
   */
  isError: {
    type: Boolean,
    default: false,
  },
  /**
   * Текст показывает если error равно true, показывает в чем заключается ошибка
   */
  errorMessage: {
    type: String,
    default: '',
  },
  /**
   * Input становится зеленым с зелененой галочкой
   */
  success: {
    type: Boolean,
    default: false,
  },
  /**
   * Текст показывает если success равно true и error равно false
   */
  successText: {
    type: String,
    default: '',
  },
  /**
   * Показывает иконку Х, нажав input становиться пустым
   */
  showIconClear: {
    type: Boolean,
    default: true,
  },
  /**
   * Убрать нижний бордер радиус
   */
  isFlatBottom: {
    type: Boolean,
    default: true,
  },
  /**
   * Убрать правый бордер радиус
   */
  isFlatRight: {
    type: Boolean,
    default: true,
  },
  /**
   * Без бордера
   */
  withoutBorder: {
    type: Boolean,
    default: false,
  },
  /**
   * Маска
   * @values phone, date или своя версия (##-##-##-####)
   */
  mask: {
    type: String as PropType<FormInputMasks | String>,
    default: '',
  },
  variant: {
    type: String as PropType<'default' | 'small-search'>,
    default: 'default',
  },
  isValid: {
    type: Boolean,
    default: false,
  },
  autocomplete: {
    type: String,
  },
  numbersOnly: {
    type: Boolean,
    default: false,
  },
});

const {
  public: { isDefaultTheme },
} = useRuntimeConfig();

const emit = defineEmits(Object.values(FormInputEvents));

const closePassword = ref(true);
const localValue = ref(props.value);

watch(
  () => props.value,
  (value) => {
    localValue.value = formValue(value as string);
  },
);

const getInputType = computed(() => {
  if (props.type !== 'password') {
    return props.type;
  }

  return closePassword.value ? 'password' : 'text';
});

const inputMask = computed(() => {
  if (props.mask) {
    // eslint-disable-next-line default-case
    switch (props.mask) {
      case FormInputMasks.phone:
        return '+7 (###) ###-##-##';
      case FormInputMasks.date:
        return '##.##.####';
    }

    return props.mask;
  }

  return false;
});

function formValue(value: string) {
  if (inputMask.value) {
    const mask = new Mask({
      mask: inputMask.value as string,
    });

    return mask.masked(String(value));
  }

  return value;
}

function emitInputEvent(e: Event): void {
  const target = e.target as HTMLInputElement;
  let { value } = target;

  if (props.numbersOnly) {
    value = value.replace(/[^0-9]/g, '');
  }

  localValue.value = formValue(value);
  emit(FormInputEvents.updateValue, localValue.value);
}

const inFocus = ref(false);
const floatingLabel = computed(() => {
  return Boolean(localValue.value || inFocus.value);
});

const { b } = useStyle('ui-input');

function onFocus(): void {
  inFocus.value = true;
  emit(FormInputEvents.focus, localValue.value);
}

function onLostFocus(): void {
  inFocus.value = false;
  emit(FormInputEvents.blur, localValue.value);
}

function onSearch(e: Event): void {
  if (props.search || props.searchRight || props.type === 'search') {
    emitInputEvent(e);
  }
}
</script>

<template>
  <div
    :class="
      b({
        search: Boolean(search),
        disabled: Boolean(disabled),
        error: Boolean(errorMessage || isError),
        success: Boolean(success),
        variant,
      })
    "
  >
    <div
      :class="
        b(
          'inner',
          {
            size,
            'is-flat-bottom': isFlatBottom,
            'is-flat-right': isFlatRight,
            variant,
            'without-border': withoutBorder,
          },
          true,
        )
      "
    >
      <label
        v-if="label && !placeholder"
        :for="label"
        :class="
          b(
            'inner-label',
            {
              'floated-label': floatingLabel,
              'label-search': search,
              'font-size-default': defaultFontSize,
            },
            true,
          )
        "
        :style="{ color: labelColor }"
      >
        {{ label }}
      </label>
      <UiIcon
        v-if="search"
        :name="IconName.SEARCH"
        width="18"
        height="18"
        :class="b('inner-search-icon')"
      />
      <input
        :id="label"
        ref="input"
        v-model="localValue"
        :type="getInputType"
        :placeholder="placeholder"
        :disabled="disabled"
        :autocomplete="autocomplete"
        :class="b('inner-input')"
        @focusin="onFocus"
        @focusout="onLostFocus"
        @input="emitInputEvent"
        @keydown.enter="onSearch"
      />
      <UiIcon
        v-if="showIconClear && localValue && type !== 'password'"
        key="clear-icon"
        :name="IconName.CLEAR"
        width="12"
        height="12"
        :class="b('inner-clear-icon', { 'with-error-msg': !!errorMessage })"
        @click="$emit(FormInputEvents.updateValue, '')"
      />
      <UiIcon
        v-if="searchRight"
        :name="IconName.SEARCH_LARGE"
        width="18"
        height="18"
        :class="b('search-right-icon')"
        @click="$emit(FormInputEvents.updateValue, localValue)"
      />
      <UiIcon
        v-if="success"
        key="success-arrow"
        :name="IconName.SUCCESS_ARROW"
        width="12"
        height="12"
        :class="b('inner-success-icon')"
      />
      <UiIcon
        v-if="!closePassword && type === 'password'"
        key="open-eye"
        :name="IconName.OPEN_EYE"
        width="18"
        height="18"
        @click="closePassword = !closePassword"
      />
      <UiIcon
        v-else-if="closePassword && type === 'password'"
        key="close-eye"
        :name="IconName.CLOSE_EYE"
        width="18"
        height="18"
        @click="closePassword = !closePassword"
      />
      <UiIcon
        v-if="isValid && isDefaultTheme"
        :name="IconName.CHECK"
        width="24"
        height="24"
        :class="b('icon-check')"
      />
      <UiIcon
        v-else-if="errorMessage"
        key="error"
        :name="IconName.INFO"
        width="25"
        height="25"
        :class="b('error-icon')"
      />
    </div>
    <p v-if="helperText && !errorMessage" :class="b('helper')">
      {{ helperText }}
    </p>
    <FormError v-else-if="errorMessage" :text="errorMessage" />
    <p v-if="success" :class="b('success-text')">
      {{ successText }}
    </p>
  </div>
</template>

<style lang="scss" scoped>
$block: 'ui-input';

.#{$block} {
  width: 100%;
  position: relative;

  &__helper {
    color: color(grey-dim);
    font-size: 12px;
    font-style: normal;
    font-weight: 400;
    line-height: 16px;
    letter-spacing: -0.1px;
  }

  &__inner-search-icon {
    color: #878a8c;
  }

  &__success-text {
    color: color(shamrock);
    font-size: 14px;
    font-style: normal;
    font-weight: 700;
    line-height: 16px;
    letter-spacing: -0.1px;
    margin-top: 4px;
  }

  &__inner-label {
    @include fontMedSmall;

    width: fit-content;
    position: absolute;
    background: color(white-light);
    padding-inline: 4px;
    top: 50%;
    left: 10px;
    color: color(grey-dim);
    transform: translateY(-50%);
    transition: 0.3s;

    &--theme--366 {
      color: color(grey-dark-silver);
    }

    &--floated-label {
      top: -2px;
      font-size: 12px;
      color: color(mine-shaft);
    }

    &--label-search {
      margin-left: 20px;
    }

    &--font-size-default {
      font-size: 16px;
      font-weight: 400;
    }
  }

  &__inner-input {
    width: 100%;
    height: 32px;
    border-radius: 4px;
    padding: 4px 8px;
    outline: none;
    border: none;
  }

  &__inner {
    display: flex;
    position: relative;
    align-items: center;
    border-radius: 4px;
    padding: 11px 8px;
    transition: border-color 0.3s;
    background-color: white;
    border: 1px solid color(grey-dark-silver);

    &--is-flat-bottom {
      border-radius: 4px 4px 0 0;
    }

    &--is-flat-right {
      border-radius: 4px 0 0 4px;
    }

    &--without-border {
      border: none;
      padding: 0;
    }

    &--is-flat-bottom.#{$block}__inner--is-flat-right {
      border-radius: 4px 0 0 0;
    }

    &--theme--366 {
      &.#{$block} {
        &__inner {
          &--size {
            &--small {
              height: 32px;
            }

            &--medium {
              height: 40px;
            }
          }
        }
      }
    }

    &--theme--gz {
      &.#{$block} {
        &__inner {
          &--size {
            &--small {
              height: 37px;
            }

            &--medium {
              height: 44px;
            }
          }
        }
      }
    }

    &-clear-icon {
      cursor: pointer;
      position: absolute;
      right: 8px;
    }

    @include hover {
      border-color: color(primary);
    }

    &:focus-within {
      border-color: color(primary) !important;
    }
  }

  &-input {
    @include fontMedSmall;
    width: 100%;
    border: transparent;
    padding: 0 2px;
    color: color(mine-shaft);
    outline: none;
    transition: 0.25s;
  }

  &-search-icon {
    cursor: pointer;
  }

  &-close-icon {
    cursor: pointer;
  }

  &__icon-check {
    color: color(green-txt);
  }
}

.#{$block}__error-icon {
  color: color('lava');
}

.#{$block}--variant {
  &--small-search {
    max-width: 380px;

    .#{$block} {
      &__inner {
        height: 34px;
        padding: 0 10px 0 14px;
        border-color: color(grey-whisper);
      }

      &__inner--theme--366 {
        border-radius: 16px;

        .#{$block}__inner-input,
        .#{$block}__inner-input::placeholder {
          font-family: $font_family_366;
          font-size: 1rem;
        }
      }
      &__inner--theme--gz {
        .#{$block}__inner-input,
        .#{$block}__inner-input::placeholder {
          font-family: $font_family_gz;
          font-size: 1rem;
        }
      }

      &__search-right-icon {
        color: color(grey-dark-silver);
      }
    }
  }
}
.#{$block}--variant {
}

.#{$block}--error {
  .#{$block}__inner-clear-icon {
    color: color(lava);

    &--with-error-msg {
      right: 33px;
    }
  }

  .#{$block}__inner {
    border: 1px solid color(lava);

    &:focus-within {
      border: 1px solid color(lava);
    }

    @include hover {
      border: 1px solid color(lava);
    }
  }
}

.#{$block}--disabled {
  cursor: not-allowed;

  .#{$block}__helper {
    color: color(grey-concrete);
  }

  .#{$block}__inner-search-icon {
    color: #c4c8cc;
  }
  .#{$block}__inner-label {
    background: transparent;
  }

  .#{$block}__inner input {
    cursor: not-allowed;
    background-color: color(grey-concrete);

    &::placeholder {
      font-size: 18px;
      font-style: normal;
      font-weight: 400;
      line-height: 24px;
      letter-spacing: -0.4px;
    }
  }

  .#{$block}__inner {
    background-color: color(grey-concrete);

    &:focus-within {
      border: 1px solid transparent;
    }

    @include hover {
      border: 1px solid transparent;
    }
  }
  .#{$block}__inner-search-icon {
    cursor: not-allowed;
  }
  .#{$block}__inner-close-icon {
    cursor: not-allowed;
  }

  .#{$block}--success {
    .#{$block}__inner-clear-icon {
      color: color(lava);
    }

    .#{$block}__inner-success-icon {
      color: color(shamrock);
    }

    .#{$block}__inner {
      border: 1px solid color(shamrock);

      &:focus-within {
        border: 1px solid color(shamrock);
      }

      @include hover {
        border: 1px solid color(shamrock);
      }
    }
  }
}
input::-webkit-outer-spin-button,
input::-webkit-inner-spin-button {
  -webkit-appearance: none;
  margin: 0;
}
</style>
