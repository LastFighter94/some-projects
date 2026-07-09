<template>
  <div :class="b()" @click.stop>
    <form :autocomplete="autocomplete" :class="b('input-form')">
      <FormInput
        :class="b('search-input')"
        :value="modelValue"
        :search="isDefaultTheme"
        :placeholder="placeholder || getPlaceholder"
        :label="label"
        :is-flat-bottom="isShowSuggestions"
        :is-flat-right="isGzTheme"
        :default-font-size="defaultFontSize"
        :label-color="labelColor"
        :is-error="Boolean(errorMessage)"
        :autocomplete="autocomplete"
        @update:value="onChangeValue"
        @focus="inFocus = true"
      />
      <div v-if="isShowSuggestions" :class="b('suggestions')">
        <div
          v-for="(item, index) in formSuggestions"
          :key="item.value"
          :class="b('suggestion-item', { active: activeItemIndex === index })"
          @click.stop="onItemClicked(item)"
        >
          <span v-html="item.hintValue" />
        </div>
      </div>
    </form>

    <div v-if="isGzTheme && !hideIcon" :class="b('search')">
      <UiIcon
        :name="IconName.MAP_SEARCH"
        width="24"
        height="24"
        :class="b('search-icon')"
      />
    </div>

    <FormError v-if="errorMessage" :text="errorMessage" />
  </div>
</template>

<script setup lang="ts">
import { useDaData } from 'vue-dadata-3';
import {
  computed,
  nextTick,
  onBeforeUnmount,
  onMounted,
  ref,
  watch,
} from 'vue';
import { useRuntimeConfig } from 'nuxt/app';
import { DaDataSuggestionAnyType } from 'vue-dadata-3/dist/types';
import { FormInput } from '@/shared/ui/form/input';
import { AddressSearchEvents } from './model';
import { useStyle } from '@/shared/lib/style';
import { IconName, UiIcon } from '@/shared/ui/icon';
import { FormError } from '@/shared/ui/form/error';

const emit = defineEmits([
  ...Object.values(AddressSearchEvents),
  'update:modelValue',
]);

const props = defineProps({
  modelValue: {
    type: String,
    default: '',
  },
  type: {
    type: String,
    default: 'address',
  },
  hideIcon: {
    type: Boolean,
    default: false,
  },
  placeholder: {
    type: String,
    default: () => null,
  },
  label: {
    type: String,
    default: () => '',
  },
  /**
   * размера шрифта 16px
   */
  defaultFontSize: {
    type: Boolean,
    default: false,
  },
  labelColor: {
    type: String,
    default: '',
  },
  /**
   * Текст показывает если error равно true, показывает в чем заключается ошибка
   */
  errorMessage: {
    type: String,
    default: '',
  },
  /**
   * Уточняющие данные для запроса в dadata
   * дадата автоматом этот проп берет и прокидывает в запрос
   */
  locations: {
    type: Object,
    default: () => ({
      locations: [{ region: 'Москва' }],
    }),
  },
  autocomplete: {
    type: String,
  },
  addressFromMap: {
    type: String,
    default: '',
  },
});

const { b } = useStyle('address-search-input');

const {
  public: { isDefaultTheme, isGzTheme },
} = useRuntimeConfig();

const inFocus = ref(false);

const dadata = useDaData();
const activeItemIndex = ref<number | null>(null);

const suggestions = computed(() => {
  return dadata.suggestions.value;
});

const formSuggestions = computed(() => {
  const items = [...(suggestions.value || [])] as (DaDataSuggestionAnyType & {
    hintValue: string;
  })[];
  const query = String(dadata.localValue.value);

  items.forEach((item) => {
    item.hintValue = boldMatchCharacters(item.value, query);
  });

  return items;
});

const isShowSuggestions = computed(() => {
  return Boolean(
    dadata.suggestions.value.length && inFocus.value && props.modelValue,
  );
});

