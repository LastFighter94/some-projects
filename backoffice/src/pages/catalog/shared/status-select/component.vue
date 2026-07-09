<template>
  <div
    ref="wrapperDiv"
    :class="b({
      'is-focused': isActivated,
      disabled,
    })"
    :style="
      !withHex
        ? `
        --selected-option-bg-color: rgb(var(${selectedOption?.bgColor}));
        --selected-option-text-color: rgb(var(${selectedOption?.textColor}));
        --selected-option-border-color: rgb(var(${selectedOption?.borderColor}));
      `
        : `
        --selected-option-bg-color: ${selectedOption?.bgColor};
        --selected-option-text-color: ${selectedOption?.textColor};
        --selected-option-border-color: ${selectedOption?.borderColor};
      `
    "
  >
    <div :class="b('relative')">
      <modalDropdown
        ref="dropdownRef"
        placement="bottom"
        :width="modalDropdownWidth"
        :class="b('modal-dropdown')"
        :auto-hide="false"
        :triggers="[]"
        @show="isActivated = true"
        @hide="isActivated = false"
      >
        <div
          ref="refInnerDiv"
          :class="b('inner')"
          @click="onWrapperClick"
        >
          <ui-icon
            v-if="selectedOption?.icon"
            :name="selectedOption?.icon"
            :class="b('left-icon')"
          />

          <div
            v-if="activeLabel"
            :class="b('active-label', { 'selected-value': isSelectedOption })"
            v-html="activeLabel"
          />

          <ui-icon
            name="chevron-down"
            :class="b('arrow-icon', { reverse: isActivated })"
          />
        </div>
        <template #popper>
          <div
            ref="modalPopperContent"
            :class="b('dropdown')"
          >
            <div
              :class="b('dropdown-inner')"
            >
              <template v-if="filteredFormSelectOptions.length">
                <ul :class="b('items')">
                  <li
                    v-for="(option, index) in filteredFormSelectOptions"
                    :key="option.value as string || index"
                    :class="b('item')"
                    :style="
                      !withHex
                        ? `
                        --option-bg-color: rgb(var(${option?.bgColor}));
                        --option-text-color: rgb(var(${option?.textColor}));
                        --option-border-color: rgb(var(${option?.borderColor}));
                      `
                        : `
                        --option-bg-color: ${option?.bgColor};
                        --option-text-color: ${option?.textColor};
                        --option-border-color: ${option?.borderColor};
                      `
                    "
                    @click.stop="select(option)"
                  >
                    <div :class="b('item-content', { selected: isSelectedFormSelectOption(option) })">
                      <ui-icon
                        v-if="option?.icon"
                        :name="option?.icon"
                        :class="b('item-icon')"
                      />
                      <span
                        :style="{
                          color: option.textColor && (!withHex ? `rgb(var(${option.textColor}))` : option.textColor),
                        }"
                      >
                        {{ option.label }}
                      </span>
                    </div>
                  </li>
                </ul>
              </template>

              <div
                v-else
                :class="b('empty')"
              >
                <slot name="empty">
                  {{ $t('ui.select.emptyList') }}
                </slot>
              </div>
            </div>
          </div>
        </template>
      </modalDropdown>
    </div>
  </div>
</template>

<script setup lang="ts">
import { nextTick, PropType, computed, ref, onMounted, onBeforeUnmount, watch } from 'vue';
import { onClickOutside } from '@vueuse/core';
import {
  FormSelectOption,
  FormSelectValue,
  FormSelectEvent,
  FormSelectOptionType,
} from './model';
import { useStyle } from '@/utils/style.ts';
import { uiIcon } from '@/components/ui/icon';
import { modalDropdown } from '@/components/modal/dropdown';
import { translate } from '@/utils/i18n.ts';

const emit = defineEmits(Object.values(FormSelectEvent));

const props = defineProps({
  /**
     * Плейсхолдер
     */
  placeholder: {
    type: String,
    default: translate('ui.select.placeholder'),
  },
  /**
   * v-model:value
   */
  value: {
    type: [String, Number, Boolean, Array] as PropType<FormSelectValue>,
    default: () => null,
  },
  /**
     * Массив опций
     */
  options: {
    type: Array as PropType<Array<FormSelectOption>>,
    default: () => [],
  },
  /**
     * Заблокировать
     */
  disabled: {
    type: Boolean,
    default: false,
  },

  withHex: {
    type: Boolean,
    default: false,
  },
});

const { b } = useStyle('status-select');

const localValue = ref<FormSelectValue>(props.value);

watch(() => props.value, (newValue) => {
  localValue.value = newValue;
});

const isActivated = ref(false);

const wrapperDiv = ref<HTMLDivElement | null>(null);

const modalPopperContent = ref<HTMLDivElement | null>(null);

const dropdownRef = ref<InstanceType<typeof modalDropdown> | null>(null);

const filterText = ref('');

const isSelectedOption = computed<boolean>(() => {
  return Boolean(selectedOption.value);
});

const selectedOption = computed(() => {
  return (selectOptions.value || []).find((option) => option.value === props.value);
});

const activeLabel = computed(() => {
  if (isSelectedOption.value) {
    return selectedOption.value ? getActiveLabelHtml(selectedOption.value) : '';
  }

  return props.placeholder;
});

const filteredFormSelectOptions = computed(() => {
  const search = filterText.value.toLowerCase();

  return props.options.filter((option) => option.value !== selectedOption.value?.value).filter((option) => {
    const label = String(option.label).toLowerCase();
    return label.includes(search);
  });
});

