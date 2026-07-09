<template>
  <div :class="b(true)">
    <form :class="b('field')" @submit="onSubmit">
      <button type="submit" :class="b('icon')">
        <SvgIcon name="search" />
      </button>
      <input
        v-bind="mergedAttributes"
        :placeholder="placeholder"
        :value="modelValue"
        :class="[
          b('input'),
          {
            'ui-input-search__input--hover':
              (isHovered && !isFocused) || (isFilled && isHovered),
            'ui-input-search__input--focused': isFocused,
            'ui-input-search__input--filled': isFilled && !isFocused,
            'ui-input-search__input--typing': isFilled && isFocused,
            'ui-input-search__input--thin': isThin,
          },
        ]"
        @input="onInput"
        @focus="isFocused = true"
        @blur="isFocused = false"
        @mouseenter="isHovered = true"
        @mouseleave="isHovered = false"
        @keydown.enter="keyDownEnter"
      />
    </form>
  </div>
</template>

<script setup lang="ts">
import { computed, type InputHTMLAttributes, ref } from 'vue';
import { SvgIcon } from '~/shared/ui/svg';
import { useStyle } from '~/shared/lib/style.ts';

const defaultInputAttributes: InputHTMLAttributes = {
  type: 'search',
  name: 'search',
};

const props = defineProps<{
  modelValue: string;
  placeholder?: string;
  isThin?: boolean;
  attributes?: InputHTMLAttributes;
}>();

const emit = defineEmits<{
  (e: 'update:modelValue', value: string): void;
  (e: 'keydownEnter', event: KeyboardEvent): void;
  (e: 'submit', event: SubmitEvent): void;
}>();

const isFocused = ref(false);
const isHovered = ref(false);

const isFilled = computed(() => !!props.modelValue);

const mergedAttributes = computed<InputHTMLAttributes>(() => {
  return {
    ...defaultInputAttributes,
    ...props.attributes,
  };
});

function onInput(e: Event) {
  const inputValue = (e.target as HTMLInputElement).value;

  emit('update:modelValue', inputValue);
}

function keyDownEnter(e: KeyboardEvent) {
  emit('keydownEnter', e);
}

function onSubmit(e: SubmitEvent) {
  e.preventDefault();
  emit('submit', e);
}

const { b } = useStyle('ui-input-search');
</script>

<style scoped lang="scss">
$block: 'ui-input-search';

$border1: color('grey-line'); // дефолт
$border2: color('bluebell'); // hover
$border3: color('amethyst-purple'); // typing (focus+nonempty)
$border4: color('low-violet'); // preset заполнено заранее
$border5: color('red-error'); // error
$border6: color('success-input'); // success

.#{$block} {
  font-family: Manrope, serif;

  &__input {
    width: var(--width);
    display: flex;
    height: var(--height);
    align-items: center;
    gap: 8px;
    align-self: stretch;
    background: color('white');
    padding: 13px 8px 13px 44px;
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
    flex: 1 1 0%;

    &--thin {
      padding: 10px 8px 10px 44px;
      font-size: 14px;
      font-style: normal;
      font-weight: 400;
      line-height: 140%; /* 19.6px */
    }

    &--focused {
      border-color: $border2;
    }

    &--filled {
      border-color: $border1;
    }

    &--typing {
      border-color: $border3; // typing: пользователь пишет
    }

    &--hover {
      border-color: $border2;
    }
  }

  &__field {
    position: relative;
    display: flex;
    align-items: center;
    flex-direction: column;
  }

  &__icon {
    position: absolute;
    left: 12px;
    top: 50%;
    transform: translateY(-50%);
    height: 24px;
    width: 24px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #b0b0b0;
    z-index: 30;
    border: 0;
    outline: none;
    background-color: transparent;

    // "если нужна разная окраска состояния"
    .ui-input-search__input--error + & {
      color: $border5;
    }

    .ui-input-search__input--success + & {
      color: $border6;
    }
  }
}
</style>
