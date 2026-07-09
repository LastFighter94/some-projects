<template>
  <div
    ref="wrapperDiv"
    :class="b({
      'is-focused': isActivated,
      disabled,
      'is-error': isErrorMessageShown,
      size,
    })"
  >
    <formLabel
      v-if="label"
      :class="b('label')"
      :label="label"
      :is-required="isRequired"
      :tooltip-text="tooltipText"
    />

    <div :class="b('relative')">
      <modalDropdown
        ref="dropdownRef"
        :width="modalDropdownWidth"
        placement="bottom"
        :class="b('modal-dropdown')"
        :auto-hide="false"
        :triggers="[]"
        @show="isActivated = true"
        @hide="isActivated = false"
      >
        <div
          ref="refInnerDiv"
          :class="b('inner')"
          :data-selenium-id="dataSeleniumId"
          :data-select-value="value"
          @click="onWrapperClick"
        >
          <div
            v-if="activeLabel"
            :class="b('active-label', { searchable, 'selected-value': isSelectedOption })"
            v-html="activeLabel"
          />

          <form
            v-if="searchable"
            :class="b('form')"
            autocomplete="off"
            @submit.prevent
          >
            <input
              ref="refInput"
              :class="b('input')"
              :placeholder="inputPlaceholder"
              :data-selenium-id="`select-search-${dataSeleniumId}`"
              v-model="filterText"
              autocomplete="off"
              type="text"
            >
          </form>

          <uiLoader
            v-if="isLoading || isAsyncLoading"
            :class="b('loader')"
            :size="24"
          />
          <ui-icon
            v-else-if="canClear && isSelectedOption && !disabled"
            name="cross"
            :class="b('cross-icon')"
            @click="clearValue"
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
            :style="{
              minWidth: dropdownWidth && `${dropdownWidth}px`,
            }"
          >
            <div
              :class="b('dropdown-inner')"
            >
              <template v-if="filteredFormSelectOptions.length">
                <utilityInfinityScroll
                  :listen-scroll="Boolean(asyncOptionsComposable)"
                  :is-loading="isAsyncLoading && !isContentMoreLoading"
                  :is-more-loading="isContentMoreLoading"
                  @scroll-end="onInfinityScrollEnd"
                >
                  <ul :class="b('items', { 'is-multiple': isMultiple })">
                    <li
                      v-if="isMultiple && !hideSelectAll"
                      :class="b('item', { 'select-all': true })"
                      @click="toggleSelectAll"
                    >
                      <div :class="b('item-content')">
                        <formCheckbox
                          :size="FormCheckboxSizes.small"
                          :class="b('checkbox')"
                          :data-selenium-id="`checkbox-select-all-${dataSeleniumId}`"
                          :value="isSelectAll"
                          @update:value="toggleSelectAll"
                        />
                        <span>
                          {{ $t('ui.select.selectAll') }}
                        </span>
                      </div>
                    </li>
                    <li
                      v-for="(option, index) in filteredFormSelectOptions"
                      :key="option.value as string || index"
                      :class="b('item')"
                      @click.stop="select(option)"
                      :data-selenium-id="`select-option-${dataSeleniumId}-${index}`"
                      :data-option-value="option.value"
                    >
                      <div :class="b('item-content', { selected: isSelectedFormSelectOption(option) })">
                        <formCheckbox
                          v-if="isMultiple"
                          :size="FormCheckboxSizes.small"
                          :class="b('checkbox')"
                          :value="isSelectedFormSelectOption(option)"
                          @update:value="select(option)"
                        />
                        <span
                          :style="{
                            color: option.textColor && `rgb(var(${option.textColor}))`,
                          }"
                        >
                          {{ option.label }}
                        </span>
                      </div>
                    </li>
                    <li
                      v-if="isMultiple"
                      :class="b('apply-button')"
                    >
                      <formButton
                        :size="FormButtonSizes.small"
                        block
                        @click.stop="applyFormSelectOptions"
                      >
                        {{ $t('ui.select.apply') }}
                      </formButton>
                    </li>
                  </ul>
                </utilityInfinityScroll>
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

    <formError v-if="isErrorMessageShown" :text="errorMessage" />
  </div>
</template>

