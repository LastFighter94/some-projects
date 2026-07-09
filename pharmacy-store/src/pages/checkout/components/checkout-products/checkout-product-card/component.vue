<template>
  <div :class="b(true)">
    <div :class="b('left')">
      <NuxtLink :to="routerPath.productId(url)" @click="goDetailedPage">
        <ProductImage
          :poster="mainImage"
          :size="ProductImageSizes.XS"
          :class="b('product-image')"
        />
      </NuxtLink>
    </div>
    <div :class="b('description')">
      <div :class="b('content-wrp')">
        <div :class="b('labels')">
          <span
            v-for="(label, index) in props.labels"
            :key="index"
            :class="b('deliver')"
            :style="getLabelBackground(label?.colorBackground)"
          >
            {{ getLabelName(label) }}
          </span>
        </div>
        <NuxtLink
          :class="b('title')"
          :to="routerPath.productId(url)"
          @click="goDetailedPage"
        >
          {{ props.name }}
        </NuxtLink>
        <p :class="b('recipe-text')">
          {{ props.prescription ? $t('checkout.isRecipe') : '' }}
        </p>
        <div :class="b('action-desktop')">
          <p :class="b('favorite')" @click="toggleFavorite">
            {{ isFavorite ? 'В избранном' : $t('checkout.addToFavorite') }}
          </p>
          <p :class="b('delete')" @click="deleteProduct">
            {{ $t('checkout.delete') }}
          </p>
        </div>
      </div>
      <div :class="b('price')">
        <div :class="b('price-amount')">
          <UiPrice
            :is-flexed="true"
            price-value-class="font-color-black"
            :price="totalPrice"
            :discount-price="
              totalPrice !== totalDiscountPrice ? totalDiscountPrice : 0
            "
          >
            <ProductChip
              :type="ProductChipType.DISCOUNT"
              :data="{ percent: discountPercent }"
            />
          </UiPrice>
        </div>

        <div :class="b('footer')">
          <FormCounter
            :class="b('footer-counter')"
            button-class="background-grey"
            icon-height="16"
            icon-width="16"
            :text="String(props.quantity)"
            :price-per-item="props.price.price"
            :show-total-price="false"
            @add="add"
            @remove="remove"
          />
          <div :class="b('action-mobile')">
            <UiIcon
              :key="Boolean(isFavorite) ? 'fav' : 'unfav'"
              :name="Boolean(isFavorite) ? IconName.HEART : IconName.HEART_V2"
              width="24"
              height="24"
              :class="b('favorite-icon')"
              @click="toggleFavorite"
            />
            <UiIcon
              :name="IconName.BIN"
              width="40"
              height="40"
              :class="b('bin-icon')"
              @click="deleteProduct"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { ProductChipType, ProductChip } from '@/features/product/chip';
import { UiIcon, IconName } from '@/shared/ui/icon';
import { UiPrice } from '@/shared/ui/price';
import { FormCounter } from '@/shared/ui/form/counter';
import { useStyle } from '@/shared/lib/style';
import { CheckoutProduct } from '@/entities/checkout';
import { useCheckoutStore } from '@/entities/checkout/store';
import {
  ProductImage,
  ProductImageSizes,
} from '@/features/product/card/shared/image';
import { useFavoriteStore } from '@/entities/favorite/store.ts';
import { routerPath } from '@/router';
import { LabelDto } from '@/entities/product';
import { GtmTypesSectionNames, gtmEvent } from '@/features/analytics/gtm';
import { calcPercent } from '@/features/product/card';

const props = defineProps<
  CheckoutProduct & { position: number; id: string; type: string }
>();

const checkoutStore = useCheckoutStore();
const favoriteStore = useFavoriteStore();

const isFavorite = computed(() => {
  return (
    favoriteStore.favoriteItems.productIds.includes(props.url) ||
    favoriteStore.favoriteItems.bundleIds.includes(props.url)
  );
});

const totalPrice = computed(() => {
  return props.price.price * Number(props.quantity);
});

const totalDiscountPrice = computed(() => {
  if (props.price.priceNoDiscount) {
    return (props.price.priceNoDiscount || 0) * Number(props.quantity);
  }

  return (props.price.originalPrice || 0) * Number(props.quantity);
});

const discountPercent = computed(() => {
  return calcPercent(totalDiscountPrice.value, totalPrice.value) * -1;
});

function getLabelName(label: LabelDto) {
  return label.code === 'recipe' ? 'Рецептурный препарат' : label.name;
}

