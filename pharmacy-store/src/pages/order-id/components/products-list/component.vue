<template>
  <div :class="b(true)">
    <h2 :class="b('title')">
      В вашем заказе {{ productsList.length }}
      {{
        declensionOfNum(productsList.length, [
          'наименование',
          'наименования',
          'наименований',
        ])
      }}
      на сумму {{ formatCurrency(sum) }}
    </h2>

    <ul :class="b('products-list')">
      <li
        v-for="product in productsList"
        :key="product.product.productId"
        :class="b('product')"
      >
        <NuxtLink
          v-if="product.product?.productId"
          :class="b('image-link')"
          :to="routerPath.productId(product.product.url as string)"
        >
          <ProductImage
            :poster="product.product.mainImage"
            :class="b('view')"
          />
        </NuxtLink>

        <div :class="b('product-title-block')">
          <NuxtLink
            :to="routerPath.productId(product.product.url as string)"
            :class="b('product-title')"
          >
            {{ product.product.name }}
            <span v-if="isDefaultTheme" :class="b('mobile-cost')">
              <span :class="b('cost-number')">{{ product.price }}</span>
              x {{ product.quantity }}
            </span>
          </NuxtLink>
          <p v-if="product.product.country" :class="b('manufacturer')">
            {{ product.product.country }}
          </p>
          <p v-if="product.product.manufacturer" :class="b('manufacturer')">
            {{ product.product.manufacturer }}
          </p>
        </div>

        <p v-if="isDefaultTheme" :class="b('cost')">{{ product.price }} руб</p>
        <p :class="b('count')">
          <span :class="b('cost-number')">{{ product.price }}</span>
          x {{ product.quantity }}
        </p>
        <div
          v-if="product.priceType"
          :class="b('schedule', { 'hide-on-mobile': true })"
        >
          <!--          <span v-if="isGzTheme" :class="b('info-title')">-->
          <!--            <UiIcon-->
          <!--              :name="IconName.HISTORY_CLOCK"-->
          <!--              width="20"-->
          <!--              height="20"-->
          <!--              :class="b('icon')"-->
          <!--            />-->
          <!--            {{ $t('pharmacy.shelfLife') }}-->
          <!--          </span>-->
          {{ ProductExpirationDateForCheckout[product.priceType] }}
        </div>
        <!--        <p v-if="isGzTheme && product.expiration" :class="b('expiration')">-->
        <!--          {{ product.expiration }}-->
        <!--        </p>-->

        <div v-if="isGzTheme" :class="b('mobile-product-info')">
          <div :class="b('mobile-product-info-block')">
            <p :class="b('mobile-product-info-title')">
              {{ $t('myOrders.sum') }}
            </p>
            <p :class="b('mobile-product-info-text')">
              <span :class="b('mobile-product-info-cost-number')">
                {{ product.price }} руб
              </span>
              x {{ product.quantity }}
            </p>
          </div>

          <div v-if="product.priceType" :class="b('mobile-product-info-block')">
            <p :class="b('mobile-product-info-title')">
              <!--                          {{ $t('myOrders.expDate') }}-->
            </p>
            <p :class="b('mobile-product-info-text')">
              {{ ProductExpirationDateForCheckout[product.priceType] }}
            </p>
          </div>
        </div>
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import { PropType } from 'vue';
import { useRuntimeConfig } from 'nuxt/app';
import { useStyle } from '@/shared/lib/style';
import { routerPath } from '@/router';
import declensionOfNum from '../../../../shared/lib/declension-of-num.ts';
import { IProduct } from '@/entities/orders/model';
import { ProductImage } from '@/features/product/card/shared/image';
import { formatCurrency } from '@/shared/lib/formatter';
import { ProductExpirationDateForCheckout } from '@/entities/product';

defineProps({
  productsList: {
    type: Array as PropType<IProduct[]>,
    default: () => [],
  },
  sum: {
    type: Number,
    default: () => 0,
  },
  formattedDateWithHours: {
    type: String,
    default: '',
  },
});

const {
  public: { isDefaultTheme, isGzTheme },
} = useRuntimeConfig();

const { b } = useStyle('order-products-list');
</script>

<style scoped lang="scss">
$block: order-products-list;

.#{$block} {
  &__title {
    @include fontH4;
    line-height: normal;
    padding: 0 30px 20px 30px;
    border-bottom: 1px solid color(grey-concrete);

    @include desktop {
      @include fontMedH3;
      line-height: normal;
    }
  }

  &__products-list {
    display: flex;
    list-style-type: none;
    padding: 0;
  }

  &__image-link {
    display: contents;
  }

  &__product-image {
    height: 150px;
  }

  &__product-title {
    color: color(black-dark);
    text-decoration: none;

    @include hover {
      color: color(secondary);
    }
  }

  &__cost {
    @include fontMedRegular;
    color: color(mine-shaft);
  }

  &__count {
    @include fontCapture;
    line-height: 24px;
    color: color(grey-nobel);
  }
}

