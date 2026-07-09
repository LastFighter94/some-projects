<template>
  <div v-if="price" :class="b(true)">
    <div
      v-if="renderSeoBlock"
      :class="b('row', { label: true })"
      itemprop="offers"
      itemscope
      itemtype="http://schema.org/Offer"
    >
      <span :style="isGzTheme ? `display:block` : 'display:none'">Цена:</span>
      <link itemprop="url" :href="getMetaUrl(pageUrl)" />
      <meta
        v-if="price && price.price"
        itemprop="price"
        :content="String(price.price)"
      />
      <meta itemprop="priceCurrency" content="RUB" />
      <meta itemprop="availability" content="https://schema.org/InStock" />
    </div>
    <div v-else :class="b('row', { label: true })">
      <span :style="isGzTheme ? `display:block` : 'display:none'">Цена:</span>
    </div>

    <div
      v-if="
        customerPrice && customerPrice.rate && customerPrice.priceNoDiscount
      "
      :class="b('row')"
    >
      <ProductChip
        v-if="isGzTheme && discountPercent"
        :type="ProductChipType.RECOMMEND"
        :label="discountPercent"
      />
      <p :class="b('row-old-price')">
        {{ formatCurrency(customerPrice.priceNoDiscount) }}
      </p>
      <ProductChip
        v-if="!isGzTheme && discountPercent"
        :type="ProductChipType.DISCOUNT"
        :label="discountPercent"
      />
    </div>

    <div :class="b('row')">
      <UiPrice
        :price="price.price"
        :bonuses="bonuses"
        :view="PriceViews.SECONDARY"
      />
    </div>
    <p :class="b('text')">{{ $t('noteAboutPrice') }}</p>
    <ProductPriceAction
      :id="id"
      :price="price"
      :type="type"
      :data-for-analytics="dataForAnalytics"
    />
  </div>
</template>

<script setup lang="ts">
import { computed, PropType } from 'vue';
import { useRequestURL, useRuntimeConfig } from 'nuxt/app';
import { useStyle } from '@/shared/lib/style';
import { ProductChip, ProductChipType } from '@/features/product/chip';
import { UiPrice } from '@/shared/ui/price';
import { ProductPriceAction } from '../price-action';
import { formatCurrency } from '@/shared/lib/formatter';
import { ProductExpirationDateType, ProductPriceDto } from '@/entities/product';
import { PriceViews } from '@/shared/ui/price/model';
import { GtmEventForCart } from '@/features/analytics/gtm';
import { calcPercent } from '@/features/product/card';
import { getMetaUrl } from '@/shared/config/seo.ts';
import { OrderItemType } from '@/entities/checkout';

const {
  public: { isGzTheme },
} = useRuntimeConfig();
const pageUrl = useRequestURL();
const props = defineProps({
  id: {
    type: String,
    default: '',
  },
  bonuses: {
    type: Number,
    default: 0,
  },
  type: {
    type: String as PropType<OrderItemType>,
    default: OrderItemType.PRODUCT,
  },
  price: {
    type: Object as PropType<ProductPriceDto | null>,
    default: () => null,
  },
  dataForAnalytics: {
    type: Object as PropType<GtmEventForCart | null>,
    default: () => null,
  },
  renderSeoBlock: {
    type: Boolean,
    default: true,
  },
});

const { b } = useStyle('product-price');
const customerPrice = computed(() =>
  props.price && props.price.type === ProductExpirationDateType.CUSTOMER
    ? props.price
    : null,
);
const discountPercent = computed(() => {
  if (!customerPrice.value) {
    return 0;
  }

  const percent = calcPercent(
    customerPrice.value.priceNoDiscount as number,
    customerPrice.value.price,
  );

  return `-${percent}%`;
});
</script>

<style scoped lang="scss">
$block: product-price;
.#{$block} {
  &__row {
    display: flex;
    align-items: center;
    column-gap: 4px;
  }

  &__row-old-price {
    font-size: 14px;
    line-height: 20px;
    color: color(grey-dim);
    text-decoration: line-through;
    text-decoration-color: color(red-plus);
  }

  &__text {
    @include fontCapture;
    margin-top: 8px;
  }
}

.#{$block}--theme--gz {
  margin: 10px;

  @include small-desktop {
    margin: 0;
  }

  .#{$block} {
    &__text {
      color: color(lava);
    }

    &__row {
      &--label {
        @include fontMedRegular;
        width: 100%;
      }
    }
  }
}

.#{$block}--theme--366 {
  margin: 10px;

  @include over-desktop {
    margin: 16px 24px;
  }

  .#{$block} {
    &__row-old-price {
      text-decoration-color: color(secondary);
      color: color(grey-dim);
      font-size: 20px;
      font-weight: 700;
      line-height: 28px;
    }

    &__text {
      color: color(secondary);
    }
  }
}
</style>
