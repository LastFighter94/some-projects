<template>
  <div :class="b(true)">
    <label :class="b('label')">{{ label }}</label>
    <div :class="b('field')">
      <input
        :value="copyTextValueStr"
        :class="[
          b('input'),
          {
            'ui-input__input--success': success,
            'ui-input__input--hover': isHovered,
          },
        ]"
        disabled
        @focus="isFocused = true"
        @blur="isFocused = false"
        @mouseenter="isHovered = true"
        @mouseleave="isHovered = false"
      />
      <span
        :class="b('icon')"
        role="button"
        tabindex="0"
        aria-label="Toggle password visibility"
        @click="copyTextValueFn"
      >
        <SvgIcon name="copy" />
      </span>
    </div>
    <p v-if="success" :class="b('success')">Success text</p>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { SvgIcon } from '~/shared/ui/svg';
import { useStyle } from '~/shared/lib/style.ts';

const props = defineProps<{
  copyTextValueStr: string;
  label: string;
  width?: string;
  height?: string;
}>();

const isFocused = ref(false);
const isHovered = ref(false);

const success = ref<boolean>(false);

const copyTextValueFn = () => {
  setTimeout(() => {
    const inputElement = document.createElement('input');
    inputElement.setAttribute('value', props.copyTextValueStr);
    document.body.appendChild(inputElement);
    inputElement.select();
    document.execCommand('copy');
    inputElement.parentNode?.removeChild(inputElement);
  }, 1000);
  success.value = true;
};

const { b } = useStyle('ui-copy-input');
</script>

<style scoped lang="scss">
$block: 'ui-copy-input';

$border1: color('grey-line'); // дефолт
$border2: color('bluebell'); // hover
$border3: color('red-error'); // error
$border4: color('success-input'); // success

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

  &__label {
    color: color('dark-grey');
    margin-bottom: 5px;
  }

  &__error {
    color: $border3;
    margin-top: 5px;
  }

  &__success {
    color: $border4;
    margin-top: 5px;
  }

  &__input {
    display: flex;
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

    &--hover {
      border-color: $border2;
    }
    &--success {
      border-color: $border4;
    }
  }

  &__field {
    position: relative;
    display: flex;
    align-items: center;
    width: 296px;
    height: 46px;

    @include tablet {
      width: 296px;
      height: 50px;
    }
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

    // "если нужна разная окраска состояния icon"
    .ui-input__input--error + & {
      color: $border3;
    }
    .ui-input__input--success + & {
      color: $border4;
    }
  }
}
</style>