.#{$block}--theme--366 {
  .#{$block} {
    &__title {
      padding: 0 30px 20px 0;

      @include tablet {
        padding: 0 30px 20px 30px;
      }
    }

    &__product {
      width: 100%;
      border-bottom: 1px solid color(grey-concrete);
      border-right: none;
      display: flex;
      flex-direction: row;
      gap: 10px;
      padding: 15px 10px 15px 0;
      min-width: 200px;

      &:last-child {
        border-bottom: none;

        @include tablet {
          border-bottom: 1px solid color(grey-concrete);
        }
      }

      @include tablet {
        width: 25%;
        flex-direction: column;
        padding: 26px 10px 20px 26px;
        border-right: 1px solid color(grey-concrete);
        gap: 0;
      }
    }

    &__product-image {
      margin-bottom: 7px;
      object-fit: contain;
      width: 70px;

      @include tablet {
        width: auto;
      }
    }

    &__product-title {
      @include fontRegular;
      line-height: normal;
      margin-bottom: 9px;

      @include tablet {
        @include fontRegH4;
        line-height: 24px;
      }
    }

    &__products-list {
      display: flex;
      flex-direction: column;

      @include tablet {
        flex-direction: row;
      }
    }

    &__cost,
    &__count {
      display: none;

      @include tablet {
        display: inline;
      }
    }

    &__mobile-cost {
      @include fontCapture;
      line-height: 19px;
      display: block;
      margin-top: 8px;
      color: color(grey-nobel);

      @include tablet {
        display: none;
      }
    }

    &__cost-number {
      @include fontBoldCapture;
      line-height: 19px;
      color: color(black-dark);

      @include tablet {
        @include fontCapture;
        color: color(grey-nobel);
      }
    }

    &__product-title-block {
      @include tablet {
        margin-bottom: 9px;
      }
    }
  }
}

.#{$block}--theme--gz {
  .#{$block} {
    &__products-list {
      flex-direction: column;
    }

    &__info-title {
      @include small-tablet {
        display: flex;
        gap: 5px;
      }
    }

    &__schedule {
      @include fontCapture;
      line-height: 19px;
      color: color(grey-nobel);
      display: flex;
      gap: 4px;
      align-items: center;
      margin-bottom: 6px;
      flex-wrap: wrap;

      @include tablet {
        @include fontRegular;
        line-height: 24px;
        gap: 20px;
        color: unset;
      }

      &--hide-on-mobile {
        display: none;

        @include tablet {
          display: block;
        }
      }
    }

    &__product {
      width: 100%;
      border-bottom: 1px solid color(grey-concrete);
      display: flex;
      padding: 20px 24px;
      flex-wrap: wrap;

      @include tablet {
        align-items: flex-start;
        flex-wrap: nowrap;
        gap: 20px;
      }
    }

    &__product-image {
      height: 150px;
      width: 52px;
      object-fit: contain;
    }

    &__image-link {
      display: block;
      flex: 1;
    }

    &__product-title {
      @include fontMedCapture;
      line-height: normal;
      display: block;

      @include tablet {
        @include fontMedH4;
        line-height: 24px;
        margin-bottom: 9px;
      }
    }

    &__product-title-block {
      width: calc(100% - 52px);

      @include tablet {
        padding: 0 7.5px;
        width: 60%;
      }
    }

    &__count {
      display: none;

      @include tablet {
        display: block;
        @include fontRegular;
        line-height: 22px;
        flex: 4;
        color: color(mine-shaft);
        text-align: right;
        white-space: nowrap;
        padding: 0 7.5px;
      }
    }

    &__cost-number {
      @include fontBold17;
      line-height: 24px;
    }

    &__expiration {
      display: none;

      @include tablet {
        display: block;
        @include fontRegular17;
        line-height: 24px;
        text-align: right;
        flex: 6;
      }
    }

    &__manufacturer {
      @include fontCapture;
      line-height: 18px;
      color: color(grey-nobel);

      @include tablet {
        @include fontCapture;
        line-height: 22px;
        margin-bottom: 5px;
      }
    }

    &__mobile-product-info {
      display: flex;
      justify-content: space-between;
      width: 100%;
      padding: 4px 7.5px 5px;
      background: color(soft-gray);
      min-width: 270px;
      margin-top: 14px;

      @include tablet {
        display: none;
      }
    }

    &__mobile-product-info-title {
      @include fontBoldCapture;
      line-height: 19px;
      margin-bottom: 4px;
      color: color(grey-nobel);
    }

    &__mobile-product-info-text {
      @include fontCapture;
      line-height: 19px;
    }
  }
}
</style>
