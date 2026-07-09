<template>
  <div :class="b(true)">
    <!-- контейннер в моб версии становится абсолютным -->
    <div :class="b('wrp', true)">
      <FormButton
        v-if="isShowFirstButton"
        :size="ButtonSize.LARGE"
        :style-type="isDefaultTheme ? ButtonStyle.FILLED : ButtonStyle.BORDER"
        :is-loading="isLoading"
        :class="b('button', { first: true, nowrap: !isDefaultTheme })"
        @click="onToggleButton"
      >
        {{ isDefaultTheme ? 'Купить' : 'Купить в 1 клик' }}
      </FormButton>
      <ProductDetailedCounter
        v-if="count"
        :count="count"
        :is-loading="isLoading"
        @add="add"
        @remove="remove"
      />
      <FormButton
        v-if="isShowSecondButton"
        :size="ButtonSize.LARGE"
        :style-type="isDefaultTheme ? ButtonStyle.BORDER : ButtonStyle.FILLED"
        :class="b('button', { last: true })"
        :is-loading="isLoading"
        @click="onClickBuy"
      >
        {{ isDefaultTheme ? 'Купить в 1 клик' : 'В корзину' }}
      </FormButton>
    </div>

    <!-- кнопка для моб версии 366 -->
    <FormButton
      v-if="isShowSecondButton && isDefaultTheme"
      :size="ButtonSize.LARGE"
      :style-type="ButtonStyle.BORDER"
      :class="b('button', { mobile: true })"
      :is-loading="isLoading"
      @click="onClickBuy"
    >
      Купить в 1 клик
    </FormButton>
  </div>
</template>

<script setup lang="ts">
import { computed, PropType } from 'vue';
import { useRuntimeConfig } from 'nuxt/app';
import { useStyle } from '@/shared/lib/style';
import { ButtonSize, ButtonStyle, FormButton } from '@/shared/ui/form/button';
import { useCartStore } from '@/entities/cart';
import { ProductDetailedCounter } from '@/features/product/detailed-counter';
import { ProductExpirationDateType, ProductPriceDto } from '@/entities/product';
import { GtmEventForCart } from '@/features/analytics/gtm';
import { OrderItemType } from '@/entities/checkout';

const props = defineProps({
  id: {
    type: String,
    default: '',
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
});

const cartStore = useCartStore();
const { count, isLoading, addByParams, removeByParams } = cartStore.useButtons({
  id: props.id,
  itemType: props.type,
});

const isShowFirstButton = computed(() => {
  if (count.value) {
    return false;
  }

  const isCustomerPrice =
    props.price && props.price.type === ProductExpirationDateType.CUSTOMER;

  return !(isDefaultTheme && !isCustomerPrice);
});

const isShowSecondButton = computed(() => {
  if (count.value) {
    return false;
  }

  const isCustomerPrice =
    props.price && props.price.type === ProductExpirationDateType.CUSTOMER;

  return !(!isDefaultTheme && !isCustomerPrice);
});

function add() {
  addByParams(
    {
      id: props.id,
      type: props.type,
      quantity: 1,
    },
    props.dataForAnalytics,
  );
}

function remove() {
  removeByParams(
    {
      id: props.id,
      type: props.type,
      quantity: 1,
    },
    props.dataForAnalytics,
  );
}

const {
  public: { isDefaultTheme },
} = useRuntimeConfig();

const onToggleButton = () => {
  if (isDefaultTheme) {
    add();
  } else {
    scrollToMap();
  }
};

function onClickBuy() {
  if (isDefaultTheme) {
    scrollToMap();
  } else {
    add();
  }
}

function scrollToMap() {
  const element = document.querySelector('.product-map-main-section');
  element?.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

const { b } = useStyle('product-price-action');
</script>

<style scoped lang="scss">
$block: product-price-action;
$block-wrp: #{$block}__wrp;
.#{$block-wrp} {
  position: fixed;
  bottom: 0;
  left: 0;
  width: 100%;
  z-index: 29;
}

.#{$block-wrp}--theme--gz {
  display: flex;
  gap: 16px;
  padding: 12px;
  box-shadow: 1px 0 8px rgba(0, 0, 0, 0.15);
  background-color: color(white-light);

  @include small-desktop {
    box-shadow: none;
    flex-direction: row;
    margin-top: 16px;
    padding: 16px 0 0;
    border-top: 1px solid color(grey-whisper);
    position: static;
    display: flex;
    gap: 16px;
    z-index: auto;
  }

  .#{$block} {
    &__button {
      &--nowrap {
        white-space: nowrap;
      }
    }
  }
}

.#{$block-wrp}--theme--366 {
  padding: 12px 16px;
  background-color: color(white-light, 0.88);

  @include tablet {
    position: static;
    display: flex;
    gap: 16px;
    z-index: auto;
  }

  @include tablet {
    padding: 0;
    margin-top: 20px;
    flex-direction: column;
  }

  .#{$block} {
    &__button {
      &--first {
        width: 100%;
      }
      &--last {
        display: none;

        @include tablet {
          display: flex;
        }
      }
    }
  }
}

.#{$block}--theme--366 {
  .#{$block} {
    &__button {
      &--mobile {
        width: 100%;
        margin-top: 10px;

        @include tablet {
          display: none;
        }
      }
    }
  }
}
</style>