const modalDropdownWidth = computed(() => {
  return `${innerWidth.value}px`;
});

onMounted(async () => {
  window.addEventListener('resize', lazyUpdateWidth);
  lazyUpdateWidth();
});

onBeforeUnmount(() => {
  window.removeEventListener('resize', lazyUpdateWidth);
});

onClickOutside(wrapperDiv, () => {
  deactivate();
}, { ignore: [modalPopperContent] });

function getActiveLabelHtml(option: FormSelectOption) {
  if (option.textColor) {
    if (props.withHex) {
      return `<span style="color: ${option.textColor}">${option.label}</span>`;
    }

    return `<span style="color: rgb(var(${option.textColor}))">${option.label}</span>`;
  }

  return option.label;
}

function onWrapperClick(): void {
  toggle();
}

function toggle(): void {
  if (isActivated.value) {
    deactivate();
  } else {
    activate();
  }
}

function activate(): void {
  if (isActivated.value) {
    return;
  }

  if (dropdownRef.value) {
    dropdownRef.value.open();
  }
}

function deactivate(): void {
  if (!isActivated.value) {
    return;
  }

  if (dropdownRef.value) {
    dropdownRef.value.close();
  }

  // isActivated.value = false;
  filterText.value = '';

  nextTick(() => {
    emit(FormSelectEvent.blur);
  });
}

function select(option: FormSelectOption) {
  deactivate();
  emitUpdateValue(option.value);
  emitSelectOptions(option);
}

function isSelectedFormSelectOption(option: FormSelectOption) {
  return option.value === props.value;
}

function emitUpdateValue(value: FormSelectValue) {
  emit(FormSelectEvent.updateValue, value);

  if (props.value !== value) {
    emit(FormSelectEvent.change);
  }
}

// эмитим весь option если он есть
function emitSelectOptions(option: FormSelectOptionType) {
  emit(FormSelectEvent.select, option);
}

// логика подсчета ширины - для всплывающего окна
const refInnerDiv = ref<HTMLDivElement | null>(null);

const innerWidth = ref(0);

function lazyUpdateWidth() {
  requestAnimationFrame(updateWidth);
}

function updateWidth() {
  const div = refInnerDiv.value as HTMLDivElement;

  if (!div) {
    return;
  }

  innerWidth.value = div.clientWidth;
}

const selectOptions = computed(() => {
  return props.options;
});

</script>

<style scoped lang="scss">
$block: "status-select";
$color: "var(--selected-option-color)";

.#{$block} {
  position: relative;
  display: block;
  width: 100%;

  &--disabled {
    pointer-events: none;

    .#{$block} {
      &__inner {
        border-color: color(secondary-gray-2);
        background-color: color(secondary-gray-1);
      }

      &__active-label {
        color: color(secondary-gray-4);
      }

      &__arrow-icon {
        color: color(secondary-gray-2);
      }
    }
  }

  &--is-focused {
    .#{$block} {
      &__inner {
        border-color: color(primary-blue);

        @include hover {
          border-color: color(primary-blue);
        }
      }
    }
  }

  &__inner {
    position: relative;
    display: flex;
    align-items: center;
    width: 100%;
    height: 32px;
    overflow-y: hidden;
    border: 1px solid var(--selected-option-border-color);
    border-radius: 4px;
    transition: border-color 0.25s;
    background-color: var(--selected-option-bg-color);
    user-select: none;

    @include hover {
      cursor: pointer;
      border-color: color(secondary-gray-3);
    }
  }

  &__modal-dropdown {
    display: block;
  }

  &__dropdown {
    max-height: 244px;
    overflow: hidden;
    background-color: color('white');
    border-radius: 8px;
    outline: none;
    box-shadow: 0 0 16px 0 rgba(0, 0, 0, 0.08);
    user-select: none;
  }

  &__dropdown-inner {
    // @include scrollbar;
    max-height: 244px;
    overflow-y: auto;
  }

  &__items {
    margin: 0;
    padding: 8px;
    list-style: none;
  }

  &__item-content {
    display: flex;
    align-items: center;
    flex-direction: row;

    &--selected {
      font-weight: 600;
    }
  }

  &__item {
    @include fontSemi14;

    display: flex;
    align-items: center;
    width: 100%;
    box-sizing: border-box;
    padding: 7px;
    cursor: pointer;
    user-select: none;
    position: relative;
    border-radius: 4px;
    background-color: var(--option-bg-color);

    @include hover {
      background-color: color(secondary-gray-1);
      cursor: pointer;
    }

    & + & {
      margin-top: 4px;
    }
  }

  &__empty {
    padding: 16px 16px;
    color: color(secondary-gray-4);
  }

  &__active-label {
    @include fontSemi14;
    padding: 0 44px 0 8px;
    color: color(secondary-gray-4);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    width: 100%;

    &--searchable {
      position: absolute;
      top: 0;
      left: 16px;
      right: 44px;
      bottom: 0;
      pointer-events: none;
      line-height: 48px;
      padding: 0;
      width: auto;
    }

    &--selected-value {
      color: color(primary-black);
    }
  }

  &__arrow-icon {
    position: absolute;
    right: 16px;
    top: 50%;
    transform: translateY(-50%);
    color: var(--selected-option-text-color);
    transition: transform 0.35s;

    &--reverse {
      transform: translateY(-50%) rotate(180deg);
    }
  }

  &__relative {
    position: relative;
  }

  &__left-icon {
    margin-left: 8px;
    color: var(--selected-option-text-color)
  }

  &__item-icon {
    margin-right: 8px;
    color: var(--option-text-color)
  }
}
</style>
