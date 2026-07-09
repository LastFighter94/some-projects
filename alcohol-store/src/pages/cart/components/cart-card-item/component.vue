<template>
  <div :class="[b(), { [b('with-border')]: withBorder }]">
    <UiCheckbox :class="b('checkbox')" v-model:value="checked" />
    <div :class="b('image-block')">
      <div :class="b('image-container')">
        <ProductImage
          :poster="localProduct.mainImage"
          :size="ProductImageSizes.XS"
          :class="b('image')"
        />
      </div>
      <p :class="b('article-text')">Арт. {{ product.extId }}</p>
    </div>
    <div :class="b('info-block')">
      <div :class="b('info-block-left')">
        <div :class="b('name-city')">
          <p :class="b('product-name')">{{ product.name }}</p>
          <p :class="b('product-city')">{{ product.city || 'Москва' }}</p>
        </div>
        <div :class="b('icons-block')">
          <SvgIcon
            :class="[b('delete-icon'), b('desktop')]"
            name="delete"
            @click="isDeleteModalOpened = true"
          />
          <SvgIcon
            :class="[
              b('heart-icon'),
              b('desktop'),
              { [b('heart-icon--is-active')]: isIconHeartActive },
            ]"
            name="heart"
            @click="onHeartIcon"
          />
        </div>
      </div>
      <p :class="[b('product-price'), b('mobile')]">
        от {{ localProduct.price.price }} ₽
      </p>
      <div :class="b('actions')">
        <SvgIcon
          :class="[b('delete-icon'), b('mobile')]"
          name="delete"
          @click="isDeleteModalOpened = true"
        />
        <SvgIcon
          :class="[
            b('heart-icon'),
            b('mobile'),
            { [b('heart-icon--is-active')]: isIconHeartActive },
          ]"
          name="heart"
          @click="onHeartIcon"
        />
        <div :class="b('for-desktop')">
          <p :class="[b('product-price'), b('desktop')]">
            от {{ localProduct.price.price }} ₽
          </p>
          <ButtonCount
            :model-value="quantity"
            :min="0"
            :max="10"
            :bg-color="ButtonCountBgColors.LightGray"
            :class="b('button-count')"
            @increase="onIncrease"
            @decrease="onDecrease"
          />
        </div>
      </div>
    </div>
  </div>
  <ModalDialog v-model:show="isDeleteModalOpened" max-width="460px">
    <template #content>
      <div :class="b('delete-modal')">
        <h1 :class="b('title')">Удаление товара</h1>
        <p :class="b('text')">
          Вы уверены, что хотите удалить этот товар из корзины?
        </p>
        <div :class="b('buttons-block')">
          <UiButton
            :class="b('button')"
            name="Удалить"
            :size="BtnSizes.Large"
            @click="onDelete"
          />
          <UiButton
            :class="b('button')"
            name="Отмена"
            :color="BtnColors.GhostLavender"
            :size="BtnSizes.Large"
            @click="isDeleteModalOpened = false"
          />
        </div>
      </div>
    </template>
  </ModalDialog>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import {
  ProductImage,
  ProductImageSizes,
} from '~/features/product/card/shared/image';
import { UiCheckbox } from '~/shared/ui/checkbox';
import { SvgIcon } from '~/shared/ui/svg';
import { ButtonCount } from '~/shared/ui/ui-button/button-count';
import { ButtonCountBgColors } from '~/shared/ui/ui-button/button-count/model';
import { ModalDialog } from '~/shared/ui/modal/dialog';
import { UiButton } from '~/shared/ui/ui-button/button';
import { BtnSizes, BtnColors } from '~/shared/ui/ui-button/button/model';
import { useStyle } from '~/shared/lib/style';
import {
  OrderItemType,
  type CheckoutProduct,
} from '~/entities/checkout/model/server-model';
import { useCartStore } from '~/entities/cart/store';
import { useFavoriteStore } from '~/entities/favorite/store';

interface ProductCardProps {
  product: CheckoutProduct;
  index: number;
  withBorder?: boolean;
}

const cartStore = useCartStore();
const favoriteStore = useFavoriteStore();
const props = defineProps<ProductCardProps>();
const localProduct = ref({ ...props.product });
const isDeleteModalOpened = ref(false);

const quantity = computed(() => {
  const item = cartStore.getItemById(props.product.id);
  return item?.quantity || 0;
});

