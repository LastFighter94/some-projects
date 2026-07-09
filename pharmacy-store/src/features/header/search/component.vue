<template>
  <div :class="b(true)">
    <div :class="b('wrapper')">
      <div
        :class="b('search')"
        @click="
          onSearch(
            getRoutePath(modelValue, SuggestRouteTypes.SEARCH),
            modelValue,
          )
        "
      >
        <UiIcon
          :class="b('search-icon')"
          :name="IconName.SEARCH_LARGE"
          width="18"
          height="18"
        />
      </div>
      <div :class="b('search-input-container')">
        <input
          v-model="modelValue"
          type="text"
          name="search"
          :placeholder="isDefaultTheme ? $t('header.search') : ''"
          :class="
            b('search-input', {
              'with-dropdown': isSuggenstsVisible && Boolean(suggestItems),
            })
          "
          autocomplete="off"
          @keydown.enter="
            onSearch(
              getRoutePath(modelValue, SuggestRouteTypes.SEARCH),
              modelValue,
            )
          "
          @input="onInputSearchDebounce"
          @click="
            () => {
              isHistoryVisible = true;
              isSuggenstsVisible = true;
            }
          "
        />

        <div
          v-if="!isSuggenstsVisible && isGzTheme && modelValue.length === 0"
          :class="[b('placeholder-hints'), b('none-events')]"
        >
          <span :class="b('none-events')">{{ $t('header.search') }}</span>

          <NuxtLink
            v-for="(item, index) in hintsList"
            :key="index"
            :to="item.url"
            :class="b('placeholder-link')"
          >
            {{ item.hint }}<span v-if="index < hintsList.length - 1">,</span>
          </NuxtLink>
        </div>
      </div>

      <div v-if="isSuggenstsVisible" ref="dropdownDiv" :class="b('dropdown')">
        <div
          v-if="isHistoryVisible && !modelValue && historyItems.length"
          :class="b('dropdown-wrapper')"
        >
          <div v-if="!isDefaultTheme" :class="b('history-header')">
            <div :class="b('history-title')">История поиска</div>
            <div :class="b('history-clear')" @click="clearHistory">
              Очистить
            </div>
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

        <div
          v-if="isSuggenstsVisible && suggestItems && modelValue.length >= 3"
          :class="b('dropdown-wrapper')"
        >
          <div
            v-for="(item, i) in suggestItems.suggestions"
            :key="i"
            :class="b('dropdown-item', { search: true })"
            @click="
              onSearch(getRoutePath(item, SuggestRouteTypes.SEARCH), item)
            "
          >
            <UiIcon
              v-if="!isDefaultTheme"
              :class="b('dropdown-item-icon')"
              :name="IconName.SEARCH_LARGE"
              width="18"
              height="18"
            />
            {{ item }}
          </div>

          <div
            v-if="suggestItems.categories && isDefaultTheme"
            :class="b('dropdown-item-title')"
          >
            Категории
          </div>

          <div
            v-for="(item, i) in suggestItems.categories"
            :key="i"
            :class="b('dropdown-item', { category: true })"
            @click="
              onSearch(
                getRoutePath(item.url, SuggestRouteTypes.CATEGORY),
                item.name,
              )
            "
          >
            {{ item.name }}
          </div>

          <div
            v-if="suggestItems.products && isDefaultTheme"
            :class="b('dropdown-item-title')"
          >
            Товары
          </div>

          <div
            v-for="(item, i) in suggestItems.products"
            :key="i"
            :class="b('dropdown-item', { product: true })"
            @click="
              onSearch(
                getRoutePath(item.url, SuggestRouteTypes.PRODUCT),
                item.name,
              )
            "
          >
            <div :class="b('dropdown-item-product-data')">
              <MediaImage
                v-if="isDefaultTheme"
                :file="item.mainImage"
                :size="ImageFormatFromServer.XS"
                :class="b('dropdown-item-product-image')"
              />
              <div :class="b('dropdown-item-product-name')">
                {{ item.name }}
              </div>
              <div
                v-if="!isDefaultTheme && item.price"
                :class="b('dropdown-item-product-price')"
              >
                {{ item.price }} ₽
              </div>
            </div>
            <MediaImage
              v-if="!isDefaultTheme"
              :file="item.mainImage"
              :size="ImageFormatFromServer.XS"
              :class="b('dropdown-item-product-image')"
            />
            <div v-if="isDefaultTheme" :class="b('dropdown-item-cart')">
              <span v-if="item.price" :class="b('dropdown-item-product-price')">
                {{ item.price }} ₽
              </span>

              <div
                :class="
                  b('dropdown-item-product-cart', {
                    'in-cart': Boolean(cartStore.getQuantity(item.id)),
                  })
                "
              >
                <UiIcon
                  v-if="!Boolean(cartStore.getQuantity(item.id))"
                  width="71"
                  height="24"
                  :name="IconName.BASKET_V2"
                  @click.stop="onClickAddToCart(item.id)"
                />

                <span v-else @click.stop="onClickToCart">В корзину</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div v-if="isDefaultTheme" :class="b('sub-bar')">
      <FeatureSearchHints :hints-list="hintsList" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue';
