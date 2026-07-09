<template>
  <div
    :class="b({
      view,
      'is-focused': isFocused,
      'is-error': Boolean(errorMessage),
      'is-disabled': disabled,
      size,
    })">
    <formLabel
      v-if="label"
      :class="b('label')"
      :label="label"
      :is-required="isRequired"
      :size="size === FormTextareaSizes.small ? FormLabelSize.extraSmall : FormLabelSize.small"
      :tooltip-text="tooltipText"
    />

    <textarea
      :placeholder="placeholder"
      :class="b('textarea')"
      :disabled="disabled"
      :rows="rows"
      :value="value"
      ref="textareaRef"
      :data-selenium-id="dataSeleniumId"
      @input="onInput"
      @focusin="onFocus"
      @focusout="onLostFocus"
    />

    <formError v-if="errorMessage" :text="errorMessage" />
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, PropType, ref } from 'vue';
import { useStyle } from '@/utils/style.ts';
import { formLabel } from '@/components/form/label';
import { formError } from '@/components/form/error';
import { FormTextareaEvents, FormTextareaSizes, FormTextareaViews } from '@/components/form/textarea/model.ts';
import { translate } from '@/utils/i18n.ts';
import { FormLabelSize } from '@/components/form/label/model.ts';

const emit = defineEmits(Object.values(FormTextareaEvents));

const props = defineProps({
  value: {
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
   * Плейсхолдер
   */
  placeholder: {
    type: String,
    default: translate('ui.input.placeholder'),
  },
  /**
   * Варианты размеров
   */
  size: {
    type: String as PropType<FormTextareaSizes>,
    validator: (val: FormTextareaSizes) => Object.values(FormTextareaSizes).includes(val),
    default: FormTextareaSizes.medium,
  },
  /**
   * Варианты отображения
   */
  view: {
    type: String as PropType<FormTextareaViews>,
    validator: (val: FormTextareaViews) => Object.values(FormTextareaViews).includes(val),
    default: FormTextareaViews.primary,
  },
  /**
   * Сообщение об ошибке
   */
  errorMessage: {
    type: String,
    default: '',
  },
  /**
   * Заблокировать
   */
  disabled: {
    type: Boolean,
    default: false,
  },
  /**
   * Кол-во строк по-умолчанию
   */
  rows: {
    type: Number,
    default: 3,
  },
  /**
   * Растягивающийся
   */
  resizable: {
    type: Boolean,
    default: true,
  },
  /**
   * Максимальная высота (когда resizable = true)
   */
  maxHeight: {
    type: Number,
    default: 250,
  },
  /**
   * Список правил
   */
  rules: {
    type: Array as PropType<Array<string>>,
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
   * Атрибут для e2e тестов
   */
  dataSeleniumId: {
    type: String,
    default: '',
    required: false,
  },
});

const { b } = useStyle('form-textarea');

const isFocused = ref(false);

const minHeight = ref(0);

const textareaRef = ref<HTMLTextAreaElement | null>(null);

const isRequired = computed((): boolean => {
  if (!Array.isArray(props.rules)) {
    return false;
  }

  return props.rules.includes('required');
});

onMounted(() => {
  if (props.resizable) {
    calcProps();
    updateHeight();
  }
});

function onFocus(): void {
  isFocused.value = true;
}

function onLostFocus(): void {
  isFocused.value = false;
  emit(FormTextareaEvents.blur);
}

function onInput(e: Event) {
  const target = e.target as HTMLTextAreaElement;

  emit(FormTextareaEvents.updateValue, target.value);

  if (props.resizable) {
    updateHeight();
  }
}

function calcProps() {
  const input = textareaRef.value as HTMLTextAreaElement;
  const style = window.getComputedStyle(input, null);

  const padding = parseInt(style.getPropertyValue('padding-top'), 10) + parseInt(style.getPropertyValue('padding-bottom'), 10);
  const border = parseInt(style.getPropertyValue('border-top-width'), 10) + parseInt(style.getPropertyValue('border-bottom-width'), 10);
  const lineHeight = parseInt(style.getPropertyValue('line-height'), 10);

  minHeight.value = (props.rows * lineHeight) + padding + border || 46;
}

function updateHeight() {
  const input = textareaRef.value as HTMLTextAreaElement;
  input.style.height = '0';
  let height = input.scrollHeight;

  if (height < minHeight.value) {
    height = minHeight.value;
  } else if (height > props.maxHeight) {
    height = props.maxHeight;
  }

  input.style.height = `${height}px`;
}
</script>

<style scoped lang="scss">
$block: "form-textarea";

.#{$block} {
  position: relative;
  display: block;
  width: 100%;

  &--view {
    &--primary {
      .#{$block} {
        &__textarea {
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
      &__textarea {
        border-color: color(primary-blue);

        @include hover {
          border-color: color(primary-blue);
        }
      }
    }
  }

  &--is-error {
    .#{$block} {
      &__textarea {
        border-color: color(secondary-red);

        @include hover {
          border-color: color(secondary-red);
        }
      }
    }
  }

  &--is-disabled {
    .#{$block} {
      &__textarea {
        color: color(secondary-gray-4);
        border-color: color(secondary-gray-2);
        background-color: color(secondary-gray-1);
      }
    }
  }

  &--size--small {
    .#{$block} {
      &__textarea {
        @include font12;
        padding: 8px;
      }
    }
  }

  &--size--medium {
    .#{$block} {
      &__textarea {
        @include font16;
        padding: 12px;
        line-height: 22px;
      }
    }
  }

  &__label {
    margin-bottom: 4px;
  }

  &__textarea {
    @include scrollbar;

    width: 100%;
    padding: 12px;
    background: transparent;
    border: none;
    box-shadow: none;
    font-family: inherit;
    box-sizing: border-box;
    resize: none;

    &:focus {
      outline: none;
    }
  }
}
</style>
