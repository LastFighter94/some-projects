<template>
  <div>
    <ProductMapSearch
      v-if="isControlPanelVisible"
      v-model:value="viewMode"
      v-model:around-clock="isAroundClock"
      v-model:take-today="isTakeToday"
      :with-filters="withFiltersInSearch"
      :search-view="secondaryView"
      :switcher-style="switcherStyle"
      :with-switch="withSwitch"
      :search-full-width="searchFullWidth"
      :is-favorite-pharmacy-map="isFavoritePharmacyMap"
      @on-switch="onSwitch"
      @select-address="onSelectAddress"
    >
      <template #filters>
        <slot name="filters" />
      </template>
    </ProductMapSearch>

    <div :class="b('content')">
      <ListSection
        v-if="isVisibleListSection"
        :pharmacies="filteredPharmacies"
        :header-titles="listTitles"
        :grid-template-columns="gridTemplateColumns"
        @show-on-map="showOnMap"
      >
        <template #list-wrapper-desktop="{ displayedItems }">
          <slot name="list-wrapper-desktop" :visible-items="displayedItems" />
        </template>

        <template #list-wrapper-mobile="{ displayedItems }">
          <slot name="list-wrapper-mobile" :visible-items="displayedItems" />
        </template>
      </ListSection>
      <div :class="b('map-block')">
        <UiSkeleton v-if="!isReadyMap" :height="mapHeight" margin-top="16px" />
        <!-- @vue-ignore -->
        <UiMap
          v-show="isVisibleMapSection"
          ref="uiMapRef"
          :class="b('map-component', { loading: !isReadyMap })"
          :selected-item="localSelectedPharmacy"
          :markers="filteredPharmacies"
          :map-height="mapHeight"
          :secondary-view="secondaryView"
          @marker-clicked="emitMarkerClicked"
          @ready="emitMapReady"
        >
          <template v-if="$slots['map-inner']" #map-inner="{ openMarker }">
            <slot name="map-inner" :open-marker="openMarker" />
          </template>

          <template v-if="$slots['map-content']" #content="{ visibleMarkers }">
            <slot
              name="map-content"
              :visible-markers="visibleMarkers"
              :filtered-pharmacies="filteredPharmacies"
            />
          </template>

          <template #popup="{ marker }">
            <slot name="map-popup" :marker="marker" />
          </template>

          <template #marker="{ marker }">
            <slot name="map-marker" :marker="marker" />
          </template>
        </UiMap>
      </div>

      <slot name="content" />
    </div>
  </div>
</template>

<script setup lang="ts" generic="T extends FeatureMapPharmacy">
import { computed, ref, PropType, UnwrapRef } from 'vue';
import type { ComponentExposed } from 'vue-component-type-helpers';
import {
  DaDataAddress,
  DaDataSuggestionAnyType,
} from 'vue-dadata-3/dist/types';
import { ListSection } from '@/features/map/list-section';
import { ProductMapSearch } from '@/features/map/components/search';
import { UiSkeleton } from '@/shared/ui/skeleton';
import { UiMap } from '@/shared/ui/map';
import {
  FeatureMapEvents,
  FeatureMapPharmacy,
  FeatureMapView,
} from '@/features/map/model';
import {
  MapSwitcherType,
  MapSwitcherStyles,
} from '@/features/map/components/switcher/model';
import { getDistanceBetweenPoints } from '@/shared/lib/geo-distance';
import { useStyle } from '@/shared/lib/style.ts';

const { b } = useStyle('feature-map');

const emit = defineEmits(Object.values(FeatureMapEvents));

const props = defineProps({
  isFavoritePharmacyMap: {
    type: Boolean,
    default: false,
  },
  pharmacies: {
    type: Array as PropType<Array<T>>,
    default: () => [],
  },
  listTitles: {
    type: Array as PropType<Array<string>>,
    default: () => [],
  },
  mapHeight: {
    type: String,
    default: '450px',
  },
  gridTemplateColumns: {
    type: String,
    default: '',
  },
  withFiltersInSearch: {
    type: Boolean,
    default: true,
  },
  isControlPanelVisible: {
    type: Boolean,
    default: true,
  },
  secondaryView: {
    type: String as PropType<FeatureMapView>,
    default: FeatureMapView.DEFAULT,
  },
  switcherStyle: {
    type: String as PropType<MapSwitcherStyles>,
    default: MapSwitcherStyles.DEFAULT,
  },
  selectedPharmacy: {
    type: Object as PropType<T | null>,
    default: () => null,
  },
  withSwitch: {
    type: Boolean,
    default: true,
  },
  searchFullWidth: {
    type: Boolean,
    default: false,
  },
});

const viewMode = ref<MapSwitcherType>('map');
const isAroundClock = ref(false);
const isTakeToday = ref(false);
const uiMapRef = ref<ComponentExposed<typeof UiMap<T>> | null>(null);
const selectedAddressLon = ref();
const selectedAddressLat = ref();
const isReadyMap = ref(false);

const localSelectedPharmacy = ref<T | null>(
  (props.selectedPharmacy as T) || null,
);

const filteredPharmacies = computed<Array<T>>(() => {
  let resList = [...props.pharmacies];

  if (isAroundClock.value) {
    resList = resList.filter((pharmacy) => pharmacy.is24Hour);
  }

  if (isTakeToday.value) {
    resList = resList.filter((pharmacy) => {
      if (typeof pharmacy.stockCountToday !== 'undefined') {
        return pharmacy.stockCountToday > 0;
      }

      return pharmacy.stock;
    });
  }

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

const isVisibleListSection = computed(() => {
  return viewMode.value === 'list';
});

const isVisibleMapSection = computed(() => {
  return viewMode.value === 'map';
});

const showOnMap = (item: T) => {
  viewMode.value = 'map';
  localSelectedPharmacy.value = item as UnwrapRef<T>;
};

const onSwitch = (currentSwitchValue: MapSwitcherType) => {
  viewMode.value = currentSwitchValue;
};

function onSelectAddress(item: DaDataSuggestionAnyType) {
  if (uiMapRef.value) {
    selectedAddressLon.value = (item.data as DaDataAddress).geo_lon;
    selectedAddressLat.value = (item.data as DaDataAddress).geo_lat;

    if (selectedAddressLon.value && selectedAddressLat.value) {
      uiMapRef.value.setLocation(
        [Number(selectedAddressLon.value), Number(selectedAddressLat.value)],
        15.5,
      );
    }
  }
}

function closePopup() {
  if (uiMapRef.value) {
    uiMapRef.value.closePopup();
  }
}

function openPopup(pharmacy: T) {
  if (uiMapRef.value) {
    uiMapRef.value.openPopup(pharmacy);
  }
}

function emitMarkerClicked(pharmacy: T) {
  emit(FeatureMapEvents.markerClicked, pharmacy);
}

function emitMapReady() {
  emit(FeatureMapEvents.ready);
  isReadyMap.value = true;
}

defineExpose({ closePopup, openPopup, showOnMap });
</script>

<style scoped lang="scss">
$block: 'feature-map';

.#{$block} {
  &__content {
    position: relative;
  }

  &__map-block {
    position: relative;
  }

  &__map-component {
    &--loading {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      z-index: -1;
    }
  }
}
</style>