const emit = defineEmits<{
  (e: 'update:product', value: ProductCardProps['product']): void;
}>();

const checked = computed<boolean>({
  get: () => props.product.checked ?? false,
  set: (val) => emit('update:product', { ...props.product, checked: val }),
});

const isIconHeartActive = computed<boolean>(() => {
  if (!localProduct.value?.url) return false;

  const productType = localProduct.value.url.includes('bundle')
    ? 'bundleIds'
    : 'productIds';

  return favoriteStore.favoriteItems[productType].includes(
    localProduct.value.url,
  );
});

async function onDelete() {
  const dataDecrease: any = {
    id: props.product.id,
    quantity: -props.product.quantity,
    type: 'PRODUCT',
  };

  await cartStore.updateProduct(dataDecrease);
  await cartStore.fetchInitialState();

  isDeleteModalOpened.value = false;
}

function onIncrease() {
  cartStore.changeCount(props.product.id, 1, OrderItemType.PRODUCT);
}

function onDecrease() {
  cartStore.changeCount(props.product.id, -1, OrderItemType.PRODUCT);
}

async function onHeartIcon() {
  if (!localProduct.value?.url) return;

  await favoriteStore.toggleFavorite(localProduct.value.url);
}

const { b } = useStyle('cart-card-item');
</script>

<style scoped lang="scss">
$block: 'cart-card-item';

.#{$block} {
  width: 100%;
  display: flex;
  gap: 4px;
  padding: 16px 0;

  @include small-desktop {
    padding: 32px 0;
  }

  &__checkbox {
    width: 20px;
    height: 20px;
  }

  &__image-block {
    display: flex;
    flex-direction: column;
    gap: 8px;

    @include small-desktop {
      gap: 12px;
    }
  }

  &__image-container {
    width: 100px;
    height: 100px;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  &__article-text {
    font-size: 8px;
    line-height: 130%;
    color: color(text-sc-two);

    @include small-desktop {
      font-size: 12px;
    }
  }

  &__info-block {
    width: 100%;
  }

  &__info-block-left {
    display: flex;
    justify-content: space-between;
  }

  &__name-city {
    width: 100%;

    @include small-desktop {
      max-width: 528px;
    }
  }

  &__icons-block {
    display: none;

    @include small-desktop {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 12px;
    }
  }

  &__product-name {
    font-weight: 600;
    font-size: 14px;
    line-height: 130%;
    color: color(dark-violet);

    @include small-desktop {
      font-size: 16px;
      line-height: 140%;
    }
  }

  &__product-city {
    font-weight: 500;
    font-size: 12px;
    line-height: 130%;
    color: color(dark-grey);
    margin-top: 2px;

    @include small-desktop {
      font-size: 14px;
      margin-top: 8px;
    }
  }

  &__product-price {
    font-weight: 600;
    font-size: 16px;
    line-height: 120%;
    margin-top: 4px;
    color: color(dark-violet);

    @include small-desktop {
      font-weight: 700;
      font-size: 24px;
      line-height: 120%;
      margin-top: unset;
    }
  }

  &__actions {
    display: flex;
    align-items: center;
    margin-top: 4px;

    @include small-desktop {
      margin-top: 24px;
    }
  }

  &__heart-icon {
    margin-left: 14px;
    margin-right: 2px;

    @include small-desktop {
      margin: unset;
    }
  }

  &__delete-icon,
  &__heart-icon {
    color: color(dark-grey);
    fill: color(white);
    cursor: pointer;

    &--is-active {
      color: color(amethyst-purple);
      fill: color(amethyst-purple);
    }
  }

  &__for-desktop {
    @include small-desktop {
      width: 100%;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
  }

  &__button-count {
    width: 100%;
    max-width: 127px;
    @include small-desktop {
      max-width: 152px;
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

  &__title {
    color: color(dark-violet);
    font-size: 18px;
    font-weight: 600;
    line-height: 120%;

    @include small-desktop {
      font-size: 24px;
      font-weight: 700;
    }
  }

  &__text {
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

  &__mobile {
    @include small-desktop {
      display: none;
    }
  }

  &__desktop {
    display: none;

    @include small-desktop {
      display: block;
    }
  }

  &__with-border {
    border-bottom: 1px solid color(grey-line);
  }
}
</style>
