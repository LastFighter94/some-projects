<template>
  <div :class="b()">
    <p v-if="productStore.getProductData?.prices" :class="b('price')">
      от {{ productStore.getProductData?.prices[0]?.price || 0 }} ₽
    </p>
    <template v-if="stock">
      <div v-if="showProductCounter" :class="b('hidden-buttons')">
        <UiButton
          :class="b('hidden-buttons-button-top')"
          name="В корзину"
          :size="BtnSizes.VerySlim"
          @click="routeToCartPage"
        />

        <ButtonCount
          v-model="count"
          :class="b('counter')"
          :min="0"
          :max="10"
          @increase="onIncrease"
          @decrease="onDecrease"
        />
      </div>

      <UiButton
        v-if="!showProductCounter"
        :class="b('button')"
        name="В корзину"
        :size="BtnSizes.Medium"
        @click="handleAddToCart"
      />

      <UiButton
        :class="b('button')"
        name="Купить сейчас"
        :size="BtnSizes.Medium"
        :color="BtnColors.GhostLavender"
      />

      <div :class="b('info-block')">
        <div :class="b('row')">
          <span :class="b('label')">Ваш город:</span>
          <span :class="b('city')" @click="selectCountryModalOpened = true">
            <SvgIcon :class="b('icon')" name="location" />
            Москва
          </span>
        </div>

        <div :class="b('row')">
          <SvgIcon :class="b('bullet-icon')" name="availability" />
          <span :class="b('stock')">
            В наличии
            <span :class="b('muted')">
              в
              {{ productStore.getProductData?.stocks?.[0]?.storesQty ?? 0 }}
              магазинах
            </span>
          </span>
        </div>

        <div :class="b('row')">
          <SvgIcon :class="b('bullet-icon')" name="shoppingBag" />
          <span :class="b('stock')">
            Под заказ
            <span :class="b('muted')">с 25 июля</span>
          </span>
        </div>
      </div>
    </template>

    <template v-else>
      <p :class="b('text')">Временно нет в наличии</p>
      <UiButton
        :class="b('no-stock-button')"
        name="Узнать о поступлении"
        :size="BtnSizes.Medium"
        :color="BtnColors.GhostLavender"
        @click="isModalOpened = true"
      />

      <ModalDialog
        v-model:show="isModalOpened"
        :view="ModalDialogViews.SECONDARY"
        max-width="500px"
      >
        <template #content>
          <GetRestockAlert :image-url="image" />
        </template>
      </ModalDialog>
    </template>

    <ModalDialog
      v-model:show="selectCountryModalOpened"
      :view="ModalDialogViews.TERTIARY"
      max-width="715px"
    >
      <template #content>
        <SelectCountryModal />
      </template>
    </ModalDialog>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { navigateTo } from 'nuxt/app';
import { UiButton } from '~/shared/ui/ui-button/button';
import { BtnSizes, BtnColors } from '~/shared/ui/ui-button/button/model';
import { SvgIcon } from '~/shared/ui/svg';
import { ModalDialog, ModalDialogViews } from '~/shared/ui/modal/dialog';
import { GetRestockAlert } from '~/pages/product-id/components/get-restock-alert';
import { ButtonCount } from '~/shared/ui/ui-button/button-count';
import { SelectCountryModal } from '~/features/select-country-modal';
import image from '~/assets/images/product/img1.png';
import { useStyle } from '~/shared/lib/style';
import { useProductStore } from '~/entities/product/store';
import { useCartStore } from '~/entities/cart/store';
import { OrderItemType } from '~/entities/checkout/model/server-model';
import { routerName } from '~/router';

withDefaults(
  defineProps<{
    stock?: boolean;
  }>(),
  { stock: true },
);

const isModalOpened = ref(false);
const selectCountryModalOpened = ref(false);

const productStore = useProductStore();
const cartStore = useCartStore();

const count = computed(() => {
  const productId = productStore.getProductData?.id?.toString();
  if (!productId) return 0;
  const item = cartStore.getItemById(productId);
  return item?.quantity || 0;
});

const showProductCounter = computed(() => count.value > 0);

function handleAddToCart() {
  const productId = productStore.getProductData?.id?.toString();
  if (productId) {
    cartStore.changeCount(productId, 1, OrderItemType.PRODUCT);
  }
}

function onIncrease() {
  const productId = productStore.getProductData?.id?.toString();
  if (productId) {
    cartStore.changeCount(productId, 1, OrderItemType.PRODUCT);
  }
}

function onDecrease() {
  const productId = productStore.getProductData?.id?.toString();
  if (productId) {
    cartStore.changeCount(productId, -1, OrderItemType.PRODUCT);
  }
}

function routeToCartPage() {
  navigateTo({ name: routerName.CART });
}

const { b } = useStyle('product-purchase-block');
</script>

<style scoped lang="scss">
$block: 'product-purchase-block';

.#{$block} {
  background-color: color(light-grey);
  border-radius: 16px;
  margin-top: 40px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: 20px;
  gap: 14px;

  @include tablet {
    margin-top: unset;
    min-width: 325px;
    padding: 24px;
  }

  &__hidden-buttons {
    display: flex;
    justify-content: space-between;
    gap: 12px;
    width: 100%;

    &-button {
      width: unset;

      @include tablet {
        min-width: 147px;
      }
    }

    &-button-top {
      min-width: 147px;
      height: 44px;
      font-size: 14px !important;

      @include tablet {
        min-width: 118px;
      }
    }
  }

  &__counter {
    min-width: 147px;
    height: 44px;
  }

  &__price {
    color: color(dark-violet);
    font-size: 22px;
    font-weight: 700;
    line-height: 120%;
  }
  &__button {
    width: 100%;
  }

  &__info-block {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  &__row,
  &__city {
    display: flex;
    align-items: center;
    gap: 4px;
  }

  &__bullet-icon {
    color: color(amethyst-purple);
  }

  &__city {
    gap: 4px;
    color: color(amethyst-purple);
    font-size: 14px;
    font-weight: 500;
    line-height: 130%;
    cursor: pointer;
    transition: color 0.2s;

    @include hover {
      color: color(bluebell);
    }
  }

  &__icon {
    color: color(amethyst-purple);
  }

  &__label {
    color: color(dark-violet);
    font-size: 14px;
    font-weight: 600;
    line-height: 130%;
  }

  &__stock,
  &__muted {
    color: color(amethyst-purple);
    font-size: 14px;
    font-weight: 500;
    line-height: 130%;
    cursor: pointer;
    transition: color 0.2s;

    @include hover {
      color: color(bluebell);
    }
  }

  &__muted {
    color: color(dark-grey);
  }

  &__text {
    color: color(dark-violet);
    font-size: 14px;
    font-weight: 600;
    line-height: 130%;
  }
}
</style>
