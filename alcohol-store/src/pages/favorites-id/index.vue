<template>
  <UiContainer>
    <div :class="b()">
      <!-- todo sayad -->
      <NuxtLink :class="b('link')" :to="routerName.FAVORITES">
        <BackStep :class="b('back-step')" name="В избранное" />
      </NuxtLink>
      <div :class="b('top')">
        <div :class="b('head')">
          <h1 :class="b('title')">
            {{ listTitle }}
            <span :class="b('count')">{{ waitingListProducts.length }}</span>
          </h1>
          <UiSelect
            v-if="!otherList"
            v-model="selectValue"
            :class="b('select')"
            :options="selectOptions"
            variant="primary"
            icon
            @click="
              () => {
                catalogFiltersStore.setIsShowMobilePopupOptions(true);
                catalogFiltersStore.setMobilePopupOptions(selectOptions);
                catalogFiltersStore.setMobilePopupOptionsName(
                  'Настройки доступа',
                );
              }
            "
          />
          <MobilePopupOptions
            v-if="
              catalogFiltersStore.getIsShowMobilePopupOptions &&
              !isPseudoMobile()
            "
          />
        </div>
        <div v-if="!otherList" :class="b('action')">
          <div :class="b('action-top')">
            <ButtonShare
              variant="primary"
              with-icon
              @click="isShareModalOpened = true"
            />
            <div :class="b('menu')">
              <ButtonMenu @click="toggleMenuVisible" />
              <FavoritesIdMenuSelect
                :visible="menuVisible"
                @delete="isDeleteListModal = true"
                @rename="isEditListNameModal = true"
                @close="toggleMenuVisible"
              />
            </div>
          </div>

          <FavoritesIdActionBottom
            v-model:active-tab-index="selectedTab"
            v-model="selectFilterMenu"
            :tabs="TABS"
            :filter-options="filterOptions"
            :select-options="selectOptions"
          />
        </div>

        <div v-else :class="b('other-list-action')">
          <p :class="b('other-list-action-text')">Сохранить список</p>
          <p :class="b('other-list-action-text')">Добавить в корзину</p>
        </div>
      </div>

      <div :class="b('products-block')">
        <div v-if="currentTab === 'fourSquares'" :class="b('block-grid')">
          <ProductCardGrid
            v-for="(item, index) in waitingListProducts"
            :key="item.id"
            :product="item"
            :index="index"
            icon-ring
            @favorite="isFavoriteModalOpened = true"
          />
        </div>
        <div
          v-else-if="currentTab === 'twoRectangles'"
          :class="b('block-flex')"
        >
          <ProductsCardFlex
            v-for="(item, index) in waitingListProducts"
            :key="item.id"
            :product="item"
            :index="index"
            icon-ring
            @favorite="isFavoriteModalOpened = true"
          />
        </div>
      </div>
    </div>

    <FavoritesIdModals
      v-model:favorite-open="isFavoriteModalOpened"
      v-model:share-open="isShareModalOpened"
      v-model:delete-open="isDeleteListModal"
      v-model:edit-open="isEditListNameModal"
      :social-images="socialImages"
      :autocomplete-modal-offers="autocompleteModalOffers"
      :current-title="listTitle"
      @delete="isDeleteListModal = false"
      @rename="onRenameSaved"
    />

    <ProductsBlock
      :id="1"
      :name="'Вам может понравиться'"
      :products="favoritesProducts"
    />

    <ProductsBlock
      v-if="otherList"
      :id="2"
      :name="'Вы недавно смотрели'"
      :products="products"
    />
  </UiContainer>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { ProductsBlock } from '~/features//products-block';
import { BackStep } from '~/features/back-step';

