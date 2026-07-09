<template>
  <UiContainer>
    <div :class="b()">
      <div :class="b('top')">
        <div :class="b('head')">
          <h2 :class="b('title')">Избранное</h2>
          <span :class="b('count')">{{ waitingListProducts.length }}</span>
        </div>
        <SvgIcon
          :class="b('delete-icon')"
          name="delete"
          @click="isDeleteModalOpened = true"
        />
      </div>
      <h3 :class="b('block-title')">Списки избранного</h3>
      <div :class="b('lists')">
        <div :class="b('add-lists')" @click="isAddModalOpened = true">
          <h4 :class="b('add-lists__text')">Список</h4>
          <div :class="b('add-lists__button')">
            <SvgIcon name="svgPlus" />
          </div>
        </div>
        <FavoritesCarousel :id="1" />
      </div>

      <WaitingListToolbar
        v-model:tab-index="viewTab"
        variant="primary"
        @delete="isDeleteModalOpened = true"
      />

      <div :class="b('filters-block')">
        <UiTabFilter
          v-for="item in filters"
          :key="item.id"
          :text="item.text"
          :selected="item.selected"
          @update:selected="onSelectFilter(item.id)"
        />
      </div>
      <div v-if="viewTab === 0" :class="b('favorite-block-grid')">
        <ProductCardGrid
          v-for="(item, index) in waitingListProducts"
          :key="item.id"
          :product="item"
          :index="index"
          icon-ring
          @similar="isSimilarModalOpened = true"
        />
      </div>
      <div v-else :class="b('favorite-block-flex')">
        <ProductsCardFlex
          v-for="(item, index) in waitingListProducts"
          :key="item.id"
          :product="item"
          :index="index"
          icon-ring
          @similar="isSimilarModalOpened = true"
        />
      </div>

      <ModalDialog
        v-model:show="isSimilarModalOpened"
        max-width="1068px"
        with-height
        grid-content
      >
        <template #content>
          <WaitingListSimilarProductsModal
            @exit="isSimilarModalOpened = false"
          />
        </template>
      </ModalDialog>

      <ModalDialog v-model:show="isDeleteModalOpened" max-width="460px">
        <template #content>
          <DeleteModal
            title="Очистить избранное"
            @delete="onDelete"
            @cancel="isDeleteModalOpened = false"
          >
            <template #content>
              <p :class="b('text')">
                Вы уверены, что хотите удалить все товары из избранного?
              </p>
            </template>
          </DeleteModal>
        </template>
      </ModalDialog>

      <ModalDialog
        v-model:show="isAddModalOpened"
        max-width="460px"
        :view="ModalDialogViews.SECONDARY"
      >
        <template #content>
          <AutocompleteModal
            title="Создать новый список"
            :offers="autocompleteModalOffers"
          />
        </template>
      </ModalDialog>

      <EmptyPage
        v-if="false"
        variant="primary"
        title="В избранном нет товаров"
        text="Перейдите в каталог, чтобы выбрать товар и добавить в список"
      />
    </div>
  </UiContainer>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { SvgIcon } from '~/shared/ui/svg';
import { EmptyPage } from '~/features/empty-page';
import { UiContainer } from '~/shared/ui/blocks/container';

import { WaitingListToolbar } from '~/pages/profile/waiting-list/components/toolbar';
import { FavoritesCarousel } from '~/pages/favorites/components/carousel';
import { ProductsCardFlex } from '~/pages/product-catalog-category/components/category-filters-and-products/category-content-section/products-category-flex/product-card-flex';
import { ProductCardGrid } from '~/features//product-card-grid';
import type { ProductFromList } from '~/entities/product/model/server-model';
import { ModalDialog, ModalDialogViews } from '~/shared/ui/modal/dialog';
import { WaitingListSimilarProductsModal } from '~/pages/profile/waiting-list/components/similal-products-modal';
import { UiTabFilter } from '~/shared/ui/tab-filter';
import { DeleteModal } from '~/features/delete-modal';
import { AutocompleteModal } from '~/features/autocomplete-modal';
import {
  autocompleteModalOffers,
  filters,
} from '~/pages/favorites/components/widget/model';

import { useStyle } from '~/shared/lib/style';
import { useFavoriteStore } from '~/entities/favorite/store';

interface Props {
  products?: ProductFromList[];
}

const props = withDefaults(defineProps<Props>(), {
  products: () => [],
});

const waitingListProducts = computed(() => props.products);

type TabIndex = 0 | 1;
const viewTab = ref<TabIndex>(0);
const isSimilarModalOpened = ref(false);
const isDeleteModalOpened = ref(false);
const isAddModalOpened = ref(false);
const favoriteStore = useFavoriteStore();

function onSelectFilter(id: number) {
  filters.value = filters.value.map((item) => ({
    ...item,
    selected: item.id === id,
  }));
}

async function onDelete() {
  await favoriteStore.clearAllFavorites();
  isDeleteModalOpened.value = false;
}

const { b } = useStyle('favorites-widget');
</script>

<style scoped lang="scss">
$block: 'favorites-widget';

.#{$block} {
  width: 100%;

  &__breadcrumbs {
    margin-top: 20px;

    @include tablet {
      margin-top: 32px;
    }
  }

  &__top {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  &__head {
    display: flex;
    gap: 4px;
  }

  &__title {
    color: color(text-pr);
    font-size: 28px;
    font-weight: 700;
    line-height: 120%;

    @include small-desktop {
      font-size: 40px;
      line-height: 130%;
    }
  }

  &__count {
    color: color(dark-grey);
    font-size: 12px;
    font-weight: 500;
    line-height: 130%;

    @include small-desktop {
      font-size: 14px;
    }
  }

  &__delete-icon {
    @include small-desktop {
      display: none;
    }
  }

  &__block-title {
    margin-top: 20px;
    color: color(text-pr);
    font-size: 18px;
    font-weight: 600;
    line-height: 120%;

    @include small-desktop {
      display: none;
    }
  }

  &__lists {
    width: 100%;
    display: flex;
    align-items: center;
    gap: 12px;
  }

  &__add-lists {
    width: 94px;
    border-radius: 16px;
    margin-top: 20px;

    @include small-desktop {
      margin-top: 32px;
      background-color: color(light-grey);
      padding: 16px;
    }

    &__text {
      display: none;
      margin-bottom: 12px;

      @include small-desktop {
        display: block;
        font-size: 16px;
        color: color(text-pr);
        font-weight: 500;
        line-height: 140%;
        letter-spacing: 0.16px;
      }
    }

    &__button {
      width: 72px;
      height: 72px;
      padding: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 16px;
      border: 1px dashed color(amethyst-purple);
      background-color: color(soft-violet);
      cursor: pointer;

      @include small-desktop {
        width: 62px;
        height: 62px;
        padding: 16px 24px;
      }
    }
  }

  &__filters-block {
    display: none;

    @include small-desktop {
      display: flex;
      align-items: center;
      gap: 6px;
      margin-bottom: 28px;
    }
  }

  &__filters {
    padding: 10px 20px;
    border-radius: 40px;
    background-color: color(white-tab);
    color: color(shadow-plum);
    font-size: 16px;
    font-weight: 600;
    line-height: 140%;
    cursor: pointer;
  }

  &__favorite-block-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 40px;

    @include small-desktop {
      grid-template-columns: repeat(4, 1fr);
    }
  }

  &__text {
    color: color(dark-grey);
    font-size: 14px;
    font-weight: 500;
    line-height: 140%;

    @include small-desktop {
      font-size: 16px;
      letter-spacing: 0.16px;
    }
  }
}
</style>
