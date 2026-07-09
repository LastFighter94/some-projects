<template>
  <div
    v-if="storesQuantity || (isDefaultTheme && warehousesQuantity)"
    :class="b(true)"
  >
    <div v-if="storesQuantity" :class="b('link')" @click="openMap('shop')">
      {{
        `${$t('product.card.availablePharmacies')} ${storesQuantity} ${availablePharmacy}`
      }}
    </div>
    <div
      v-if="isDefaultTheme && warehousesQuantity"
      :class="b('link')"
      @click="openMap('warehouse')"
    >
      {{
        `${$t('product.card.availableStock')} ${warehousesQuantity} ${availableStock}`
      }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useStyle } from '@/shared/lib/style.ts';
import declensionOfNum from '@/shared/lib/declension-of-num.ts';
import { AVAILABLE_PHARMACY_LOCALE } from '@/shared/config';
import { ProductListMapEvent, ProductListMapEventType } from '../../model.ts';

const {
  public: { isDefaultTheme },
} = useRuntimeConfig();
const { b } = useStyle('pharmacy');

const props = defineProps({
  productId: {
    type: String,
    default: '',
  },
  pickupStoresCount: {
    type: Number,
    default: 0,
  },
  shipToStoresCount: {
    type: Number,
    default: 0,
  },
});
const emit = defineEmits<ProductListMapEvent>();

const storesQuantity = computed(() => {
  const store = props.shipToStoresCount || 0;

  // для 366
  if (isDefaultTheme) {
    return store;
  }

  // для гз
  return store + (props.pickupStoresCount || 0);
});

const warehousesQuantity = computed(() => props.pickupStoresCount || 0);

const availablePharmacy = computed(() =>
  declensionOfNum(storesQuantity.value, AVAILABLE_PHARMACY_LOCALE),
);
const availableStock = computed(() =>
  declensionOfNum(warehousesQuantity.value, AVAILABLE_PHARMACY_LOCALE),
);

function openMap(type: ProductListMapEventType) {
  emit('open-map', type);
}
</script>

<style scoped lang="scss">
$block: pharmacy;

.#{$block} {
  &__link {
    position: relative;
    color: color(primary);
    cursor: pointer;
  }
}

.#{$block}--theme--366 {
  .#{$block}__link {
    @include hover {
      color: color(primary-hover);
    }
  }
}

.#{$block}--theme--gz {
  .#{$block}__link {
    padding-left: 8px;

    &::before {
      content: '';
      position: absolute;
      top: 0;
      bottom: 0;
      left: 0;
      margin: auto;
      width: 3px;
      height: 3px;
      border-radius: 50%;
    }

    @include hover {
      color: color(orange-txt);

      &::before {
        background-color: color(orange-txt);
      }
    }
  }
}
</style>