import { useRuntimeConfig, useRoute } from 'nuxt/app';
import { onClickOutside } from '@vueuse/core';
import { RouteLocationRaw } from 'vue-router';
import { useStyle } from '@/shared/lib/style';
import { IconName, UiIcon } from '@/shared/ui/icon';
import { MediaImage } from '@/features/media/image';
import { ImageFormatFromServer } from '@/app/api';
import { routerPath } from '@/router';
import { useCartStore } from '@/entities/cart';
import {
  useSuggestions,
  SuggestRouteTypes,
} from '@/features/header/shared/useSuggestions';
import emitter from '@/utils/globalEventEmitter';
import { FeatureSearchHints } from '@/features/hints';
import { IHint } from '@/entities/hints/model/server-model';
import { hintsApi } from '@/entities/hints';
import { CatalogPageQueryKey } from '@/entities/catalog';
import { OrderItemType } from '@/entities/checkout';

const {
  public: { isDefaultTheme, isGzTheme },
} = useRuntimeConfig();

const props = defineProps({
  defaultValue: {
    type: String,
    default: '',
  },
});

const route = useRoute();
const emit = defineEmits(['submit']);

const {
  getRoutePath,
  suggestItems,
  onInputSearchDebounce,
  historyItems,
  addHistoryItem,
  clearHistory,
  deleteHistoryItemByIndex,
} = useSuggestions();

const dropdownDiv = ref<InstanceType<typeof HTMLDivElement> | null>(null);

const isSuggenstsVisible = ref(false);
const isHistoryVisible = ref(false);
const modelValue = ref(props.defaultValue || '');
const hintsList = ref<IHint[]>([]);

const cartStore = useCartStore();

onClickOutside(dropdownDiv, () => {
  isSuggenstsVisible.value = false;
  isHistoryVisible.value = false;
});

onMounted(() => {
  emitter.on('SearchChanged', onSearchChanged);
});

onBeforeUnmount(() => {
  emitter.off('SearchChanged', onSearchChanged);
});

const onClickToCart = () => {
  emit('submit', routerPath.checkout());
};

const onClickAddToCart = (id: string) => {
  cartStore.updateProduct({
    id,
    quantity: 1,
    type: OrderItemType.PRODUCT,
  });
};

function onSearchChanged(text: string) {
  const route = routerPath.search({
    [CatalogPageQueryKey.text]: text,
    unchangeableQuery: '1',
  });

  onSearch(route, text);
}

const onSearch = (path: RouteLocationRaw, name: string) => {
  modelValue.value = name;

  addHistoryItem({
    name,
    path,
  });

  emit('submit', path);

  isSuggenstsVisible.value = false;
  isHistoryVisible.value = false;
};

const { data } = await useAsyncData('getAllHints', () =>
  hintsApi.getAllHints(),
);

hintsList.value = Array.isArray(data.value) ? data.value : [];

const { b } = useStyle('header-search');

// учитываем изменение просто маршрутов
watch(
  () => route.path,
  (toUrl, fromUrl) => {
    setTimeout(() => {
      if (route.name !== 'search') {
        modelValue.value = '';
      }
    }, 400);
  },
);
</script>

<style scoped lang="scss">
$block: header-search;

.#{$block} {
  position: relative;

  &__search-input-container {
    width: 100%;
  }

  &__search-input {
    @include fontRegular;
    width: 100%;
    outline: none;
  }

  &__dropdown {
    position: absolute;
    bottom: 0;
    top: 45px;
    width: 100%;
  }

  &__none-events {
    pointer-events: none;
  }
}

