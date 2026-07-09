<template>
  <div :class="b(true)">
    <PharmacyMapSearch
      v-model:around-clock="isAroundClock"
      v-model:take-today="workNow"
      @select-address="onSelectAddress"
    />

    <UiSkeleton v-if="!isReadyMap" height="450px" margin-top="16px" />

    <client-only>
      <UiMap
        ref="uiMapRef"
        :selected-item="selectedPharmacy"
        :markers="filteredPharmacies"
        map-height="450px"
        @ready="isReadyMap = true"
      >
        <template #content="{ visibleMarkers }">
          <h2 :class="b('pharmacies-count')">
            {{ $t('pharmacy.pharmaciesShown') }}:
            {{ visibleMarkers?.length }} из
            {{ filteredPharmacies?.length }}
          </h2>
          <MapListItem
            v-for="(pharmacy, key) in visibleMarkers"
            :key="key"
            :pharmacy="pharmacy"
            @show-on-map="showOnMap"
          />
        </template>

        <template #popup="{ marker }">
          <PharmacyPopup :pharmacy="marker" @close-popup="closePopup" />
        </template>
      </UiMap>
    </client-only>
  </div>
</template>

<script setup lang="ts">
import { computed, PropType, ref } from 'vue';
import {
  DaDataAddress,
  DaDataSuggestionAnyType,
} from 'vue-dadata-3/dist/types';
import { ComponentExposed } from 'vue-component-type-helpers';
import { UiMap } from '@/shared/ui/map';
import { PharmacyMapSearch } from '@/features/map/search';
import { useStyle } from '@/shared/lib/style';
import { MapListItem } from '@/features/map/list-item';
import { PharmacyPopup } from '@/features/map/popup';
import { ILocalStore, ISchedule } from '@/entities/stores/model';
import { UiSkeleton } from '@/shared/ui/skeleton';
import { isOpen } from '@/shared/lib/workTime';
import { getDistanceBetweenPoints } from '@/shared/lib/geo-distance.ts';

const props = defineProps({
  pharmacies: {
    type: Array as PropType<Array<ILocalStore>>,
    default: () => [],
  },
});

const selectedPharmacy = ref<ILocalStore | null>(null);
const uiMapRef = ref<ComponentExposed<typeof UiMap> | null>(null);
const isAroundClock = ref(false);
const workNow = ref(false);
const isReadyMap = ref(false);
const selectedAddressLon = ref();
const selectedAddressLat = ref();

const filteredPharmacies = computed<Array<ILocalStore>>(() => {
  let resList = [...props.pharmacies];

  if (isAroundClock.value) {
    resList = resList.filter((pharmacy) => pharmacy.schedule?.is24Hour);
  }

  if (workNow.value) {
    resList = resList.filter((pharmacy) =>
      isOpen(pharmacy.schedule as ISchedule),
    );
  }

  // Сортировка аптек по геолокации в списке
  if (selectedAddressLat.value && selectedAddressLon.value) {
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
  if (uiMapRef.value) {
    const lon = (item.data as DaDataAddress).geo_lon;
    const lat = (item.data as DaDataAddress).geo_lat;

    if (lon && lat) {
      uiMapRef.value.setLocation([Number(lon), Number(lat)], 14);
    }

    selectedAddressLon.value = (item.data as DaDataAddress).geo_lon;
    selectedAddressLat.value = (item.data as DaDataAddress).geo_lat;
  }
}

function closePopup() {
  if (uiMapRef.value) {
    uiMapRef.value.closePopup();
  }
}

const showOnMap = (item: ILocalStore) => {
  if (uiMapRef.value) {
    uiMapRef.value.setLocation([item.longitude, item.latitude], 14);
  }
};

defineExpose({ closePopup, showOnMap });
const { b } = useStyle('pharmacy-map-section');
</script>

<style scoped lang="scss">
$block: pharmacy-map-section;

.#{$block} {
  padding: 0 20px;

  &__pharmacies-count {
    @include fontRegular;
    color: color(mine-shaft);
    padding: 2px 0 10px 0;
  }
}
</style>
