<template>
  <div :class="b()">
    <NuxtLink :to="routerName.PROFILE_MAIN_PAGE" :class="b('head')">
      <SvgIcon
        :class="b('arrow-icon')"
        name="arrowLeft"
        width="24"
        height="24"
      />
      Список ожидания
    </NuxtLink>
    <div v-if="waitingListProducts.length <= 0" :class="b('empty')">
      <EmptyPage
        title="В списке ожидания нет товаров"
        text="Пополняйте список, чтобы не упустить возможность купить товары, поступившие в продажу"
      />
    </div>

    <WaitingListToolbar
      v-if="waitingListProducts.length > 0"
      v-model:tab-index="viewTab"
      @delete="true"
    />
    <div v-if="viewTab === 0" :class="b('block-grid')">
      <ProductCardGrid
        v-for="(item, index) in waitingListProducts"
        :key="item.id"
        :product="item"
        :index="index"
        icon-ring
        @similar="isSimilarModalOpened = true"
      />
    </div>

    <div v-else :class="b('block-flex')">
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
        <WaitingListSimilarProductsModal @exit="isSimilarModalOpened = false" />
      </template>
    </ModalDialog>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { WaitingListToolbar } from '~/pages/profile/waiting-list/components/toolbar';
import { ProductCardGrid } from '~/features//product-card-grid';
import { ProductsCardFlex } from '~/pages/product-catalog-category/components/category-filters-and-products/category-content-section/products-category-flex/product-card-flex';
import { routerName } from '~/router/model.ts';
import { SvgIcon } from '~/shared/ui/svg';
import { ModalDialog } from '~/shared/ui/modal/dialog';
import { EmptyPage } from '~/features/empty-page';
import { waitingListProducts } from '~/pages/profile/waiting-list/model';
import { WaitingListSimilarProductsModal } from '~/pages/profile/waiting-list/components/similal-products-modal';
import { useStyle } from '~/shared/lib/style';

type TabIndex = 0 | 1;
const viewTab = ref<TabIndex>(0);

const isSimilarModalOpened = ref(false);

const { b } = useStyle('waiting-list');
</script>

<style scoped lang="scss">
$block: 'waiting-list';

.#{$block} {
  width: 100%;
  &__arrow-icon {
    @include small-desktop {
      display: none;
    }
  }

  &__head {
    display: flex;
    align-items: center;
    gap: 6px;
    color: color(dark-violet);
    font-size: 28px;
    font-weight: 700;
    line-height: 120%;
    text-decoration: none;

    @include small-desktop {
      font-size: 40px;
      line-height: 130%;
    }
  }

  &__empty {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  &__block-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 40px;
    margin-bottom: 20px;

    @include small-desktop {
      margin-bottom: 80px;
      grid-template-columns: repeat(3, 1fr);
    }
  }
}
</style>
