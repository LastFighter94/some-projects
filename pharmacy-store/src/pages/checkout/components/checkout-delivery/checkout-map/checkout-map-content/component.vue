<template>
  <div :class="b(true)">
    <div :class="b('content')">
      <CheckoutMapFilters
        :is-take-today="isTakeToday"
        :is-all-products-in-pharmacy="isAllProductsInPharmacy"
        :is-pharmacy-opened="isPharmacyOpened"
        @update:is-take-today="updateIsTakeToday"
        @update:is-all-products-in-pharmacy="updateIsAllProductsInPharmacy"
        @update:is-pharmacy-opened="updateIsPharmacyOpened"
      />
      <MapSidebar
        v-if="openedSidebarPharmacy"
        :pharmacy="openedSidebarPharmacy"
        @close="openedPharmacyId = ''"
        @close-map="closeMap"
      />

      <div v-if="!isMap" :class="b('list')">
        <div :class="b('pharmacy-list-desktop')">
          <div :class="b('pharmacies')">
            <CheckoutPharmacyListItem
              v-for="(pharmacy, index) in renderMarkers(pharmacies)"
              :key="index"
              :pharmacy="pharmacy"
              @click="onMarkerClicked(pharmacy)"
            />
          </div>

          <div v-if="pharmacies.length" :class="b('choose-pharmacy')">
            <div :class="b('description')">
              <UiIcon
                :name="IconName.SELECT_PHARMACY"
                width="147"
                height="94"
                is-filled
              />
              <p>{{ $t('checkout.choosePharmacyFromLeft') }}</p>
            </div>
          </div>
        </div>

        <div :class="b('pharmacy-list-mobile')">
          <div :class="b('pharmacies-mobile')">
            <CheckoutPharmacyListItemMobile
              v-for="(pharmacy, index) in renderMarkers(pharmacies)"
              :key="index"
              :pharmacy="pharmacy"
              @open:sidebar="onMarkerClicked(pharmacy)"
              @close-map="closeMap"
            />
          </div>
        </div>
      </div>
      <div v-show="isMap" :class="b('map')">
        <UiMap
          ref="uiMapRef"
          map-height="calc(100vh - 160px)"
          :markers="pharmacies"
          :class="b('ui-map')"
          @marker-clicked="onMarkerClicked"
        >
          <template #marker="{ marker }">
            <div
              :class="
                b('speech-bubble', {
                  'not-all-available': checkAllProductsAvailable(marker),
                  active:
                    openedPharmacyId === marker.id &&
                    !checkAllProductsAvailable(marker),
                  'not-all-available--active':
                    checkAllProductsAvailable(marker) &&
                    openedPharmacyId === marker.id,
                })
              "
            >
              <PharmacyLogo :logo="marker?.brand?.logoUrl" />
              {{ getActualCount(marker) }} из
              {{ totalProductsCount }}
            </div>
          </template>

          <template #cluster="{ length, clusterer }">
            <div :class="b('cluster', { green: hasGreenClusterer(clusterer) })">
              {{ length }}
            </div>
          </template>
        </UiMap>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, PropType, ref } from 'vue';
import { ComponentExposed } from 'vue-component-type-helpers';
import { ClustererObject } from '@yandex/ymaps3-types/packages/clusterer/YMapClusterer/interface';
import { UiIcon, IconName } from '@/shared/ui/icon';
import { MapSidebar } from '@/pages/checkout/components/checkout-delivery/checkout-map/sidebar';
import { CheckoutPharmacyWithProducts } from '@/entities/checkout';
import { CheckoutMapFilters } from '@/pages/checkout/components/checkout-delivery/checkout-map/filters';
import { CheckoutPharmacyListItemMobile } from '@/pages/checkout/components/checkout-delivery/checkout-map/list-item-mobile';
import { CheckoutPharmacyListItem } from '@/pages/checkout/components/checkout-delivery/checkout-map/list-item';
import { MapSwitcherType } from '@/features/map/components/switcher/model';
import { UiMap } from '@/shared/ui/map';
import { useStyle } from '@/shared/lib/style';
import { useCheckoutStore } from '@/entities/checkout/store.ts';
import { CheckoutMapContentEvents } from '@/pages/checkout/components/checkout-delivery/checkout-map/checkout-map-content/model.ts';
import { PharmacyLogo } from '@/features/map/pharmacy-logo';
import { PharmacyInfoItem } from '@/entities/product';

const emit = defineEmits(Object.values(CheckoutMapContentEvents));

const props = defineProps({
  pharmacies: {
    type: Array as PropType<Array<CheckoutPharmacyWithProducts>>,
    default: () => [],
  },
  viewMode: {
    type: String as PropType<MapSwitcherType>,
    default: 'map',
  },
  isTakeToday: {
    type: Boolean,
    default: false,
  },
  isAllProductsInPharmacy: {
    type: Boolean,
    default: false,
  },
  isPharmacyOpened: {
    type: Boolean,
    default: false,
  },
  getSelectedAddressLat: {
    type: String,
    default: '',
  },
  getSelectedAddressLon: {
    type: String,
    default: '',
  },
});

const checkoutStore = useCheckoutStore();

const openedPharmacyId = ref('');
const uiMapRef = ref<ComponentExposed<
  typeof UiMap<CheckoutPharmacyWithProducts>
> | null>(null);

const isMap = computed(() => {
  return props.viewMode === 'map';
});

const totalProductsCount = computed(() => {
  return checkoutStore.productsCount;
});