import { UiContainer } from '~/shared/ui/blocks/container';
import { UiSelect } from '~/shared/ui/ui-input/select';
import { ButtonShare } from '~/shared/ui/ui-button/button-share';
import { ButtonMenu } from '~/shared/ui/ui-button/button-menu';
import { FavoritesIdActionBottom } from '~/pages/favorites-id/components/action-buttons';
import { waitingListProducts } from '~/pages/profile/waiting-list/model';
import { ProductsCardFlex } from '~/pages/product-catalog-category/components/category-filters-and-products/category-content-section/products-category-flex/product-card-flex';
import { ProductCardGrid } from '~/features//product-card-grid';
import { MobilePopupOptions } from '~/pages/product-catalog-category/components/mobile-popup-options';
import { FavoritesIdModals } from '~/pages/favorites-id/components/modals';
import { FavoritesIdMenuSelect } from '~/pages/favorites-id/components/menu-select';
import { products } from '~/features/model';
import { useStyle } from '~/shared/lib/style';
import { useCatalogFiltersStore } from '~/entities/catalog/store.ts';
import { routerName } from '~/router/model.ts';
import { isPseudoMobile } from '~/shared/lib/browser';
import { favoritesProducts } from '~/pages/favorites/model';
import {
  selectOptions,
  filterOptions,
  socialImages,
  autocompleteModalOffers,
} from '~/pages/favorites-id/model';

const catalogFiltersStore = useCatalogFiltersStore();
const selectedTab = ref(0);
const TABS = ['fourSquares', 'twoRectangles'] as const;
const isFavoriteModalOpened = ref(false);
const isShareModalOpened = ref(false);
const menuVisible = ref(false);
const isDeleteListModal = ref(false);
const isEditListNameModal = ref(false);
const otherList = ref(false);
const listTitle = ref('На день рождения');

const currentTab = computed(() => TABS[selectedTab.value]);

const selectValue = ref<string>(selectOptions[0].value);
const selectFilterMenu = ref<string>(filterOptions[0].value);

function toggleMenuVisible() {
  menuVisible.value = !menuVisible.value;
}

function onRenameSaved(newName: string) {
  listTitle.value = newName;
}

const { b } = useStyle('favorites-id');
</script>

<style scoped lang="scss">
$block: 'favorites-id';

.#{$block} {
  &__breadcrumbs {
    display: none;

    @include tablet {
      display: block;
      margin-top: 32px;
    }
  }

  &__link {
    display: inline-block;
    width: max-content;
    text-decoration: none;
  }

  &__back-step {
    margin-top: 24px;
    width: max-content;

    @include small-desktop {
      margin-top: 22px;
    }
  }

  &__top {
    width: 100%;
    display: flex;
    flex-direction: column;
    gap: 20px;

    @include small-desktop {
      justify-content: space-between;
      flex-direction: unset;
      align-items: flex-start;
      gap: unset;
    }
  }

  &__head {
    display: flex;
    flex-direction: column;
    gap: 12px;

    @include small-desktop {
      flex-direction: unset;
      align-items: center;
      gap: 25px;
    }
  }

  &__title {
    position: relative;
    width: max-content;
    color: color(dark-violet);
    font-size: 28px;
    font-weight: 700;
    line-height: 120%;

    @include small-desktop {
      font-size: 40px;
      line-height: 130%;
    }
  }

  &__count {
    position: absolute;
    top: 0;
    right: -10px;
    color: color(dark-grey);
    font-size: 12px;
    font-weight: 500;
    line-height: 130%;

    @include small-desktop {
      font-size: 14px;
    }
  }

  &__action {
    display: flex;
    flex-direction: row-reverse;
    justify-content: space-between;
    align-items: center;

    @include small-desktop {
      flex-direction: column;
      align-items: flex-end;
      gap: 16px;
    }

    &-top {
      display: flex;
      gap: 8px;

      @include small-desktop {
        gap: 12px;
      }
    }

    &-bottom {
      display: flex;
      align-items: center;
      gap: 8px;

      @include small-desktop {
        flex-direction: row-reverse;
      }
    }
  }

  &__menu {
    position: relative;
  }

  &__other-list-action {
    display: flex;
    gap: 8px;

    @include small-desktop {
      gap: 12px;
    }

    &-text {
      padding: 8px 12px;
      color: color(amethyst-purple);
      background-color: color(ghost-lavender);
      font-size: 14px;
      font-weight: 600;
      line-height: 130%;
      border-radius: 8px;
      cursor: pointer;

      @include small-desktop {
        padding: 7px 12px;
        font-size: 16px;
        line-height: 140%;
      }
    }
  }

  &__products-block {
    margin-top: 40px;
  }

  &__block-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 40px;

    @include small-desktop {
      grid-template-columns: repeat(4, 1fr);
    }
  }
}
</style>
