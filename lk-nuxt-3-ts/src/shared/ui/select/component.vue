<template>
  <div
    :class="[b(true)]"
    tabindex="0"
    :style="{ '--width': props.width ?? '296px' }"
    @focusout="onFocusOut"
  >
    <div
      :class="[b('control'), { [b('control--open')]: isOpen }]"
      @click="toggle"
    >
      <div style="display: flex; align-items: center; gap: 4px">
        <SvgIcon
          v-if="withSearch"
          :class="b('svg-icon')"
          width="20"
          height="20"
          :name="'svgSearch'"
        />

        <!-- INPUT ПОИСКА -->
        <input
          v-if="isOpen && withSearch"
          ref="searchInput"
          v-model="searchQuery"
          :class="b('input')"
          placeholder=""
          autocomplete="off"
          @keydown.stop
        />

        <span v-else :class="b('placeholder')">
          {{ selectedOption?.label ?? props.placeholder ?? options[0].label }}
        </span>
      </div>

      <SvgIcon :class="b('arrow')" name="svgArrowDown" width="14" height="14" />
    </div>

    <ul v-if="isOpen" :class="b('list')" role="listbox">
      <li
        v-for="(option, index) in filteredOptions"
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
          name="svgCheckMark"
        />
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, nextTick } from 'vue';
import { useStyle } from '~/shared/lib/style.ts';
import { SvgIcon } from '~/shared/ui/svg';
import type { OptionType } from '~/entities/commonTypes.ts';

const props = defineProps<{
  modelValue?: string | number | null;
  options: OptionType[];
  width?: string;
  placeholder?: string;
  withSearch?: boolean;
}>();

const emit = defineEmits<{
  (e: 'update:modelValue', value: string | number): void;
}>();

const isOpen = ref(false);
// const isOpen = ref(true); // для стилизации
const activeIndex = ref(-1);
const searchQuery = ref('');
const searchInput = ref<HTMLInputElement | null>(null);

// клонируем массив
const localOptions = computed(() => [...props.options]);

const filteredOptions = computed(() => {
  if (!searchQuery.value.trim()) return localOptions.value;
  return localOptions.value.filter((opt) =>
    opt.label.toLowerCase().includes(searchQuery.value.toLowerCase()),
  );
});

const { b } = useStyle('ui-select');

const selectedOption = computed(() =>
  props.options.find((opt) => opt.value === props.modelValue),
);

function onFocusOut(e: FocusEvent) {
  const currentTarget = e.currentTarget as HTMLElement;
  const related = e.relatedTarget as HTMLElement | null;

  // Если ушёл фокус НЕ внутрь select — закрываем
  if (!related || !currentTarget.contains(related)) {
    close();
  }
}

function toggle() {
  isOpen.value = !isOpen.value;

  if (isOpen.value) {
    searchQuery.value = '';

    // активный элемент — выбранный или первый
    const idx = filteredOptions.value.findIndex(
      (opt) => opt.value === props.modelValue,
    );
    activeIndex.value = idx >= 0 ? idx : 0;

    nextTick(() => {
      searchInput.value?.focus();
    });
  }
}

function close() {
  isOpen.value = false;
  activeIndex.value = -1;
  searchQuery.value = '';
}

function selectOption(option: OptionType) {
  emit('update:modelValue', option.value);
  close();
}
</script>

<style scoped lang="scss">
$block: 'ui-select';
$color-bg-default: color('white');
$color-box-shadow: rgba(150, 150, 150, 0.11);

.#{$block} {
  width: var(--width);
  position: relative;
  user-select: none;
  outline: none;
  cursor: pointer;
  color: color('text-pr');
  font-size: 14px;

  &__input {
    border: none;
    background: transparent;
    outline: none;
    font-size: 14px;
    font-family: inherit;
    color: inherit;
    padding: 0;
    margin: 0;
  }

  &__svg-icon {
    margin-right: 8px;
  }

  &__control {
    border-radius: 16px;
    padding: 12px 20px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    background: $color-bg-default;
    border: 2px solid color('bg-neutral-subtle');
    transition: border-color 0.2s;
    height: 52px;

    &:hover {
      border: 2px solid color('border-interactive-hover');
    }

    &--open {
      border: 2px solid color('border-interactive-default');
    }
  }

  &__arrow {
    transition: transform 0.3s;
    .#{$block}__control--open & {
      transform: rotate(180deg);
    }
  }

  &__list {
    margin: 10px 0 0;
    padding: 0;
    position: absolute;
    max-height: 230px;
    overflow-y: auto;
    width: 100%;
    background: white;
    border-radius: 14px;
    box-shadow: 0 4px 13px 2px $color-box-shadow;
    z-index: 30;
  }

  &__item {
    list-style: none;
    padding: 12px 20px;
    border-radius: 24px;
    font-size: 14px;
    transition: background-color 0.2s;

    &--active {
      background-color: color('bg-neutral-muted');
    }

    &--selected {
      background-color: color('bg-base');
      color: color('base-secondary');
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    &:hover {
      background-color: color('bg-neutral-muted');
    }
  }

  &__icon-checkmark {
    color: color('border-interactive-default');
  }
}
</style>