const openedSidebarPharmacy = computed(() => {
  return props.pharmacies.find((ph) => ph.id === openedPharmacyId.value);
});

function renderMarkers(
  visibleMarkers: Array<CheckoutPharmacyWithProducts>,
): Array<CheckoutPharmacyWithProducts> {
  return visibleMarkers.slice(0, 40);
}

function onMarkerClicked(pharmacy: CheckoutPharmacyWithProducts) {
  openedPharmacyId.value = pharmacy.id;

  if (uiMapRef.value && pharmacy.longitude && pharmacy.latitude) {
    uiMapRef.value.setLocation(
      [Number(pharmacy.longitude), Number(pharmacy.latitude)],
      18,
    );
  }
}

function getActualCount(marker: CheckoutPharmacyWithProducts) {
  return marker.availableToday;
}

function checkAllProductsAvailable(marker: CheckoutPharmacyWithProducts) {
  return getActualCount(marker) !== totalProductsCount.value;
}

function updateIsTakeToday(val: boolean) {
  emit(CheckoutMapContentEvents.updateIsTakeToday, val);
}

function updateIsAllProductsInPharmacy(val: boolean) {
  emit(CheckoutMapContentEvents.updateIsAllProductsInPharmacy, val);
}

function updateIsPharmacyOpened(val: boolean) {
  emit(CheckoutMapContentEvents.updateIsPharmacyOpened, val);
}

function closeMap() {
  emit(CheckoutMapContentEvents.closeMap);
}

function hasGreenClusterer(clusterer: ClustererObject) {
  return true;
  //
  // let hasGreenClusterer = false;
  // const { totalAmount } = checkoutStore.state.totals;
  //
  // (clusterer.features || []).forEach((feature) => {
  //   if (feature.properties?.id) {
  //     const pharmacy = checkoutStore.getPharmacy(String(feature.properties.id));
  //
  //     if (pharmacy && pharmacy.availableCount === totalAmount) {
  //       hasGreenClusterer = true;
  //     }
  //   }
  // });
  //
  // return hasGreenClusterer;
}

watch(
  () => props.getSelectedAddressLat,
  () => {
    if (props.getSelectedAddressLat && uiMapRef.value) {
      uiMapRef.value.setLocation(
        [
          Number(props.getSelectedAddressLon),
          Number(props.getSelectedAddressLat),
        ],
        18,
      );
    }
  },
);

const { b } = useStyle('checkout-map-content');
</script>

<style scoped lang="scss">
$block: 'checkout-map-content';

.#{$block} {
  height: 100%;

  &__content {
    height: 100%;
    position: relative;
  }

  &__speech-bubble {
    display: flex;
    justify-content: center;
    gap: 4px;
    align-items: center;
    position: relative;
    background: white;
    border: 2px solid color(primary);
    border-radius: 100px;
    color: color(primary);
    text-align: center;
    padding: 6px 5px;
    min-width: 60px;
    white-space: nowrap;
    @include fontCapture();
    @include hover;

    &::after {
      content: '';
      position: absolute;
      bottom: -6px;
      left: 50%;
      transform: translateX(-50%);
      border-width: 5px 5px 0;
      border-style: solid;
      border-color: color(primary) transparent transparent transparent;
    }

    &--not-all-available {
      &::after {
        color: color(primary);
        border-color: color(primary) transparent transparent transparent;
      }
    }
  }

  &__pharmacy-list-desktop {
    display: none;
    @include small-desktop {
      position: relative;
      display: block;
      padding: 0 20px;
      border-top: 1px solid color(grey-whisper);
    }
  }

  &__pharmacy-list-mobile {
    @include small-desktop {
      display: none;
    }
  }

  &__ui-map {
    margin-top: 0 !important;
    height: 100% !important;

    @include tablet {
      height: calc(100vh - 160px) !important;
    }
  }

  &__cluster {
    width: 38px;
    height: 38px;
    border-radius: 50%;
    background: white;
    border: 2px solid color(orange-txt);
    display: flex;
    justify-content: center;
    align-items: center;

    @include hover;

    &--green {
      border: 2px solid color(green-txt);
    }
  }

  &__choose-pharmacy {
    position: absolute;
    top: 0;
    right: 0;
    bottom: 0;
    width: 437px;
    display: flex;
    justify-content: center;
    align-items: center;
    border-left: 1px solid color(grey-whisper);
  }

  &__description {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 20px;
    max-width: 300px;
    text-align: center;
  }

  &__pharmacies {
    height: calc(100vh - 241px);
    overflow-y: scroll;
    margin-top: 80px;
  }

  &__pharmacies-mobile {
    padding-top: 50px;
  }

  &__map {
    height: 100%;
  }
}

.#{$block}--theme--gz {
  .#{$block} {
    &__speech-bubble {
      &--active {
        background-color: #00997b;
        color: color(white-light);
      }

      &--not-all-available {
        color: color(orange-txt);
        border: 2px solid color(orange-txt);

        &--active {
          background-color: #fda178;
          color: color(white-light);
        }
      }
    }
  }
}

.#{$block}--theme--366 {
  .#{$block} {
    &__speech-bubble {
      &--active {
        background-color: color(primary-004-b-80);
        color: color(white-light);
      }

      &--not-all-available {
        color: color(shakespeare);
        border: 2px solid color(primary);

        &--active {
          background-color: color(shakespeare);
          color: color(white-light);
        }
      }
    }
  }
}
</style>
