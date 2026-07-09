<template>
  <div
    ref="wrapperDiv"
    :class="
      b(
        {
          'is-focused': isActivated,
          disabled,
          'is-error': isErrorMessageShown,
        },
        true,
      )
    "
  >
    <div :class="b('relative')">
      <h2 v-if="title" :class="b('title', { required })">
        {{ title }}
      </h2>
      <ModalDropdown
        ref="dropdownRef"
        :width="ModalDropdownWidth"
        placement="bottom-start"
        :class="b('catalog-accordion')"
        :auto-hide="false"
        :offset-cross="view === FormSelectView.clean ? -14 : 0"
        :triggers="[]"
        @show="isActivated = true"
        @hide="isActivated = false"
      >
        <div
          ref="refInnerDiv"
          :class="b('inner', { size, round: roundBorder, view }, true)"
          @click="onWrapperClick"
        >
          <div
            v-if="activeLabel"
            :class="
              b('active-label', {
                searchable,
                view,
                'selected-value': isSelectedOption,
              })
            "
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
              v-model="filterText"
              :class="b('input')"
              :placeholder="inputPlaceholder"
              autocomplete="off"
              type="text"
            />
          </form>

          <UiSpinLoader
            v-if="isLoading || isAsyncLoading"
            :class="b('loader')"
            width="24"
            height="24"
          />
          <UiIcon
            v-else-if="canClear && isSelectedOption && !disabled"
            :name="IconName.CROSS"
            width="18"
            height="18"
            :class="b('cross-icon')"
            @click="clearValue"
          />
          <UiIcon
            :name="
              view === FormSelectView.clean
                ? IconName.SORT
                : IconName.ARROW_DOWN
            "
            width="24"
            height="24"
            :class="
              b('arrow-icon', {
                reverse: isActivated,
                view,
                'selected-value': isSelectedOption,
              })
            "
          />
        </div>
        <template #popper>
          <div
            ref="modalPopperContent"
            :class="b('accordion')"
            :style="{
              minWidth: dropdownWidth && `${dropdownWidth}px`,
            }"
          >
            <div :class="b('dropdown-inner')">
              <template v-if="filteredFormSelectOptions.length">
                <UtilityInfinityScroll
                  :listen-scroll="Boolean(asyncOptionsComposable)"
                  :is-loading="isAsyncLoading && !isContentMoreLoading"
                  :is-more-loading="isContentMoreLoading"
                  @scroll-end="onInfinityScrollEnd"
                >
                  <ul :class="b('items', { 'is-multiple': isMultiple })">
                    <li
                      v-if="isMultiple"
                      :class="b('item', { 'select-all': true })"
                      @click="toggleSelectAll"
                    >
                      <div :class="b('item-content')">
                        <FormCheckbox
                          :class="b('checkbox')"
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
                      :key="(option.value as string) || index"
                      :class="b('item')"
                      @click.stop="select(option)"
                    >
                      <div
                        :class="
                          b('item-content', {
                            selected: isSelectedFormSelectOption(option),
                          })
                        "
                      >
                        <FormCheckbox
                          v-if="isMultiple"
                          :class="b('checkbox')"
                          :value="isSelectedFormSelectOption(option)"
                          @update:value="select(option)"
                        />
                        <slot name="item" :option="option">
                          <span
                            :style="{
                              color:
                                option.textColor &&
                                `rgb(var(${option.textColor}))`,
                            }"
                          >
                            {{ option.label }}
                          </span>
                        </slot>
                      </div>
                    </li>
                    <li v-if="isMultiple" :class="b('apply-button')">
                      <FormButton
                        :size="ButtonSize.SMALL"
                        block
                        :disabled="!multiLocalValue.length"
                        @click.stop="applyFormSelectOptions"
                      >
                        {{ $t('ui.select.apply') }}
                      </FormButton>
                    </li>
                  </ul>
                </UtilityInfinityScroll>
              </template>

              <div v-else :class="b('empty')">
                <slot name="empty">
                  {{ $t('ui.select.emptyList') }}
                </slot>
              </div>
            </div>
          </div>
        </template>
      </ModalDropdown>
    </div>

    <FormError v-if="isErrorMessageShown" :text="errorMessage" />
  </div>
