<template>
  <div :class="b()">
    <div :class="b('wrapper')">
      <div
        v-for="(group, groupIndex) in shippingGroups"
        :key="groupIndex"
        :class="b('cards')"
      >
        <CartCardItem
          v-for="(item, itemIndex) in group.items"
          :key="item.id"
          :product="item"
          :index="itemIndex"
          :with-border="itemIndex !== group.items.length - 1"
          @update:product="updateProduct(groupIndex, itemIndex, $event)"
        />
      </div>
      <CartSummary v-model:promo="promo" sale sale-with-promo />
    </div>
    <div :class="b('carousel-section')">
      <ProductsBlock
        v-if="productStore.getRecommendedProductsData?.recommended.length"
        :id="1"
        :name="'Покупают вместе'"
        :products="productStore.getRecommendedProductsData?.recommended || []"
        with-margin
      />
      <ProductsBlock
        v-if="favoriteStore.getFavoriteItemsData.length"
        :id="2"
        :class="b('you-liked')"
        :name="'Вам понравилось'"
        :products="favoriteStore.getFavoriteItemsData || []"
        with-margin
      />
    </div>
  </div>

  <ModalDialog v-model:show="onDeleteUnavailableProducts" max-width="460px">
    <template #content>
      <div :class="b('delete-modal')">
        <h1 :class="b('modal-title')">Удаление товара</h1>
        <p :class="b('modal-text')">
          Вы уверены, что хотите удалить все недоступные товары из корзины?
        </p>
        <div :class="b('buttons-block')">
          <UiButton
            :class="b('button')"
            name="Удалить"
            :size="BtnSizes.Large"
            @click="clearProducts"
          />
          <UiButton
            :class="b('button')"
            name="Отмена"
            :color="BtnColors.GhostLavender"
            :size="BtnSizes.Large"
            @click="onDeleteUnavailableProducts = false"
          />
        </div>
      </div>
    </template>
  </ModalDialog>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue';
import { useStyle } from '~/shared/lib/style';
import { CartSummary } from '~/pages/cart/components/summary';
import { ProductsBlock } from '~/features/products-block';
import { ModalDialog } from '~/shared/ui/modal/dialog';
import { UiButton } from '~/shared/ui/ui-button/button';
import { BtnSizes, BtnColors } from '~/shared/ui/ui-button/button/model';
import { useCartStore } from '~/entities/cart/store';
import { useFavoriteStore } from '~/entities/favorite/store';
import { useProductStore } from '~/entities/product/store';
import { CartCardItem } from '~/pages/cart/components/cart-card-item';
import type { CheckoutProduct } from '~/entities/checkout/model/server-model';

const props = withDefaults(
  defineProps<{
    selectAll?: boolean;
    shippingGroups?: any;
  }>(),
  {
    selectAll: false,
    shippingGroups: undefined,
  },
);

const emit = defineEmits<{
  (
    e: 'update:product',
    groupIndex: number,
    itemIndex: number,
    product: CheckoutProduct,
  ): void;
}>();

const cartStore = useCartStore();
const favoriteStore = useFavoriteStore();
const promo = ref(false);
const onDeleteUnavailableProducts = ref(false);

const productStore = useProductStore();

async function clearProducts() {
  onDeleteUnavailableProducts.value = !onDeleteUnavailableProducts.value;

  await cartStore.clearBasket();
}

function updateProduct(groupIndex: number, itemIndex: number, product: CheckoutProduct) {
  emit('update:product', groupIndex, itemIndex, product);
}

const { b } = useStyle('cart-section');
</script>

<style lang="scss" scoped>
$block: 'cart-section';

.#{$block} {
  @include small-desktop {
    display: flex;
    flex-direction: column;
  }

  &__wrapper {
    margin-top: 16px;
    display: flex;
    flex-direction: column;
    gap: 42px;
    background-color: color(light-grey);

    @include small-desktop {
      flex-direction: unset;
    }
  }

  &__cards {
    width: 100%;
    border-radius: 16px;
    background-color: color(white);
    padding: 0 16px;

    @include small-desktop {
      max-width: 805px;
      padding: 0 32px;
    }
  }

  &__desktop {
    display: none;

    @include tablet {
      display: flex;
      flex-direction: column;
    }
  }

  &__mobile {
    display: flex;
    flex-direction: column;

    @include tablet {
      display: none;
    }
  }

  &__carousel-section {
    margin-top: 80px;
    border-radius: 32px 32px 0 0;
    background-color: color(white);
  }

  &__unavailable-products {
    margin-top: 16px;

    @include small-desktop {
      border-radius: 16px;
      padding: 32px;
      margin-top: 24px;
    }
  }

  &__head {
    display: flex;
    flex-direction: column;
    gap: 12px;

    @include small-desktop {
      flex-direction: row;
      justify-content: space-between;
    }
  }

  &__delete {
    display: flex;
    align-items: center;
    gap: 4px;
    color: color(amethyst-purple);
    font-size: 14px;
    font-weight: 600;
    line-height: 130%;
    margin-bottom: 12px;
    cursor: pointer;
    transition: color 0.2s;

    @include hover {
      color: color(bluebell);
    }

    @include small-desktop {
      line-height: 140%;
      margin-bottom: 0;
    }
  }

  &__title {
    color: color(dark-violet);
    font-size: 18px;
    font-weight: 600;
    line-height: 120%;

    @include small-desktop {
      font-size: 20px;
      line-height: 130%;
    }
  }

  &__buttons-block {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 12px;
    margin-top: 16px;

    @include small-desktop {
      margin-top: 20px;
    }
  }

  &__button {
    max-width: 161px !important;

    @include small-desktop {
      max-width: 200px !important;
    }
  }

  &__modal-title {
    color: color(dark-violet);
    font-size: 18px;
    font-weight: 600;
    line-height: 120%;

    @include small-desktop {
      font-size: 24px;
      font-weight: 700;
    }
  }

  &__modal-text {
    color: color(dark-grey);
    font-size: 14px;
    font-weight: 500;
    line-height: 140%;
    margin-top: 8px;

    @include small-desktop {
      font-size: 16px;
      margin-top: 12px;
    }
  }
}
</style>
