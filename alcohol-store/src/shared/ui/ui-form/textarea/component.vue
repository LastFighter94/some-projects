<template>
  <div :class="b(true)">
    <label
      v-if="label"
      :class="b('label', { required })"
      :for="id"
      class="label"
    >
      {{ label }}
    </label>
    <textarea
      :id="id"
      v-bind="$attrs"
      v-model="textareaValue"
      :placeholder="placeholder"
      :disabled="disabled"
      :readonly="readonly"
      :class="[b('form'), { 'is-error': !!errorText }]"
      @blur="emit(FormTextareaEvents.blur)"
      @focus="emit(FormTextareaEvents.focus)"
    />

    <p v-if="errorText" :class="b('error-text')">{{ errorText }}</p>
  </div>
</template>

<script setup lang="ts">
import { computed, type PropType } from 'vue';
import { useStyle } from '@/shared/lib/style';
import { FormTextareaEvents } from '~/shared/ui/ui-form/textarea/model';

const props = defineProps({
  modelValue: {
    type: String,
    default: '',
  },
  placeholder: {
    type: String,
    default: '',
  },
  rows: {
    type: Number,
    default: 4,
  },
  cols: {
    type: Number,
    default: 50,
  },
  label: {
    type: String,
    default: '',
  },
  id: {
    type: String,
    default: 'custom-textarea',
  },
  disabled: {
    type: Boolean,
    default: false,
  },
  readonly: {
    type: Boolean,
    default: false,
  },
  required: {
    type: Boolean,
    default: false,
  },
  errorText: {
    type: String as PropType<string | Ref<string>>,
    default: '',
  },
});
const emit = defineEmits(Object.values(FormTextareaEvents));

const textareaValue = computed({
  get() {
    return props.modelValue;
  },
  set(newValue) {
    emit(FormTextareaEvents.updateValue, newValue);
  },
});

const { b } = useStyle('textarea');
</script>

<style lang="scss" scoped>
$block: 'textarea';

.#{$block} {
  position: relative;
  font-family: Manrope, serif;

  &__form {
    width: 100%;
    resize: none;
    padding: 12px 16px;
    outline: none;
    min-height: 80px;
    border: 1px solid #ddd;
    border-radius: 20px;
    margin-top: 5px;
    color: color(dark-violet);
    font-size: 14px;
    font-weight: 400;
    line-height: 140%;

    @include tablet {
      font-size: 16px;
    }

    &.is-error {
      border: 1px solid color(red-error);
    }

    &::placeholder {
      color: color(text-sc-two);
      //font-size: 14px;
      font-weight: 400;
      line-height: 140%;

      font-size: 16px;
      font-style: normal;
      letter-spacing: 0.16px;

      @include tablet {
        font-size: 16px;
      }
    }
  }

  &__icon {
    position: absolute;
    bottom: 40%;
    right: 10px;
  }

  &__label {
    color: color('dark-grey');
    padding-left: 8px;
    /* Desktop/Medium_14 */
    font-size: 14px;
    font-style: normal;
    font-weight: 500;
    line-height: 130%; /* 18.2px */
  }

  &__label--required {
    &:after {
      content: '*';
      margin-left: 4px;
      color: color(lava);
    }
  }

  &__error-text {
    color: color(red-error);
    font-size: 14px;
    font-weight: 400;
    line-height: 130%;
  }
}
</style>
