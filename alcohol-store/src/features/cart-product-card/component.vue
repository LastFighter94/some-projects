<template>
  <div :class="b('', { 'full-width': !!fullWidth })">
    <div v-if="imageUrl" :class="b('image-container')">
      <img
        v-if="typeof imageUrl === 'string'"
        :class="b('image')"
        :src="imageUrl"
        alt="image"
      />
      <ProductImage v-else :poster="imageUrl" :class="b('image')" />
    </div>
    <div
      :class="
        b('description', { isDisplayWithoutPrice: props.isDisplayWithoutPrice })
      "
    >
      <p :class="b('description-text')">
        {{ country }}
      </p>
      <p :class="b('secondary-text')">
        {{ name }}
      </p>
      <p v-if="!isDisplayWithoutPrice" :class="b('text')">
        {{ count }} шт • {{ formatCurrency(singlePrice ?? 0) }}/шт
      </p>
    </div>
    <p v-if="!isDisplayWithoutPrice" :class="b('price')">
      {{ formatCurrency(totalPrice) }}
    </p>
    <p v-else :class="b('count')">{{ count }} шт</p>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useStyle } from '~/shared/lib/style';
import type { FileDto } from '~/entities/product';
import { ProductImage } from '~/features/product/card/shared/image';
import { formatCurrency } from '~/shared/lib/formatter/currency.ts';

const props = defineProps<{
  imageUrl?: string | FileDto | null;
  country?: string | null;
  name?: string | null;
  count?: number | null;
  singlePrice?: number | null;
  isDisplayWithoutPrice?: boolean;
  fullWidth?: boolean;
}>();

const totalPrice = computed(() => {
  return (props.count ?? 0) * (props.singlePrice ?? 0);
});

const { b } = useStyle('cart-product-card');
</script>

<style scoped lang="scss">
$block: 'cart-product-card';

.#{$block} {
  display: flex;
  padding: 10px 0;

  @include tablet {
    max-width: 560px;
  }

  @include tablet {
    padding: 16px 0;
  }

  &__image-container {
    padding: 11px 9px;

    @include tablet {
      padding: 10px;
    }
  }

  &__image {
    width: 26px;
    height: 50px;

    @include tablet {
      width: 80px;
      height: 80px;
    }
  }

  &__description {
    margin: 0 12px 0 6px;

    &-text {
      display: -webkit-box;
      -webkit-box-orient: vertical;
      -webkit-line-clamp: 1;
      align-self: stretch;
      overflow: hidden;
      color: color(dark-grey);
      text-overflow: ellipsis;
      font-size: 12px;
      font-weight: 500;
      line-height: 130%;

      @include tablet {
        font-size: 14px;
      }
    }

    &--isDisplayWithoutPrice {
      display: flex;
      flex-direction: column;
      justify-content: center;
    }
  }

  &__secondary-text {
    margin-top: 2px;
    color: color(dark-violet);
    font-size: 12px;
    font-weight: 600;
    line-height: 130%;

    @include tablet {
      margin-top: 6px;
      font-size: 14px;
    }
  }

  &__text {
    margin-top: 8px;
    color: color(dark-grey);
    font-size: 12px;
    font-weight: 500;
    line-height: 130%;

    @include tablet {
      margin-top: 20px;
      font-size: 14px;
    }
  }

  &__price,
  &__count {
    min-width: 70px;
    text-align: right;
    color: color(dark-violet);
    font-size: 14px;
    font-weight: 600;
    line-height: 130%;

    @include tablet {
      font-size: 16px;
      line-height: 140%;
    }
  }

  &__count {
    margin-top: 15px;
    font-weight: 400;
  }
}

.#{$block}--full-width {
  max-width: 100%;

  .#{$block}__description {
    flex-grow: 1;
  }
}
</style>