</template>

<script setup lang="ts">
import {
  computed,
  nextTick,
  onBeforeUnmount,
  onMounted,
  PropType,
  ref,
  watch,
} from 'vue';
import { onClickOutside } from '@vueuse/core';
import cloneDeep from 'lodash/cloneDeep';
import {
  FormSelectEvent,
  FormSelectMultiValue,
  FormSelectOption,
  FormSelectOptionType,
  FormSelectSize,
  FormSelectValue,
  FormSelectView,
  UseAsyncDictionaryOptions,
} from '@/shared/ui/form/select/model.ts';
import { useStyle } from '@/shared/lib/style.ts';
import { IconName, UiIcon } from '@/shared/ui/icon';
import { FormCheckbox } from '@/shared/ui/form/checkbox';
import { ButtonSize, FormButton } from '@/shared/ui/form/button';
import { UiSpinLoader } from '@/shared/ui/spin-loader';
import { FormError } from '@/shared/ui/form/error';
import { ModalDropdown } from '@/shared/ui/modal/dropdown';
// import { translate } from '@/utils/i18n.ts';
import { UtilityInfinityScroll } from '@/shared/ui/utility/infinity-scroll';

const emit = defineEmits(Object.values(FormSelectEvent));

const props = defineProps({
  /**
   * required
   */
  required: {
    type: Boolean,
    default: false,
  },
  /**
   * title
   */
  title: {
    type: String,
    default: '',
  },
  /**
   * Плейсхолдер
   */
  placeholder: {
    type: String,
    default: '',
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
   * Сообщение об ошибке
   */
  errorMessage: {
    type: String as PropType<string | Ref<string>>,
    default: '',
  },
  /**
   * Размер селекта
   */
  size: {
    type: String as PropType<FormSelectSize>,
    default: FormSelectSize.medium,
  },
  view: {
    type: String as PropType<FormSelectView>,
    default: FormSelectView.primary,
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
    default: false,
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
    default: false,
  },
  /**
   * Ширина дропдауна
   */
  dropdownWidth: {
    type: Number,
    default: undefined,
  },
  /**
   * Закруглить бордер
   */
  roundBorder: {
    type: Boolean,
    default: false,
  },
  /**
   * Асинхронная подгрузка и поиск опций с бекенда (передаем composable)
   */
  asyncOptionsComposable: {
    type: Function as PropType<UseAsyncDictionaryOptions>,
    default: null,
  },
  /**
   * Изменение рендеринга выбранного варианта из выпадающего списка
   */
  customActiveLabelHtml: {
    type: Function as PropType<(option: FormSelectOption) => string>,
    default: null,
  },
});

const { b } = useStyle('form-select');

const localValue = ref<FormSelectValue>(props.value);

watch(
  () => props.value,
  (newValue) => {
    localValue.value = newValue;

    if (props.isMultiple && Array.isArray(newValue)) {
      multiLocalValue.value = cloneDeep(newValue);
    }
  },
);

const isActivated = ref(false);

watch(isActivated, () => {
  lazyUpdateWidth();
});

const isErrorMessageShown = computed((): boolean =>
  Boolean(props.errorMessage),
);

const wrapperDiv = ref<HTMLDivElement | null>(null);

const modalPopperContent = ref<HTMLDivElement | null>(null);

const refInput = ref<HTMLInputElement | null>(null);

const dropdownRef = ref<InstanceType<typeof ModalDropdown> | null>(null);

const filterText = ref('');

const isSelectedOption = computed<boolean>(() => {
  if (props.isMultiple && Array.isArray(props.value)) {
    return Boolean(props.value.length);
  }

  return Boolean(
    (selectOptions.value || []).find((option) => option.value === props.value),
  );
});

const multiLocalValue = ref<FormSelectMultiValue>(
  props.isMultiple ? (cloneDeep(props.value) as FormSelectMultiValue) : [],
);

const isSelectAll = ref(false);

const activeLabel = computed(() => {
  if (isActivated.value && props.searchable) {
    return '';
  }

  if (isSelectedOption.value) {
    if (props.isMultiple) {
      const values = Array.isArray(props.value)
        ? [...(props.value as FormSelectMultiValue)]
        : [];

      return values
        .reduce((acc, value) => {
          const option = selectOptions.value.find(
            (option) => option.value === value,
          );

          if (option) {
            acc.push(getActiveLabelHtml(option));
          }

          return acc;
        }, [] as Array<string>)
        .join(', ');
    }

    const option = (selectOptions.value || []).find(
      (option) => option.value === props.value,
    );

    return option ? getActiveLabelHtml(option) : '';
  }

  if (!props.searchable) {
    return props.placeholder;
  }

  return '';
});

const inputPlaceholder = computed(() => {
  if (props.searchable) {
    if (
      !isSelectedOption.value ||
      (isSelectedOption.value && isActivated.value)
    ) {
      return isActivated.value ? 'Поиск' : props.placeholder;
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

  return props.options.filter((option) => {
    const label = String(option.label).toLowerCase();
    return label.includes(search);
  });
});

const ModalDropdownWidth = computed(() => {
  if (props.dropdownWidth && props.dropdownWidth > innerWidth.value) {
    return `${props.dropdownWidth}px`;
  }

  return `${innerWidth.value}px`;
});

onMounted(async () => {
  window.addEventListener('resize', lazyUpdateWidth);
  lazyUpdateWidth();

  nextTick(() => {
    lazyUpdateWidth();
  });
});

onBeforeUnmount(() => {
  window.removeEventListener('resize', lazyUpdateWidth);
});

onClickOutside(
  wrapperDiv,
  () => {
    deactivate();
  },
  { ignore: [modalPopperContent] },
);

function getActiveLabelHtml(option: FormSelectOption) {
  if (props.customActiveLabelHtml) {
    return props.customActiveLabelHtml(option);
  }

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
    const index = multiLocalValue.value.indexOf(option.value);
    multiLocalValue.value = [...multiLocalValue.value];

    if (index >= 0) {
      multiLocalValue.value.splice(index, 1);
    } else {
      multiLocalValue.value.push(option.value);
    }

    isSelectAll.value =
      multiLocalValue.value.length === selectOptions.value.length;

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
    return multiLocalValue.value.includes(option.value);
  }

  return option.value === props.value;
}

function toggleSelectAll() {
  isSelectAll.value = !isSelectAll.value;

  if (!isSelectAll.value) {
    multiLocalValue.value = [];
  } else {
    multiLocalValue.value = selectOptions.value.map((option) => option.value);
  }

  // вернем фокус обратно в поле поиска селекта
  if (refInput.value) {
    refInput.value.focus();
  }
}

function applyFormSelectOptions() {
  emitUpdateValue(multiLocalValue.value);
  deactivate(false);

  // получим общий список
  const items = props.options.filter((item) =>
    multiLocalValue.value.includes(item.value),
  );
  emitSelectOptions(items);
}

function clearValue(e: Event) {
  e.stopPropagation();

  if (props.isMultiple) {
    multiLocalValue.value = [];
    isSelectAll.value = false;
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
const asyncComposable = props.asyncOptionsComposable
  ? props.asyncOptionsComposable(localValue, filterText)
  : null;
const isContentMoreLoading = ref(false);
const isAsyncLoading = computed(() => {
  return asyncComposable ? asyncComposable.isAsyncLoading.value : false;
});
const selectOptions = computed(() => {
  return asyncComposable ? asyncComposable.asyncOptions.value : props.options;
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
$block: 'form-select';

.#{$block} {
  position: relative;
  display: block;
  width: 100%;

  &__title {
    @include fontCapture;
    margin-bottom: 5px;
    color: color(mine-shaft);

    @include tablet {
      @include fontRegular;
    }
  }

  &__title--required {
    &:after {
      content: '*';
      margin-left: 4px;
      color: color(lava);
    }
  }

  &--disabled {
    pointer-events: none;

    .#{$block} {
      &__inner {
        border-color: color(grey-dark-silver);
        background-color: color(grey-concrete);
      }

      &__active-label {
        color: color(mine-shaft, 0.7);
      }

      &__arrow-icon {
        color: color(grey-dim);
      }
    }
  }

  &--is-focused {
    .#{$block} {
      &__inner {
        border-color: color(primary-hover);

        @include hover {
          border-color: color(primary-hover);
        }
      }
    }
  }

  &--is-error {
    .#{$block} {
      &__inner {
        border-color: color(lava);

        @include hover {
          border-color: color(lava);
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
    border: 1px solid color(grey-dark-silver);
    border-radius: 4px;
    transition: border-color 0.25s;
    background-color: color(white-light);
    user-select: none;

    &--round {
      border-radius: 200px;
    }

    &--theme--366 {
      &.#{$block} {
        &__inner {
          &--size {
            &--small {
              height: 32px;
            }

            &--medium {
              height: 40px;
            }
          }
        }
      }
    }

    &--theme--gz {
      &.#{$block} {
        &__inner {
          &--size {
            &--small {
              height: 37px;
            }

            &--medium {
              height: 50px;
            }
          }
        }
      }
    }

    @include hover {
      cursor: pointer;
      border-color: color(primary);
    }

    &--view--clean {
      border: none;
      padding: 0;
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
    background-color: color(white-light);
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
    padding: 0;
    list-style: none;

    &--is-multiple {
      padding-bottom: 60px;
    }
  }

  &__item-content {
    display: flex;
    align-items: center;
    flex-direction: row;
    width: 100%;

    &--selected {
      color: color(primary);
    }
  }

  &__checkbox {
    margin-right: 12px;
  }

  &__item-label {
    color: var(--textColor);
  }

  &__item {
    @include fontRegular;

    display: flex;
    align-items: center;
    width: 100%;
    box-sizing: border-box;
    padding: 12px 10px 12px 16px;
    cursor: pointer;
    user-select: none;
    position: relative;
    border-radius: 4px;

    @include hover {
      background-color: color(grey-wild-sand, 0.2);
      color: color(primary);
      cursor: pointer;
    }

    &.is-preselected {
      background-color: #181716;
    }

    &--select-all {
      border-bottom: 1px solid color(grey-whisper);
      border-radius: 0;
      cursor: pointer;
      margin-top: 0;

      @include hover {
        background-color: transparent;
      }
    }
  }

  &__active-icon {
    position: absolute;
    right: 10px;
  }

  &__empty {
    padding: 16px 16px;
    color: color(grey-dim);
  }

  &__active-label {
    @include fontRegular;

    padding: 0 44px 0 16px;
    color: color(grey-dim);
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
      padding: 0;
      width: auto;
      display: flex;
      align-items: center;
    }

    &--selected-value {
      color: color(primary);
    }

    &--view--clean {
      padding: 0;
      width: auto;
    }
  }

  &__arrow-icon {
    position: absolute;
    right: 8px;
    top: 50%;
    transform: translateY(-50%);
    color: color(secondary-gray-4);
    transition: transform 0.35s;

    &--reverse {
      transform: translateY(-50%) rotate(180deg);
    }

    &--view--clean {
      position: static;
      transform: none !important;
      display: block;

      &.#{$block} {
        &__arrow-icon--selected-value {
          color: color(primary);
        }
      }
    }
  }

  &__cross-icon {
    position: absolute;
    right: 32px;
    top: 50%;
    transform: translateY(-50%);
    color: color(secondary-gray-4);
    transition: color 0.25s;
    cursor: pointer;

    @include hover {
      color: color(mine-shaft);
    }
  }

  &__loader {
    position: absolute;
    right: 32px;
    top: 50%;
    transform: translateY(-50%);
    color: color(primary);
  }

  &__input {
    @include fontRegular;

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

    &[type='number'] {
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
