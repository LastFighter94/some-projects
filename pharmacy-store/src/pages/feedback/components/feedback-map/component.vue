<template>
  <div :class="b(true)">
    <ModalDialog
      :is-fullscreen="{ mobile: true }"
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
          <h2 :class="b('title')">Выберите аптеку</h2>
          <div :class="b('header-content')">
            <PharmacyMapSearch
              v-model:around-clock="isAroundClock"
              v-model:take-today="workNow"
              placeholder="Поиск аптек"
              @select-address="onSelectAddress"
            />
          </div>
        </div>
      </template>

      <template #content>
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
                is-feedback-page
                @show-on-map="showOnMap"
                @select-pharmacy="selectPharmacy"
              />
            </template>

            <template #popup="{ marker }">
              <PharmacyPopup
                is-feedback-page
                :pharmacy="marker"
                @select-pharmacy="selectPharmacy"
                @close-popup="closePopup"
              />
            </template>
          </UiMap>
        </client-only>
      </template>
    </ModalDialog>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, PropType } from 'vue';
import { useRuntimeConfig, createError, useAsyncData } from 'nuxt/app';
import {
  DaDataAddress,
  DaDataSuggestionAnyType,
} from 'vue-dadata-3/dist/types';
import { ComponentExposed } from 'vue-component-type-helpers';
import { UiSkeleton } from '@/shared/ui/skeleton';
import { MapSwitcherStyles } from '@/features/map/components/switcher/model';
import { PharmacyMapSearch } from '@/features/map/search';
import { ModalDialog } from '@/shared/ui/modal/dialog';
import { useStyle } from '@/shared/lib/style';
import { isOpen } from '@/shared/lib/workTime.ts';
import { ILocalStore, ISchedule } from '@/entities/stores/model';
import { FeatureMapView } from '@/features/map/model';
import { PharmacyPopup } from '@/features/map/popup';
import { UiMap } from '@/shared/ui/map';
import { storesApi } from '@/entities/stores';
import { MapListItem } from '@/features/map/list-item';

const {
  public: { isDefaultTheme },
} = useRuntimeConfig();

const emit = defineEmits(['close', 'open-side-bar', 'selectPharmacy']);

const isAroundClock = ref(false);
const workNow = ref(false);
const isReadyMap = ref(false);
const uiMapRef = ref<ComponentExposed<typeof UiMap> | null>(null);
const selectedPharmacy = ref<ILocalStore | null>(null);
const storesList = ref<ILocalStore[]>([]);

const { data } = await useAsyncData('getStores', () => storesApi.getStores());

const serverData = data.value;

if (!serverData) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Page Not Found',
  });
}

storesList.value = serverData;

const filteredPharmacies = computed<Array<ILocalStore>>(() => {
  let resList = [...storesList.value];

  if (isAroundClock.value) {
    resList = resList.filter((pharmacy) => pharmacy.schedule?.is24Hour);
  }

  if (workNow.value) {
    resList = resList.filter((pharmacy) =>
      isOpen(pharmacy.schedule as ISchedule),
    );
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
  }
}

function selectPharmacy(pharmacy: ILocalStore) {
  emit('selectPharmacy', pharmacy);
  closeMap();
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

defineProps({
  mapStatus: {
    type: Boolean,
    default: false,
  },
  withFiltersInSearch: {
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
  withSwitch: {
    type: Boolean,
    default: false,
  },
  searchFullWidth: {
    type: Boolean,
    default: false,
  },
});

function closeMap() {
  emit('close');
}

const { b } = useStyle('feedback-map');
</script>

<style scoped lang="scss">
$block: 'feedback-map';

.#{$block} {
  &__title {
    @include fontBoldH4;
    margin: 0 0 20px;

    @include tablet {
      @include fontBoldH3;
    }
  }
  &__header {
    padding: 20px 16px;

    @include small-desktop {
      padding: 20px 28px;
    }

    &--is-gz {
      @include tablet {
        gap: 28px;
      }
    }
  }
  &__header-content {
    display: flex;
    width: 100%;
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