const getPlaceholder = computed(() => {
  const pl = isDefaultTheme
    ? 'Поиск по адресу или станции метро...'
    : 'Поиск аптек';

  if (!props.placeholder && props.label) {
    return '';
  }

  return pl;
});

onMounted(() => {
  window.addEventListener('click', onWindowClick);
});

onBeforeUnmount(() => {
  window.addEventListener('click', onWindowClick);
});

function onWindowClick() {
  inFocus.value = false;
}

function onChangeValue(value: string) {
  emit(AddressSearchEvents.updateModelValue, value);
  dadata.localValue.value = value;
  nextTick(() => {
    dadata.search();
  });
}

function onItemClicked(item: DaDataSuggestionAnyType) {
  emit(AddressSearchEvents.updateModelValue, item.value);
  emit(AddressSearchEvents.selectAddress, item);
  inFocus.value = false;
}

function listenKeyEvents() {
  document.addEventListener('keydown', onKeyDown);
}

function unlistenKeyEvents() {
  activeItemIndex.value = null;
  document.removeEventListener('keydown', onKeyDown);
}

function onKeyDown(e: KeyboardEvent) {
  const lengthItems = suggestions.value.length;

  // нет подсказок
  if (!lengthItems) {
    return;
  }

  const keyCode = e.keyCode as number;

  // eslint-disable-next-line no-bitwise
  if (!~[38, 40, 13].indexOf(keyCode)) {
    return;
  }

  e.stopPropagation();
  e.preventDefault();

  // up
  if (keyCode === 38) {
    if (activeItemIndex.value === null) {
      activeItemIndex.value = lengthItems - 1;
    } else {
      activeItemIndex.value =
        activeItemIndex.value - 1 >= 0
          ? activeItemIndex.value - 1
          : lengthItems - 1;
    }
  }

  // down
  if (keyCode === 40) {
    if (activeItemIndex.value === null) {
      activeItemIndex.value = 0;
    } else {
      activeItemIndex.value =
        activeItemIndex.value + 1 <= lengthItems - 1
          ? activeItemIndex.value + 1
          : 0;
    }
  }

  // enter
  const activeItem = suggestions.value[activeItemIndex.value as number];

  if (keyCode === 13 && activeItem) {
    onItemClicked(activeItem);
  }
}

function boldMatchCharacters(sentence = '', characters = '') {
  const regEx = new RegExp(characters, 'gi');
  return sentence.replace(regEx, '<strong>$&</strong>');
}

watch(inFocus, (val) => {
  if (val) {
    listenKeyEvents();
  } else {
    unlistenKeyEvents();
  }
});

watch(
  () => props.addressFromMap,
  () => {
    if (props.addressFromMap) {
      onChangeValue(props.addressFromMap);
      inFocus.value = true;
    }
  },
);
</script>

<style scoped lang="scss">
$block: address-search-input;

.#{$block} {
  width: 100%;
  position: relative;
  z-index: 20;

  &__suggestions {
    @include scrollbar;

    position: absolute;
    max-height: 200px;
    top: calc(100% - 1px);
    left: 0;
    right: 0;
    background-color: white;
    border: 1px solid color(primary);
    border-top-width: 0;
    padding: 5px 0;
  }

  &__suggestion-item {
    @include fontRegular;
    padding: 6px 12px;

    @include hover {
      cursor: pointer;
      background-color: color(grey-silver, 0.2);
    }

    &--active {
      background-color: color(grey-silver, 0.2);
    }
  }

  &__search {
    position: absolute;
    top: 0;
    right: 0;
    width: 38px;
    height: 38px;
    border-radius: 0 4px 4px 0;
    display: flex;
    align-items: center;
    justify-content: center;
    background: color(primary);
    cursor: pointer;

    @include tablet {
      width: 44px;
      height: 44px;
    }
  }

  &__search-icon {
    color: color(white-light);
  }

  &__input-form {
    position: relative;
  }
}
</style>
