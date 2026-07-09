<template>
  <div :class="b(true)">
    <label :class="b('label')">{{ label }} Label</label>
    <div :class="b('field')">
      <textarea
        :value="modelValue"
        :class="[
          b('input'),
          {
            'ui-textarea__input--error': error,
            'ui-textarea__input--success': success,
            'ui-textarea__input--hover': isHovered && !isFocused && !error,
            'ui-textarea__input--focused': isFocused && !error,
            'ui-textarea__input--filled': isFilled && !error && !isFocused,
          },
        ]"
        autocomplete="off"
        rows="1"
        @input="onInput"
        @focus="isFocused = true"
        @blur="isFocused = false"
        @mouseenter="isHovered = true"
        @mouseleave="isHovered = false"
      />
    </div>
    <p v-if="error" :class="b('error')">{{ error }}</p>
    <p v-if="successText && success" :class="b('success')">
      {{ successText }}
    </p>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { useStyle } from '~/shared/lib/style.ts';

const props = defineProps<{
  label?: string;
  modelValue?: string;
  error?: string;
  success?: boolean;
  successText?: string;
}>();

const emit = defineEmits(['update:modelValue']);

const isFocused = ref(false);
const isHovered = ref(false);

const isFilled = computed(() => !!props.modelValue);

function onInput(e: Event) {
  const inputValue = (e.target as HTMLInputElement).value as string;

  emit('update:modelValue', inputValue);
}

const { b } = useStyle('ui-textarea');
</script>

<style scoped lang="scss">
$block: 'ui-textarea';

$border1: color('grey-line'); // дефолт
$border2: color('bluebell'); // hover
$border3: color('amethyst-purple'); // typing (focus+nonempty)
$border4: color('red-error'); // error
$border5: color('low-violet'); // filled
$border6: color('success-input'); // success

.#{$block} {
  font-family: Manrope, serif;

  &__label,
  &__error,
  &__success {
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

  &__error {
    color: $border4;
    margin-top: 5px;
  }

  &__success {
    color: $border6;
    margin-top: 5px;
  }

  &__input {
    display: flex;
    align-items: center;
    gap: 8px;
    align-self: stretch;
    background: color('white');
    padding: 9px 8px 9px 16px;
    border-radius: 24px;
    border: 2px solid $border1;
    outline: none;
    transition: border-color 0.18s;
    font-size: 14px;
    font-style: normal;
    font-weight: 400;
    line-height: 140%; /* 22.4px */
    letter-spacing: 0.16px;
    position: relative;
    resize: none; /* запретить изменение размера (для textarea) */
    width: 296px;
    height: 80px;

    @include tablet {
      padding: 13px 8px 13px 18px;
      font-size: 16px;
      height: 122px;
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
    &--filled {
      border-color: $border5;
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
}
</style>
