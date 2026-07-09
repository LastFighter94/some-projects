<template>
  <div :class="b(true)">
    <ModalDialog
      :is-fullscreen="{ mobile: true }"
      :with-icon-back="true"
      :show="mapStatus"
      max-height="calc(100dvh - 160px)"
      max-width="100%"
      min-height="calc(100dvh - 160px)"
      icon-close-right="13px"
      icon-close-top="10px"
      :content-max-height-none="true"
      @close="closeMap"
    >
      <template #header>
        <div :class="b('header', { 'is-gz': !isDefaultTheme })">
          <MapAddressSearchInput
            v-model="search"
            :hide-icon="true"
            :locations="locations"
            @select-address="onSelectAddress"
          />
          <MapSwitcher
            :options="options"
            :styles="MapSwitcherStyles.SECONDARY"
            :model-value="viewMode"
            :class="b('switcher')"
            @on-switch="onSwitch"
          />
        </div>
      </template>

      <template #content>
        <UiSpinLoader v-if="isLoading" :class="b('loading')" :size="80" />
        <CheckoutMapContent
          v-else
          v-model:is-take-today="isTakeToday"
          v-model:is-all-products-in-pharmacy="isAllProductsInPharmacy"
          v-model:isPharmacyOpened="isPharmacyOpened"
          :pharmacies="filteredPharmacies"
          :view-mode="viewMode"
          :get-selected-address-lat="selectedAddressLat"
          :get-selected-address-lon="selectedAddressLon"
          @close-map="closeMap"
        />
      </template>
    </ModalDialog>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed, watch } from 'vue';
import { useRuntimeConfig } from 'nuxt/app';
import {
  DaDataAddress,
  DaDataSuggestionAnyType,
} from 'vue-dadata-3/dist/types';
import { MapAddressSearchInput } from '@/features/map/address-search-input';
import { MapSwitcher } from '@/features/map/components/switcher';
import { CheckoutMapContent } from '@/pages/checkout/components/checkout-delivery/checkout-map/checkout-map-content';
import {
  MapSwitcherType,
  MapSwitcherStyles,
  IMapSwitcher,
} from '@/features/map/components/switcher/model';
import { ModalDialog } from '@/shared/ui/modal/dialog';
import { useStyle } from '@/shared/lib/style';
import { CheckoutPharmacyWithProducts } from '@/entities/checkout';
import { UiSpinLoader } from '@/shared/ui/spin-loader';
import { useCheckoutStore } from '@/entities/checkout/store';
import { getDistanceBetweenPoints } from '@/shared/lib/geo-distance';
import { useCityStore } from '@/entities/city';
import { isOpen } from '@/shared/lib/workTime.ts';
import { ISchedule } from '@/entities/stores/model';

const {
  public: { isDefaultTheme },
} = useRuntimeConfig();

const options366: IMapSwitcher[] = [
  { text: 'Картой', value: 'map' },
  { text: 'Списком', value: 'list' },
];

const optionsGz: IMapSwitcher[] = [
  { text: 'Списком', value: 'list' },
  { text: 'На карте', value: 'map' },
];

const search = ref('');
const selectedAddressLon = ref();
const selectedAddressLat = ref();

const options = ref<IMapSwitcher[]>(isDefaultTheme ? options366 : optionsGz);

const viewMode = ref<MapSwitcherType>('map');
const onSwitch = (currentSwitchValue: MapSwitcherType) => {
  viewMode.value = currentSwitchValue;
};

const emit = defineEmits(['close', 'open-side-bar']);

defineProps({
  mapStatus: {
    type: Boolean,
    default: false,
  },
});

const cityStore = useCityStore();
const checkoutStore = useCheckoutStore();

const isLoading = ref(true);
const isAllProductsInPharmacy = ref(false); // все товары в 1й аптеке
const isTakeToday = ref(false); // забрать товары сегодня
const isPharmacyOpened = ref(false); // аптека работает сейчас
const allPharmacies = ref<Array<CheckoutPharmacyWithProducts>>([]);

const locations = computed(() => {
  return {
    locations: cityStore.dadataRegions,
  };
});

const filteredPharmacies = computed<Array<CheckoutPharmacyWithProducts>>(() => {
  let resList = [...allPharmacies.value];
  const { productsCount } = checkoutStore;

  // если в аптеке доступно 0 товаров - такую аптеку не рисуем
  resList = resList.filter((pharmacy) => pharmacy.availableCount > 0);

  // все товары есть в аптеке
  if (isAllProductsInPharmacy.value) {
    resList = resList.filter((pharmacy) => {
      const count = isTakeToday.value
        ? pharmacy.availableToday
        : pharmacy.availableCount;
      return count === productsCount;
    });
  }

  // что-то можно забрать сегодня
  if (isTakeToday.value) {
    resList = resList.filter((pharmacy) => pharmacy.availableToday > 0);
  }

  // работает сейчас
  if (isPharmacyOpened.value) {
    resList = resList.filter((pharmacy) =>
      isOpen(pharmacy.schedule as ISchedule),
    );
  }

  // Сортировка аптек по геолокации в списке
  if (
    viewMode.value === 'list' &&
    selectedAddressLat.value &&
    selectedAddressLon.value
  ) {
    resList.sort((a, b) => {
      const distanceA = getDistanceBetweenPoints(
        selectedAddressLat.value,
        selectedAddressLon.value,
        a.latitude,
        a.longitude,
      );
      const distanceB = getDistanceBetweenPoints(
        selectedAddressLat.value,
        selectedAddressLon.value,
        b.latitude,
        b.longitude,
      );
      return distanceA - distanceB;
    });
  }

  return resList;
});

function onSelectAddress(item: DaDataSuggestionAnyType) {
  selectedAddressLon.value = (item.data as DaDataAddress).geo_lon;
  selectedAddressLat.value = (item.data as DaDataAddress).geo_lat;
}

onMounted(async () => {
  isLoading.value = true;
  await checkoutStore.fetchMapPharmacies();

  allPharmacies.value = checkoutStore.pharmaciesWithProducts();

  setTimeout(() => {
    isLoading.value = false;
  }, 1000);
});

function closeMap() {
  emit('close');
}

const { b } = useStyle('checkout-map');

watch(
  () => checkoutStore.productIdsQuantity,
  () => {
    allPharmacies.value = checkoutStore.pharmaciesWithProducts();
  },
);
</script>

<style scoped lang="scss">
$block: 'checkout-map';

.#{$block} {
  &__header {
    display: flex;
    flex-direction: column;
    padding: 12px 20px 0 20px;

    @include tablet {
      flex-direction: row;
      align-items: center;
      padding: 30px 30px 20px 30px;
    }

    @include small-desktop {
      padding: 38px 38px 32px 38px;
    }

    &--is-gz {
      @include tablet {
        gap: 28px;
      }
    }
  }
  &__loading {
    margin: 60px auto;

    @include small-desktop {
      margin: 120px auto;
    }
  }

  &__switcher {
    margin-bottom: 14px !important;

    @include tablet {
      margin-bottom: unset !important;
    }
  }
}
</style>
