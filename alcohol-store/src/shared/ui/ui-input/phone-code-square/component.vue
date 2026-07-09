<template>
  <div
    :class="b(true)"
    :style="{
      '--width': props.width ?? '46px',
      '--height:': props.height ?? '46px',
    }"
  >
    <div :class="b('field')">
      <input
        ref="inputRef"
        :value="modelValue"
        :class="[
          b('input'),
          {
            'ui-phone-code-input__input--error': error,
            'ui-phone-code-input__input--hover':
              isHovered && !isFocused && !error,
            'ui-phone-code-input__input--focused': isFocused && !error,
            'ui-phone-code-input__input--filled':
              isFilled && !error && !isFocused,
          },
        ]"
        autocomplete="off"
        type="number"
        maxlength="1"
        @input="onInput"
        @focus="isFocused = true"
        @blur="isFocused = false"
        @mouseenter="isHovered = true"
        @mouseleave="isHovered = false"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { Mask } from 'maska';
import { useStyle } from '~/shared/lib/style.ts';

const props = defineProps<{
  modelValue?: number;
  error?: string;
  width?: string;
  height?: string;
}>();

const emit = defineEmits(['update:modelValue', 'keyUp']);

const isFocused = ref(false);
const isHovered = ref(false);

const isFilled = computed(() => !!props.modelValue);

function formValue(value: string) {
  const mask = new Mask({
    mask: '#',
  });

  return mask.masked(String(value));
}

function onInput(e: Event) {
  const inputValue = (e.target as HTMLInputElement).value as string;

  const emittedValue = formValue(inputValue);

  emit('update:modelValue', +emittedValue);
  emit('keyUp');
}

const { b } = useStyle('ui-phone-code-input');

const inputRef = ref<HTMLInputElement>();

defineExpose({
  focus: () => {
    inputRef.value?.focus();
  },
});
</script>

<style scoped lang="scss">
$block: 'ui-phone-code-input';

$border1: color('grey-line'); // дефолт
$border2: color('bluebell'); // hover
$border3: color('amethyst-purple'); // typing (focus+nonempty)
$border4: color('red-error'); // error
$border5: color('low-violet'); // filled

.#{$block} {
  font-family: Manrope, serif;

  &__input {
    width: var(--width);
    height: var(--height);
    display: flex;
    align-items: center;
    gap: 8px;
    align-self: stretch;
    background: color('white');
    padding: 9px 8px 9px 16px;
    border-radius: 14px;
    border: 2px solid $border1;
    outline: none;
    transition: border-color 0.18s;
    font-size: 14px;
    font-style: normal;
    font-weight: 400;
    line-height: 140%; /* 22.4px */
    letter-spacing: 0.16px;
    position: relative;

    @include tablet {
      width: 50px;
      height: 50px;
      padding: 13px 8px 13px 18px;
      font-size: 16px;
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
      border-color: $border5; // typing: пользователь пишет
    }
  }

  &__field {
    position: relative;
    display: flex;
    align-items: center;
    width: var(--width);
  }
}
</style>
