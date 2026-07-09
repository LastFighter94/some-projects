<template>
  <div :class="b(true)">
    <h2 :class="b('title')">Оплата и способы получения</h2>

    <div :class="b('content')">
      <p
        v-if="stock?.storesQuantity"
        :class="b('content-text')"
        @click="onPharmaciesClick('shop')"
      >
        Сегодня в
        <span :class="b('content-text-primary')">
          {{ stock.storesQuantity }} {{ availablePharmacy }}
        </span>
      </p>
      <p
        v-if="stock?.storesQuantityPartner"
        :class="b('content-text')"
        @click="onPharmaciesClick('warehouse')"
      >
        Через 1-2 дня в
        <span :class="b('content-text-primary')">
          {{ stock?.storesQuantityPartner }}
          {{ availablePharmacyPartner }}
        </span>
      </p>
      <p :class="b('content-text')">
        Оплата наличными или картой при получении
      </p>
    </div>

    <div v-if="deliveryAvailable" :class="b('bottom')">
      <p :class="b('content-text')"><b>Доставка на дом</b> курьером сегодня,</p>
      <p :class="b('content-text')">Оплата картой онлайн.</p>
    </div>

    <AvailableProductsMap
      v-if="showMap"
      :pharmacies="currentPharmacies"
      :is-loading="isLoading"
      @close="onCloseMap"
    />
  </div>
</template>

<script setup lang="ts">
import { computed, defineAsyncComponent, PropType } from 'vue';
import { useStyle } from '@/shared/lib/style';
import declensionOfNum from '@/shared/lib/declension-of-num';
import { AVAILABLE_PHARMACY_LOCALE } from '@/shared/config';
import { StoreQuantity } from '@/entities/stores';
import { LabelDto } from '@/entities/product';
import { useProductsInStock } from '@/features/product/list';
import { ProductListMapEventType } from '@/features/product/list/model';

const AvailableProductsMap = defineAsyncComponent(
  () => import('@/features/product/available-products-map/component.vue'),
);

const props = defineProps({
  stock: {
    type: Object as PropType<StoreQuantity | null>,
    default: () => null,
  },
  recipeChip: {
    type: Object as PropType<LabelDto | null>,
    default: () => null,
  },
  id: {
    type: String,
    default: '',
  },
  deliveryAvailable: {
    type: Boolean,
    default: false,
  },
});

const {
  public: { isDefaultTheme },
} = useRuntimeConfig();

const { showMap, currentPharmacies, isLoading, onCloseMap, onOpenMap } =
  useProductsInStock();

function onPharmaciesClick(type: ProductListMapEventType) {
  emits('scroll-to-map');
  // if (isDefaultTheme) {
  //   emits('scroll-to-map');
  // } else {
  //   onOpenMap(props.id, type, true);
  // }
}

const availablePharmacy = computed(() =>
  declensionOfNum(props.stock?.storesQuantity || 0, AVAILABLE_PHARMACY_LOCALE),
);

const availablePharmacyPartner = computed(() =>
  declensionOfNum(
    props.stock?.storesQuantityPartner || 0,
    AVAILABLE_PHARMACY_LOCALE,
  ),
);

const emits = defineEmits(['scroll-to-map']);
const { b } = useStyle('product-info-tablet');
</script>

<style scoped lang="scss">
$block: 'product-info-tablet';

.#{$block} {
  display: none;

  @include small-desktop {
    max-width: 380px;
    display: flex;
    flex-direction: column;
  }

  &__title {
    font-size: 16px;
    font-style: normal;
    font-weight: 700;
  }

  &__content {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  &__content-text {
    color: color(mine-shaft);
    font-size: 14px;
    line-height: 20px;
  }
  &__content-text-primary {
    font-size: 14px;
    line-height: 20px;
    font-weight: 700;
    cursor: pointer;
  }
}
.#{$block}--theme--gz {
  row-gap: 16px;
  .#{$block} {
    &__content-text-primary {
      color: color(primary);
    }
  }
}
.#{$block}--theme--366 {
  row-gap: 12px;
  .#{$block} {
    &__content {
      border-bottom: 1px solid color(grey-whisper);
      border-top: 1px solid color(grey-whisper);
      padding: 12px 0;
    }

    &__content-text-primary {
      color: color(raiden-blue);
    }
  }
}
</style>
