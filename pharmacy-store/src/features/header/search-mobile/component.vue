<template>
  <div :class="b(true)">
    <div :class="b('search-inner')">
      <UiIcon
        :name="IconName.SEARCH_CATALOG_MOBILE"
        width="24"
        height="24"
        :class="b('search-icon')"
      />
      <input
        ref="search"
        v-model="modelValue"
        type="text"
        name="search"
        autocomplete="off"
        :placeholder="$t('header.search')"
        :class="b('search-input')"
        enterkeyhint="done"
        @input="onSearchInput"
        @keydown.enter="
          onSearch(
            getRoutePath(modelValue, SuggestRouteTypes.SEARCH),
            modelValue,
          )
        "
      />
      <UiIcon
        v-if="!isDefaultTheme"
        :name="IconName.CLOSE"
        width="14"
        height="14"
        :class="b('search-close')"
        @click="close"
      />
      <p v-else :class="b('search-cancel')" @click="close">Отменитъ</p>
    </div>

    <div v-if="historyItems.length && !modelValue" :class="b('wrapper')">
      <div v-if="!isDefaultTheme" :class="b('history-header')">
        <div :class="b('history-title')">История поиска</div>
        <div :class="b('history-clear')" @click="clearHistory">Очистить</div>
      </div>

      <div :class="b('history-items')">
        <div
          v-for="(item, i) in historyItems"
          :key="item.name"
          :class="b('history-item')"
          @click="onSearch(item.path, item.name)"
        >
          <UiIcon
            v-if="!isDefaultTheme"
            :class="b('history-item-icon')"
            :name="IconName.HISTORY_CLOCK"
            width="18"
            height="18"
          />
          <div :class="b('history-item-title')">{{ item.name }}</div>
          <div
            v-if="!isDefaultTheme"
            :class="b('history-item-delete')"
            @click.stop="deleteHistoryItemByIndex(i)"
          >
            Удалить
          </div>
        </div>
      </div>
    </div>

    <div v-if="suggestItems && modelValue.length >= 3" :class="b('wrapper')">
      <div
        v-for="(searchItem, index) in suggestItems.suggestions"
        :key="index"
        :class="b('wrapper-row')"
        @click="
          onSearch(
            getRoutePath(searchItem, SuggestRouteTypes.SEARCH),
            searchItem,
          )
        "
      >
        <UiIcon
          v-if="!isDefaultTheme"
          :name="IconName.SEARCH_CATALOG_MOBILE"
          width="24"
          height="24"
          :class="b('wrapper-search-icon')"
        />
        <p :class="b('wrapper-row-text')">{{ searchItem }}</p>
      </div>
      <template v-if="suggestItems.categories?.length">
        <p v-if="isDefaultTheme" :class="b('wrapper-categories-title')">
          Категории
        </p>
        <div
          v-for="(category, index) in suggestItems.categories"
          :key="index"
          :class="b('wrapper-row')"
          @click="
            onSearch(
              getRoutePath(category.url, SuggestRouteTypes.CATEGORY),
              category.name,
            )
          "
        >
          <p :class="b('wrapper-categories-text')">{{ category.name }}</p>
        </div>
      </template>
      <div v-if="suggestItems.categories?.length" :class="b('medicines')">
        <p v-if="isDefaultTheme" :class="b('wrapper-categories-title')">
          Товары
        </p>
        <div
          v-for="(medicine, index) in suggestItems.products"
          :key="index"
          :class="b('medicines-row')"
          @click="
            onSearch(
              getRoutePath(medicine.url, SuggestRouteTypes.PRODUCT),
              medicine.name,
            )
          "
        >
          <div :class="b('medicines-row-left')">
            <p :class="b('medicines-row-text')">{{ medicine.name }}</p>
            <p :class="b('medicines-row-price')">{{ medicine.price }} ₽</p>
          </div>
          <MediaImage
            v-if="!isDefaultTheme"
            :file="medicine.mainImage"
            :size="ImageFormatFromServer.XS"
            :class="b('medicines-row-image')"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRuntimeConfig } from 'nuxt/app';
import { RouteLocationRaw } from 'vue-router';
import { useStyle } from '@/shared/lib/style';
import { IconName, UiIcon } from '@/shared/ui/icon';
import {
  useSuggestions,
  SuggestRouteTypes,
} from '@/features/header/shared/useSuggestions';
import { ImageFormatFromServer } from '@/app/api';
import { MediaImage } from '@/features/media/image';

const {
  public: { isDefaultTheme },
} = useRuntimeConfig();

const props = defineProps({
  defaultValue: {
    type: String,
    default: '',
  },
});

const emit = defineEmits(['submit', 'close']);

const modelValue = ref(props.defaultValue || '');
const search = ref<HTMLElement | null>(null);

const {
  suggestItems,
  onInputSearchDebounce,
  historyItems,
  getRoutePath,
  clearHistory,
  deleteHistoryItemByIndex,
  addHistoryItem,
} = useSuggestions();

const close = () => {
  emit('close');
};

const onSearch = (path: RouteLocationRaw, name: string) => {
  emit('submit', path);

  addHistoryItem({
    name,
    path,
  });

  close();
};

onMounted(() => {
  if (search.value) {
    search.value.focus();
  }
});

const { b } = useStyle('header-search-mobile');

function onSearchInput(e: Event) {
  const { value } = e.target as HTMLInputElement;
  onInputSearchDebounce(e);

  modelValue.value = value;
}
</script>

<style scoped lang="scss">
$block: header-search-mobile;