.#{$block}--theme--366 {
  .#{$block} {
    &__wrapper {
      width: 100%;
    }

    &__search-input {
      padding: 12px 56px 12px 46px;
      border: 1px solid color(grey-whisper);
      border-radius: 24px;
      line-height: 1;

      &--with-dropdown {
        border-radius: 24px 24px 0 0;
      }

      &::placeholder {
        color: color(grey-dark-silver);
      }
    }
    &__search {
      position: absolute;
      top: 0;
      left: 0;
      height: 100%;
      padding: 0 14px 0 16px;
      display: flex;
      align-items: center;
      color: color(grey-dark-silver);
      cursor: pointer;
      border-top-left-radius: 100px;
      border-bottom-left-radius: 100px;

      @include desktop {
        top: -14px;
      }
    }

    &__sub-bar {
      display: none;

      @include desktop {
        display: flex;
        gap: 8px;
        margin: 4px 0 0 20px;
      }
    }

    &__dropdown-wrapper {
      background-color: color(white-light);
      box-shadow: 0 2px 7px 1px rgba(0, 0, 0, 0.21);
      padding: 20px;
      border-radius: 0 0 24px 24px;
    }

    &__dropdown-item {
      @include fontCapture;
      padding: 6px 10px;
      cursor: pointer;
      position: relative;

      &:hover {
        background-color: color(soft-gray);
      }

      &--category {
        @include fontBoldCapture;

        font-style: italic;
      }

      &--product {
        display: flex;
        justify-content: space-between;
        align-items: center;
      }
    }

    &__dropdown-item-title {
      @include fontCapture;

      color: color(grey-nobel);
      padding: 16px 0;
      margin: 0 8px;
      border-top: 1px solid color(grey-concrete);
    }

    &__dropdown-item-product-data {
      display: flex;
      align-items: center;
    }

    &__dropdown-item-product-image {
      width: 56px;
      height: 56px;
    }

    &__dropdown-item-product-price {
      @include fontBoldCapture;

      margin-right: 6px;
    }

    &__dropdown-item-cart {
      display: flex;
      align-items: center;
    }

    &__dropdown-item-product-cart {
      background-color: color(primary);
      color: color(white-light);
      padding: 2px 0;
      border-radius: 30px;
      cursor: pointer;
      transition: 0.2s ease-in;

      &:hover {
        opacity: 0.5;
      }

      &--in-cart {
        @include fontBoldRegular;

        background-color: color(secondary);
        padding: 4px 12px;
      }
    }

    &__history-item-title {
      @include fontBoldCapture;

      color: color(secondary);
      cursor: pointer;
      padding: 5px 10px;

      &:hover {
        background-color: color(soft-gray);
      }
    }
  }
}
.#{$block}--theme--gz {
  height: 44px;

  .#{$block} {
    &__wrapper {
      width: 100%;
      display: flex;
      position: relative;
    }

    &__search-input {
      padding: 9px 24px 9px 13px;
      border: 1px solid color(primary);
      border-top-left-radius: 8px;
      border-bottom-left-radius: 8px;
    }

    &__placeholder-hints {
      @include fontRegular;
      line-height: 24px;
      color: color(grey-nobel);
      position: absolute;
      top: 10px;
      left: 15px;
      right: 87px;
      display: block;
      color: #999;
      text-overflow: ellipsis;
      white-space: nowrap;
      overflow: hidden;
    }

    &__placeholder-link {
      @include fontRegular;
      line-height: 24px;
      text-decoration: none;
      cursor: pointer;
      color: color(primary);
      pointer-events: auto;
      margin-left: 4px;

      @include hover {
        color: color(secondary);
      }
    }

    &__search {
      order: 2;
      display: flex;
      align-items: center;
      justify-content: center;
      width: 56px;
      background-color: color(primary);
      color: color(white-light);
      border-top-right-radius: 8px;
      border-bottom-right-radius: 8px;
      transition: background-color 0.3s ease;
      cursor: pointer;

      @include hover {
        background-color: color(primary-hover);
      }
    }
    &__sub-bar {
      display: none;
    }

    &__dropdown-wrapper {
      background-color: color(white-light);
      box-shadow: 0 14px 25px 0 rgba(0, 0, 0, 0.16);
    }

    &__dropdown-item {
      @include fontRegular;
      padding: 12px 16px 12px 56px;
      cursor: pointer;
      position: relative;

      &:hover {
        background-color: color(soft-gray);
      }

      &--search,
      &--category {
        border-bottom: 1px solid color(grey-whisper);
      }

      &--product {
        display: flex;
        justify-content: space-between;
        align-items: center;
      }
    }

    &__dropdown-item-icon {
      position: absolute;
      left: 18px;
      top: 15px;
      color: color(grey-dark-silver);
    }

    &__dropdown-item-product-price {
      @include fontSemiBoldRegular;
    }

    &__dropdown-item-product-image {
      width: 56px;
      height: 56px;
    }

    &__history-header {
      display: flex;
      justify-content: space-between;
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
      color: color(grey-dark-silver);
      top: 15px;
      left: 18px;
    }
  }
}
</style>