<script setup lang="ts">
import { nextTick, PropType, computed, ref, onMounted, onBeforeUnmount, watch } from 'vue';
import { onClickOutside } from '@vueuse/core';
import cloneDeep from 'lodash/cloneDeep';
import { isEqual, isObject } from 'lodash';
import {
  FormSelectMultiValue,
  FormSelectOption,
  FormSelectValue,
  FormSelectEvent,
  UseAsyncDictionaryOptions,
  FormSelectOptionType,
  SelectValue,
  DictionaryParams,
  FormSelectSizes,
} from '@/components/form/select/model.ts';
import { useStyle } from '@/utils/style.ts';
import { COMPONENT_NAME } from '@/components/form/select/test-attributes.ts';
import { uiIcon } from '@/components/ui/icon';
import { formLabel } from '@/components/form/label';
import { formCheckbox } from '@/components/form/checkbox';
import { FormCheckboxSizes } from '@/components/form/checkbox/model.ts';
import { formButton } from '@/components/form/button';
import { FormButtonSizes } from '@/components/form/button/model.ts';
import { uiLoader } from '@/components/ui/loader';
import { formError } from '@/components/form/error';
import { modalDropdown } from '@/components/modal/dropdown';
import { translate } from '@/utils/i18n.ts';
import { utilityInfinityScroll } from '@/components/utility/infinity-scroll';
import { RuleItem } from '@/utils/validations';

const emit = defineEmits(Object.values(FormSelectEvent));

const props = defineProps({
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
    default: translate('ui.select.placeholder'),
  },
  /**
   * v-model:value
   */
  value: {
    type: [String, Number, Boolean, Array, Object] as PropType<FormSelectValue>,
    default: () => undefined,
  },
  /**
     * Массив опций
     */
  options: {
    type: Array as PropType<Array<FormSelectOption>>,
    default: () => [],
  },
  /**
   * Варианты размеров
   */
  size: {
    type: String as PropType<FormSelectSizes>,
    validator: (val: FormSelectSizes) => Object.values(FormSelectSizes).includes(val),
    default: FormSelectSizes.medium,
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
   * Возможность поиска
   */
  searchable: {
    type: Boolean,
    default: true,
  },
  /**
   * Возможность выбирать несколько значений
   */
  isMultiple: {
    type: Boolean,
    default: false,
  },
  /**
   * Идет загрузка
   */
  isLoading: {
    type: Boolean,
    default: false,
  },
  /**
   * Возможность очистить список
   */
  canClear: {
    type: Boolean,
    default: true,
  },
  /**
   * Список правил
   */
  rules: {
    type: Array as PropType<RuleItem>,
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
   * Ширина дропдауна
   */
  dropdownWidth: {
    type: Number,
    default: undefined,
  },
  /**
   * Асинхронная подгрузка и поиск опций с бекенда (передаем composable)
   */
  asyncOptionsComposable: {
    type: Function as PropType<UseAsyncDictionaryOptions>,
    default: null,
  },
  /**
   * Дополнительные параметры для ассинхронной погрузку
   */
  asyncComposableParams: {
    type: Object as PropType<DictionaryParams>,
    default: null,
  },
  /**
   * Исключить некоторые options в списке селекта (передаем массив значений)
   */
  excludeValues: {
    type: Array as PropType<Array<SelectValue>>,
    default: () => [],
  },
  /**
   * Атрибут для e2e тестов
   */
  dataSeleniumId: {
    type: String,
    default: '',
    required: false,
  },
  hideSelectAll: {
    type: Boolean,
    default: false,
    required: false,
  },
});

const { b } = useStyle(COMPONENT_NAME);

const localValue = ref<FormSelectValue>(props.value);

watch(() => props.value, (newValue) => {
  localValue.value = newValue;

  if (props.isMultiple && Array.isArray(newValue)) {
    multiLocalValue.value = cloneDeep(newValue);
  }
});

const isActivated = ref(false);

const isErrorMessageShown = computed((): boolean => Boolean(props.errorMessage));

const wrapperDiv = ref<HTMLDivElement | null>(null);

const modalPopperContent = ref<HTMLDivElement | null>(null);

const refInput = ref<HTMLInputElement | null>(null);

const dropdownRef = ref<InstanceType<typeof modalDropdown> | null>(null);

const filterText = ref('');

const isRequired = computed((): boolean => {
  if (!Array.isArray(props.rules)) {
    return false;
  }

  return props.rules.includes('required');
});

const isSelectedOption = computed<boolean>(() => {
  if (props.isMultiple && Array.isArray(props.value)) {
    return Boolean(props.value.length);
  }

  return Boolean((selectOptions.value || []).find((option) => isEqualValue(option.value, props.value)));
});

const multiLocalValue = ref<FormSelectMultiValue>(props.isMultiple ? (cloneDeep(props.value) as FormSelectMultiValue) : []);

const activeLabel = computed(() => {
  if (isActivated.value && props.searchable) {
    return '';
  }

  if (isSelectedOption.value) {
    if (props.isMultiple) {
      const values = Array.isArray(props.value) ? [...props.value as FormSelectMultiValue] : [];

      return values.reduce((acc: Array<string>, value) => {
        const option = selectOptions.value.find((option) => isEqualValue(option.value, value));
        if (option) {
          acc.push(getActiveLabelHtml(option));
        }

        return acc;
      }, [] as Array<string>).join(', ');
    }

    const option = (selectOptions.value || []).find((option) => {
      return isEqualValue(option.value, props.value);
    });

    return option ? getActiveLabelHtml(option) : '';
  }

  if (!props.searchable) {
    return props.placeholder;
  }

  return '';
});

const inputPlaceholder = computed(() => {
  if (props.searchable) {
    if (!isSelectedOption.value || (isSelectedOption.value && isActivated.value)) {
      return isActivated.value ? translate('ui.select.search') : props.placeholder;
    }

    return '';
  }

  return props.placeholder;
});

const filteredFormSelectOptions = computed(() => {
  // подключили асинхронные опции
  if (asyncComposable) {
    return asyncComposable.asyncOptions.value;
  }

  if (!props.searchable) {
    return props.options;
  }

  const search = filterText.value.toLowerCase();

  return props.options
    .filter((option) => !props.excludeValues.includes(option.value))
    .filter((option) => {
      const label = String(option.label).toLowerCase();
      return label.includes(search);
    });
});

const modalDropdownWidth = computed(() => {
  if (props.dropdownWidth && props.dropdownWidth > innerWidth.value) {
    return `${props.dropdownWidth}px`;
  }

  return `${innerWidth.value}px`;
});

const isSelectAll = computed(() => {
  return multiLocalValue.value.length === filteredFormSelectOptions.value.length;
});

function isEqualValue(value1: any, value2: any) {
  if (isObject(value1) && isObject(value2)) {
    return isEqual(value1, value2);
  }

  return value1 === value2;
}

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
    return `<span style="color: rgb(var(${option.textColor}))">${option.label}</span>`;
  }

  return option.label;
}