.#{$block} {
  position: fixed;
  inset: 0;
  z-index: 1000;
  background-color: color(white-light);

  @include small-desktop {
    display: none;
  }

  &__search-input {
    &:placeholder-shown {
      text-overflow: ellipsis;
      white-space: nowrap;
      overflow: hidden;
    }
  }

  &__search-inner {
    display: flex;
    align-items: center;
  }

  &__search-icon {
    color: color(grey-nobel);
  }

  &__wrapper {
    overflow-y: scroll;

    &::-webkit-scrollbar {
      width: 5px;
      height: 5px;
    }
    &::-webkit-scrollbar-thumb {
      background-color: color(primary);
      border-radius: 3px;
    }
  }

  &__wrapper-row {
    display: flex;
    align-items: center;
  }

  &__wrapper-row-text {
    width: 100%;
    line-height: 24px;
    font-weight: 400;
    border-bottom: 1px solid color(grey-whisper);
  }

  &__wrapper-categories-text {
    width: 100%;
    border-bottom: 1px solid color(grey-whisper);
  }
}

.#{$block}--theme--366 {
  .#{$block} {
    &__search-icon {
      position: absolute;
      z-index: 1000;
      left: 37px;
    }

    &__search-inner {
      padding: 15px 20px;

      @include tablet {
        padding: 15px 20px 0;
      }
    }

    &__search-input {
      width: 100%;
      height: 48px;
      padding-right: 10px;
      border-radius: 24px;
      border: 1px solid #dcdcdc;
      text-indent: 51px;
      outline: none;

      @include tablet {
        border-radius: 24px;
      }
    }

    &__search-cancel {
      margin-left: 16px;
      font-size: 14px;
    }

    &__wrapper {
      padding: 0 20px;
      height: calc(100dvh - 53px);

      @include tablet {
        padding: 0 40px;
        box-shadow: 0 2px 7px 1px rgba(0, 0, 0, 0.21);
        margin-left: 20px;
        margin-right: 20px;
      }
    }

    &__wrapper-row-text {
      font-size: 14px;
      padding: 6px 0;

      @include tablet {
        border: none;
      }
    }

    &__wrapper-categories-title {
      border-top: 1px solid color(grey-whisper);
      color: color(grey-nobel);
      font-size: 14px;
      padding: 6px 0;
      border-bottom: 1px solid color(grey-whisper);

      @include tablet {
        border-bottom: none;
        padding: 16px 0 8px;
      }
    }

    &__wrapper-categories-text {
      font-size: 14px;
      font-weight: 700;
      font-style: italic;
      padding: 6px 0;

      @include tablet {
        border-bottom: none;
      }
    }

    &__medicines-row-left {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    &__medicines-row-text {
      font-size: 14px;
      line-height: 26px;
      padding: 6px 0;
      border-bottom: 1px solid color(grey-whisper);
    }

    &__medicines-row-price {
      font-size: 16px;
      font-weight: 600;
    }

    &__history-item-title {
      @include fontBoldCapture;

      color: color(secondary);
      cursor: pointer;
      padding: 5px 10px;
      border-bottom: 1px solid color(grey-whisper);

      &:hover {
        background-color: color(soft-gray);
      }
    }
  }
}
.#{$block}--theme--gz {
  .#{$block} {
    &__wrapper {
      height: calc(100dvh - 56px);
    }

    &__search-inner {
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
    }

    &__search-icon {
      margin-left: 15px;
    }

    &__search-input {
      flex-grow: 1;
      flex-shrink: 0;
      border: transparent;
      outline: none;
      padding: 16px 8px;
      background-color: #fff;
      cursor: text;
      height: 56px;
      margin-left: 8px;

      &::placeholder {
        color: color(grey-nobel);
      }
    }

    &__search-close {
      color: color(grey-nobel);
      margin-right: 15px;
    }

    &__wrapper-row {
      gap: 12px;
      padding: 0 0 0 16px;
    }

    &__wrapper-search-icon {
      color: color(grey-nobel);
    }

    &__wrapper-row-text {
      font-size: 16px;
      padding: 12px 0;
    }

    &__wrapper-categories-text {
      font-size: 16px;
      line-height: 24px;
      font-weight: 400;
      padding: 12px 0;
      margin-left: 36px;
    }

    &__medicines-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 12px 16px 12px 52px;
      width: 100%;
    }

    &__medicines-left {
      display: flex;
      flex-direction: column;
    }

    &__medicines-row-text {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 16px;
      line-height: 24px;
      font-weight: 400;
    }

    &__medicines-row-price {
      font-size: 18px;
      font-weight: 600;
    }

    &__medicines-row-image {
      width: 60px;
      height: 60px;
    }

    &__history-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 32px 16px 8px;
      color: color(grey-nobel);
    }

    &__history-title {
      @include fontBoldH3;
    }

    &__history-clear {
      @include fontCapture;
    }

    &__history-item {
      padding: 12px 16px 12px 56px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      position: relative;
      cursor: pointer;

      &:hover {
        background-color: color(soft-gray);
      }

      &:not(:last-child) {
        &::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 56px;
          width: calc(100% - 56px);
          height: 1px;
          background-color: color(grey-whisper);
          z-index: 1;
        }
      }
    }

    &__history-item-title {
      @include fontRegular;
    }

    &__history-item-delete {
      @include fontCapture;

      color: color(grey-nobel);
    }

    &__history-item-icon {
      position: absolute;
      left: 0;
      color: color(grey-dark-silver);
      top: 15px;
      left: 18px;
    }
  }
}
</style>
