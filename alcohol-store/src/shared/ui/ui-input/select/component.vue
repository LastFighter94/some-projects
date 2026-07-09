<template>
  <div
    :class="[b(true), `ui-select--${variant}`]"
    tabindex="0"
    :style="{
      '--width': props.width ?? '296px',
    }"
    @keydown="onKeydown"
    @blur="close()"
  >
    <div
      :class="[b('control'), { [b('control--open')]: isOpen }]"
      @click="toggle"
    >
      <SvgIcon v-if="icon" width="20" height="20" name="link" />
      <span v-if="selectedOption" :class="b('text')">
        {{ selectedOption.label }}
      </span>

      <span v-else :class="b('placeholder')">
        {{ props.placeholder ?? options[0].label }}
      </span>

      <SvgIcon :class="b('arrow')" name="arrowLeft" width="20" height="20" />
    </div>

    <ul v-if="isOpen" :class="b('list')" role="listbox">
      <li
        v-for="(option, index) in options"
        :key="option.value"
        :class="[
          b('item'),
          {
            [b('item--selected')]: option.value === modelValue,
            [b('item--active')]: index === activeIndex,
          },
        ]"
        @click="selectOption(option)"
        @mouseenter="activeIndex = index"
      >
        {{ option.label }}
        <SvgIcon
          v-if="option.value === modelValue"
          :class="b('icon-checkmark')"
          name="checkmark"
        />
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { useStyle } from '~/shared/lib/style.ts';
import { SvgIcon } from '~/shared/ui/svg';
import type { SelectTypes } from './model';

interface Option {
  label: string;
  value: string | number;
}

const props = withDefaults(
  defineProps<{
    modelValue?: string | number | null;
    options: Option[];
    width?: string;
    icon?: boolean;
    variant?: SelectTypes;
    placeholder?: string;
  }>(),
  {
    width: undefined,
    placeholder: undefined,
    modelValue: undefined,
    icon: false,
    variant: 'default',
  },
);

const emit = defineEmits<{
  (e: 'update:modelValue', value: string | number): void;
}>();

const isOpen = ref(false);
const activeIndex = ref(-1);

const { b } = useStyle('ui-select');

const selectedOption = computed(() =>
  props.options.find((opt) => opt.value === props.modelValue),
);

function toggle() {
  isOpen.value = !isOpen.value;
  if (isOpen.value) {
    // Когда открываем, ставим активный элемент на выбранный или первый
    const selectedIdx = props.options.findIndex(
      (opt) => opt.value === props.modelValue,
    );
    activeIndex.value = selectedIdx >= 0 ? selectedIdx : 0;
  }
}

function close() {
  isOpen.value = false;
  activeIndex.value = -1;
}

function selectOption(option: Option) {
  emit('update:modelValue', option.value);
  close();
}

// Обработка клавиатуры для навигации и выбора
function onKeydown(e: KeyboardEvent) {
  if (
    !isOpen.value &&
    (e.key === 'ArrowDown' ||
      e.key === 'ArrowUp' ||
      e.key === ' ' ||
      e.key === 'Enter')
  ) {
    e.preventDefault();
    toggle();
    return;
  }
  if (isOpen.value) {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      activeIndex.value = (activeIndex.value + 1) % props.options.length;
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      activeIndex.value =
        (activeIndex.value - 1 + props.options.length) % props.options.length;
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      if (activeIndex.value >= 0) {
        selectOption(props.options[activeIndex.value]);
      }
    } else if (e.key === 'Escape') {
      e.preventDefault();
      close();
    }
  }
}
</script>

<style scoped lang="scss">
$block: 'ui-select';

// Цвета
$color-bg-default: color('lite-violet-low');
$color-arrow: #666666;
$color-box-shadow: rgba(62, 0, 137, 0.11);

.#{$block} {
  width: var(--width);
  font-family: Manrope, serif;
  position: relative;
  user-select: none;
  outline: none;
  cursor: pointer;
  color: color('text-pr');

  &__control {
    border: none;
    border-radius: 16px;
    padding: 10px 20px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    background-color: color('white-tab');
    transition: border-color 0.2s;

    &--open {
      background: $color-bg-default;
    }

    .placeholder {
      //color: $color-placeholder;
    }
  }

  &__arrow {
    transform: rotate(-90deg);
    transition: transform 0.3s;

    .#{$block}__control--open & {
      transform: rotate(90deg);
      margin-top: 3px;
    }
  }

  &__list {
    margin: 10px 0 0;
    padding: 0;
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    max-height: 230px;
    overflow-y: auto;
    background: color('white');
    border-radius: 14px;
    box-shadow: 0 4px 13px 2px $color-box-shadow;
    z-index: 30;
  }

  &__item {
    list-style: none;
    padding: 8px 20px;
    font-size: 16px;
    transition:
      background-color 0.2s,
      color 0.2s;

    &:first-child {
      border-radius: 14px 14px 0 0;
    }
    &:last-child {
      border-radius: 0 0 14px 14px;
    }

    &--selected {
      background-color: color('lite-violet-low');
      color: color('amethyst-purple');
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    &--active {
      background-color: color('lite-violet-low');
    }

    &:hover {
      background-color: color('lite-violet-low');
    }
  }

  &__text {
    margin-right: 4px;
  }
}

.#{$block}--primary {
  padding: 0;
  width: max-content;

  .#{$block}__control {
    width: max-content;
    padding: 11px 16px;
    border-radius: 40px;
    display: flex;
    gap: 6px;
  }

  .#{$block}__text {
    color: color(dark-violet);
    font-size: 14px;
    font-weight: 500;
    line-height: 140%;
  }

  .#{$block}__arrow {
    margin: 0;
    width: 20px;
    height: 20px;
  }
}

.#{$block}--secondary {
  padding: 0;
  width: unset;

  .#{$block}__control {
    width: unset;
    padding: 11px 16px;
    border-radius: 40px;
    display: flex;
    gap: 6px;
  }

  .#{$block}__placeholder {
    color: color(dark-grey);
  }

  .#{$block}__text {
    color: color(dark-grey);
  }
}
</style>
