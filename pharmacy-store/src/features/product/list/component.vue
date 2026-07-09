<template>
  <div :class="b(true, { 'display-grid': isGrid && isGzTheme })">
    <template v-for="(item, i) in products" :key="item.id + item.title">
      <template v-if="i === INDEX_SHOW_AD">
        <div :id="adContainerId" :class="b('ya-container')" />
        <div :id="adContainerMobileId" :class="b('ya-container-mobile')" />
      </template>

      <ProductCardRow
        v-bind="item"
        :is-desktop="isDesktop"
        :is-grid="isGrid && isGzTheme"
      >
        <template #body-footer>
          <AvailabilityPharmacy
            v-if="isDefaultTheme"
            :product-id="item.id"
            :pickup-stores-count="item.pickupStoresCount"
            :ship-to-stores-count="item.shipToStoresCount"
            @open-map="onOpenMap(item.id, $event)"
          />
        </template>
      </ProductCardRow>
    </template>

    <AvailableProductsMap
      v-if="showMap"
      :pharmacies="currentPharmacies"
      :is-loading="isLoading"
      @close="onCloseMap"
    />
  </div>
</template>

<script setup lang="ts">
import { defineAsyncComponent, PropType } from 'vue';
import { useRuntimeConfig } from 'nuxt/app';
import { ProductCardData, ProductCardRow } from '@/features/product/card';
import AvailabilityPharmacy from './components/availability-pharmacy/component.vue';
import { useProductsInStock } from './composables/use-products-in-stock.ts';
import { useStyle } from '@/shared/lib/style.ts';
import { routerName } from '@/router';
import { sendYandexAdEvent } from '@/utils/sendYandexAdEvent';

const {
  public: { isGzTheme, isDefaultTheme },
} = useRuntimeConfig();

const AvailableProductsMap = defineAsyncComponent(
  () => import('@/features/product/available-products-map/component.vue'),
);

defineProps({
  products: {
    type: Array as PropType<ProductCardData[]>,
    default: () => [],
  },
  isDesktop: {
    type: Boolean,
    default: false,
  },
  isGrid: {
    type: Boolean,
    default: false,
  },
});

const INDEX_SHOW_AD = 4;

const adContainerId = isDefaultTheme
  ? 'adfox_175579945091986156'
  : 'adfox_175580154480466156';

const adContainerMobileId = isDefaultTheme
  ? 'adfox_175579945208716156'
  : 'adfox_175580154622586156';

const adsP1 = isDefaultTheme ? 'djuqz' : 'djurr';
const adsMobileP1 = isDefaultTheme ? 'djurb' : 'djurs';

const { showMap, currentPharmacies, isLoading, onOpenMap, onCloseMap } =
  useProductsInStock();

const route = useRoute();

const { b } = useStyle('product-list');

onMounted(() => {
  if (route.name === routerName.SEARCH) {
    sendYandexAdEvent({
      adsP1,
      containerId: adContainerId,
    });

    sendYandexAdEvent({
      adsP1: adsMobileP1,
      containerId: adContainerMobileId,
    });
  }
});
</script>

<style scoped lang="scss">
$block: product-list;

.#{$block} {
  width: 100%;

  &--display-grid {
    width: 100%;

    @include tablet {
      display: grid;
      grid-template-columns: repeat(3, 33.33%);
    }

    @include over-desktop {
      grid-template-columns: repeat(4, 25%);
    }
  }

  &__ya-container {
    margin-top: 24px;
    display: none;

    @include tablet {
      display: block;
    }

    &:empty {
      display: none;
    }
  }

  &__ya-container-mobile {
    margin: 12px 0;

    @include tablet {
      display: none;
    }

    &:empty {
      display: none;
    }
  }
}
</style>