function onWrapperClick(): void {
  if (props.searchable) {
    activate();
  } else {
    toggle();
  }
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

function deactivate(syncLocalValue = true): void {
  if (!isActivated.value) {
    return;
  }

  if (dropdownRef.value) {
    dropdownRef.value.close();
  }

  // isActivated.value = false;
  filterText.value = '';

  if (props.isMultiple && syncLocalValue) {
    multiLocalValue.value = Array.isArray(props.value) ? [...props.value] : [];
  }

  nextTick(() => {
    emit(FormSelectEvent.blur);
  });
}

function select(option: FormSelectOption) {
  if (props.isMultiple) {
    let index;

    if (isObject(option.value)) {
      index = multiLocalValue.value.findIndex((item) => isEqualValue(item, option.value));
    } else {
      index = multiLocalValue.value.indexOf(option.value);
    }

    multiLocalValue.value = [...multiLocalValue.value];

    if (index >= 0) {
      multiLocalValue.value.splice(index, 1);
    } else {
      multiLocalValue.value.push(option.value);
    }

    // вернем фокус обратно в поле поиска селекта
    if (refInput.value) {
      refInput.value.focus();
    }
    return;
  }

  deactivate();
  emitUpdateValue(option.value);
  emitSelectOptions(option);
}

function isSelectedFormSelectOption(option: FormSelectOption) {
  if (props.isMultiple) {
    return multiLocalValue.value.some((item) => isEqualValue(item, option.value));
  }

  return isEqualValue(option.value, props.value);
}

function toggleSelectAll() {
  if (!isSelectAll.value) {
    multiLocalValue.value = filteredFormSelectOptions.value.map((option) => option.value);
  } else {
    multiLocalValue.value = [];
  }

  // вернем фокус обратно в поле поиска селекта
  if (refInput.value) {
    refInput.value.focus();
  }
}

function applyFormSelectOptions() {
  emitUpdateValue(multiLocalValue.value);
  deactivate(false);

  // подключили асинхронные опции
  // eslint-disable-next-line
  let options = props.options;
  if (asyncComposable) {
    options = asyncComposable.asyncOptions.value;
  }

  // получим общий список
  const items = options.filter((item) => multiLocalValue.value.includes(item.value));
  emitSelectOptions(items);
}

function clearValue(e: Event) {
  e.stopPropagation();

  if (props.isMultiple) {
    multiLocalValue.value = [];
    emitUpdateValue([]);
    emitSelectOptions([]);
    deactivate(false);
    return;
  }

  emitUpdateValue('');
  emitSelectOptions(null);
  deactivate(false);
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

// асинхронная подгрузка options
const asyncComposable = props.asyncOptionsComposable ? props.asyncOptionsComposable(localValue, filterText, props.excludeValues, props.asyncComposableParams) : null;
const isContentMoreLoading = ref(false);
const isAsyncLoading = computed(() => {
  return asyncComposable ? asyncComposable.isAsyncLoading.value : false;
});
const selectOptions = computed(() => {
  return asyncComposable ? asyncComposable.asyncOptions.value : props.options;
});

watch(() => props.excludeValues, () => {
  if (asyncComposable && typeof asyncComposable.setExcludeValues === 'function') {
    asyncComposable.setExcludeValues(props.excludeValues);
  }
});

async function onInfinityScrollEnd() {
  // подключили асинхронные опции - запросим след данные
  if (asyncComposable) {
    isContentMoreLoading.value = true;
    await asyncComposable.asyncFetchData();
    isContentMoreLoading.value = false;
  }
}
</script>

<style scoped lang="scss">
$block: "form-select";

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

  &--is-error {
    .#{$block} {
      &__inner {
        border-color: color(secondary-red);

        @include hover {
          border-color: color(secondary-red);
        }
      }
    }
  }

  &--size--small {
    .#{$block} {
      &__inner {
        height: 30px;
      }

      &__input {
        @include font12;
      }

      &__active-label {
        @include font12;

        &--searchable {
          line-height: 32px;
          left: 8px;
          right: 64px;
        }
      }
    }
  }

  &--size--medium {
    .#{$block} {
      &__inner {
        height: 46px;
      }

      &__input {
        @include font16;
      }

      &__active-label {
        @include font16;

        &--searchable {
          line-height: 48px;
          left: 16px;
          right: 64px;
        }
      }
    }
  }

  &__inner {
    position: relative;
    display: flex;
    align-items: center;
    width: 100%;
    overflow-y: hidden;
    border: 1px solid color(secondary-gray-2);
    border-radius: 8px;
    transition: border-color 0.25s;
    background-color: color('white');
    user-select: none;

    @include hover {
      cursor: pointer;
      border-color: color(secondary-gray-3);
    }
  }

  &__label {
    margin-bottom: 4px;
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
    @include scrollbar;
    max-height: 244px;
    overflow-y: auto;
  }

  &__items {
    margin: 0;
    padding: 12px calc(12px - var(--scroll-width)) 12px 12px;
    list-style: none;

    &--is-multiple {
      padding-bottom: 60px;
    }
  }

  &__item-content {
    display: flex;
    align-items: center;
    flex-direction: row;

    &--selected {
      font-weight: 600;
    }
  }

  &__checkbox {
    margin-right: 12px;
  }

  &__item-label {
    color: var(--textColor);
  }

  &__item {
    @include font16;

    display: flex;
    align-items: center;
    width: 100%;
    box-sizing: border-box;
    padding: 8px;
    cursor: pointer;
    user-select: none;
    position: relative;
    border-radius: 4px;

    @include hover {
      background-color: color(secondary-gray-1);
      cursor: pointer;
    }

    &.is-preselected {
      background-color: #181716;
    }

    &--select-all {
      border-bottom: 1px solid color(secondary-gray-2);
      border-radius: 0;
      cursor: pointer;
      margin-top: 0;

      @include hover {
        background-color: transparent;
      }
    }

    & + & {
      margin-top: 8px;
    }
  }

  &__active-icon {
    position: absolute;
    right: 10px;
  }

  &__empty {
    padding: 16px 16px;
    color: color(secondary-gray-4);
  }

  &__active-label {
    padding: 0 44px 0 16px;
    color: color(secondary-gray-4);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    width: 100%;

    &--searchable {
      position: absolute;
      top: 0;
      bottom: 0;
      pointer-events: none;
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
    color: color(secondary-gray-4);
    transition: transform 0.35s;

    &--reverse {
      transform: translateY(-50%) rotate(180deg);
    }
  }

  &__cross-icon {
    position: absolute;
    right: 42px;
    top: 50%;
    transform: translateY(-50%);
    color: color(secondary-gray-4);
    transition: color 0.25s;
    cursor: pointer;

    @include hover {
      color: color(primary-black);
    }
  }

  &__loader {
    position: absolute;
    right: 42px;
    top: 50%;
    transform: translateY(-50%);
    color: color(secondary-gray-4);
  }

  &__input {
    border: 0;
    background-color: transparent;
    height: 48px;
    width: 100%;
    box-shadow: none;
    font-family: inherit;
    box-sizing: border-box;
    padding: 0 70px 0 16px;

    &:focus {
      outline: none;
    }

    &::-webkit-outer-spin-button,
    &::-webkit-inner-spin-button {
      -webkit-appearance: none;
      margin: 0;
    }

    &:placeholder-shown {
      text-overflow: ellipsis;
    }

    &[type=number] {
      -moz-appearance: textfield;
    }
  }

  &__apply-button {
    position: fixed;
    left: 12px;
    right: 12px;
    bottom: 7px;
  }

  &__form {
    width: 100%;
  }

  &__relative {
    position: relative;
  }
}
</style>
