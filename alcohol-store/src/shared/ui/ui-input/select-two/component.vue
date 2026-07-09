<template>
  <div
    :class="b(true)"
    tabindex="0"
    :style="{
      '--width': props.width ?? '296px',
    }"
    @keydown="onKeydown"
    @blur="close()"
  >
    <span v-if="props.label" :class="b('label')">{{ label }}</span>
    <div
      :class="[b('control'), { [b('control--open')]: isOpen }]"
      @click="toggle"
    >
      <span v-if="selectedOption">{{ selectedOption.label }}</span>
      <span v-else class="placeholder">{{ options[0].label }}</span>
      <span :class="b('arrow')" />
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
        <SvgIcon v-if="option.value === modelValue" name="checkmark" />
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { useStyle } from '~/shared/lib/style.ts';
import { SvgIcon } from '~/shared/ui/svg';

interface Option {
  label: string;
  value: string | number;
}

const props = defineProps<{
  modelValue?: string | number;
  options: Option[];
  width?: string;
  label?: string;
}>();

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
    border-radius: 24px;
    border: 1px solid color('amethyst-purple');
    padding: 10px 20px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    background-color: color('white');
    transition: border-color 0.2s;

    .placeholder {
      //color: $color-placeholder;
    }
  }

  &__arrow {
    border: solid $color-arrow;
    border-width: 0 2px 2px 0;
    display: inline-block;
    padding: 3px;
    margin-left: 12px;
    transform: rotate(45deg);
    transition: transform 0.3s;

    // Повернуть вверх, если открыто
    .#{$block}__control--open & {
      transform: rotate(-135deg);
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
      //background-color: color('lite-violet-low');
      color: color('amethyst-purple');
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    //&--active {
    //  background-color: color('lite-violet-low');
    //}

    &:hover {
      background-color: color('lite-violet-low');
    }
  }

  &__label {
    color: color('dark-grey');
    font-family: Manrope, serif;
    font-size: 14px;
    font-style: normal;
    font-weight: 500;
    line-height: 130%; /* 18.2px */
    padding-left: 8px;
    margin-bottom: 4px;
    display: block;
  }
}
</style>