function add(): void {
  checkoutStore.changeCount(props.id, 1, props.position, props.type);
}

function remove(): void {
  checkoutStore.changeCount(props.id, -1, props.position, props.type);
}

function getLabelBackground(backgroundColor?: string) {
  return {
    background: backgroundColor || '#005AAB',
  };
}

function deleteProduct() {
  checkoutStore.changeCount(
    props.id,
    props.quantity * -1,
    props.position,
    props.type,
  );
}

function toggleFavorite() {
  favoriteStore.toggleFavorite(props.url);
}

function goDetailedPage() {
  const discount = props.price.priceNoDiscount
    ? props.price.priceNoDiscount - props.price.price
    : 0;

  gtmEvent.click({
    ...props,
    dataForAnalytics: {
      manufacturer: '',
      productExtId: props.extId,
      productName: props.name,
      discount,
      sectionName: GtmTypesSectionNames.CHECKOUT,
      positionInSection: props.position,
      couponCode: checkoutStore.state.couponCode,
    },
    price: {
      value: props.price.price,
      discount: {
        byNum: discount,
        byPercent: 0,
      },
    },
  });
}

const { b } = useStyle('checkout-product-card');
</script>

<style scoped lang="scss">
$block: 'checkout-product-card';

.#{$block} {
  display: flex;
  gap: 16px;
  padding: 20px 0;

  @include tablet {
    padding: 20px 0 20px 16px;
  }

  &__product-image {
    width: 80px;
    height: 80px;
  }

  &__labels {
    display: flex;
    gap: 10px;
  }

  &__deliver {
    @include fontBoldCapture;
    color: color(white-light);
    padding: 2px 8px;
    border-radius: 8px;
    background: color(primary);
  }

  &__title {
    display: block;
    @include fontBoldRegular;
    margin-top: 8px;
    color: currentColor;
    text-decoration: none;
    transition: color 0.25s;

    @include tablet {
      margin-top: 4px;
    }

    @include hover {
      color: color('secondary');
    }
  }

  &__recipe-text {
    color: color(secondary);
    @include fontCapture();

    @include tablet {
      margin-top: 4px;
    }
  }

  &__description {
    display: flex;
    flex-direction: column;
    gap: 12px;
    width: 100%;

    @include tablet {
      flex-direction: row;
      justify-content: space-between;
      width: 100%;
    }
  }

  &__action-desktop {
    display: none;

    @include tablet {
      @include fontCapture(20px);
      display: flex;
      color: color(primary);
      margin-top: 8px;
    }
  }

  &__action-mobile {
    display: flex;
    gap: 24px;

    @include tablet {
      display: none;
    }
  }

  &__favorite {
    padding-right: 10px;
    position: relative;

    @include hover {
      color: color('secondary');
    }

    &::after {
      content: '';
      position: absolute;
      right: 0;
      bottom: 3px;
      width: 1px;
      height: 13px;
      background-color: #999;
    }
  }

  &__delete {
    padding-left: 10px;

    @include hover {
      color: color('secondary');
    }
  }

  &__price {
    display: flex;
    flex-direction: column;
    gap: 12px;

    @include desktop {
      flex-direction: row;
      width: 250px;
      gap: 0;
    }
  }

  &__footer {
    display: flex;
    justify-content: space-between;
    align-items: center;

    @include desktop {
      order: 1;
      align-items: flex-start;
      width: 132px;
    }
  }

  &__footer-counter {
    @include desktop {
      width: 132px;
    }
  }

  &__price-amount {
    @include small-tablet {
      display: flex;
      justify-content: flex-end;
    }

    @include desktop {
      order: 2;
      flex: 1;
    }
  }

  &__content-wrp {
    @include desktop {
      flex: 1;
    }
  }
}

.#{$block}--theme--gz {
  .#{$block} {
    &__favorite-icon {
      width: 24px !important;
      height: 24px !important;
      color: color(grey-nobel);
      @include hover;
    }

    &__bin-icon {
      width: 24px !important;
      height: 24px !important;
      color: color(grey-nobel);
      @include hover;
    }

    &__footer-counter {
      background: color(white-light);
    }
  }
}

.#{$block}--theme--366 {
  .#{$block} {
    &__favorite-icon {
      width: 24px !important;
      height: 24px !important;
      color: color(grey-nobel);
      @include hover;
    }

    &__bin-icon {
      width: 24px !important;
      height: 24px !important;
      color: color(grey-nobel);
      @include hover;
    }
  }

  :deep(.form-counter__text) {
    @include fontBoldSmall(16px);
  }
}
</style>
