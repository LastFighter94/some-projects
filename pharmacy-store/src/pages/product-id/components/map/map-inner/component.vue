<template>
  <div :class="b(true)">
    <FeatureMap
      ref="featureMap"
      :pharmacies="pharmacies"
      :list-titles="listTitles"
      @ready="emitMapReady"
    >
      <template #list-wrapper-desktop="{ visibleItems }">
        <ProductListItem
          v-for="(pharmacy, key) in visibleItems"
          :key="key"
          :pharmacy="pharmacy"
          :storehouses="storehouses"
        />
      </template>

      <template #list-wrapper-mobile="{ visibleItems }">
        <ProductCardItem
          v-for="(pharmacy, key) in visibleItems"
          :key="key"
          :pharmacy="pharmacy"
          :storehouses="storehouses"
          @show-on-map="showOnMap(pharmacy)"
        />
      </template>

      <template v-if="isGzTheme" #map-inner="{ openMarker }">
        <div v-show="!openMarker" :class="b('hint-by-one-click')">
          Выберите аптеку для покупки в 1 клик
        </div>
      </template>

      <template #map-content="{ visibleMarkers, filteredPharmacies }">
        <h2 :class="b('pharmacies-count')">
          Показано аптек: {{ visibleMarkers.length }} из
          {{ filteredPharmacies.length }}
        </h2>
        <ProductCardItem
          v-for="(pharmacy, key) in renderMarkers(visibleMarkers)"
          :key="key"
          :pharmacy="pharmacy"
          :storehouses="storehouses"
          @click="openPopup(pharmacy)"
        />
      </template>

      <template #map-popup="{ marker }">
        <ProductPopup
          :pharmacy="marker"
          :storehouses="storehouses"
          @close-popup="closePopup"
        />
      </template>
    </FeatureMap>
  </div>
</template>

<script setup lang="ts">
import { ref, PropType } from 'vue';
import type { ComponentExposed } from 'vue-component-type-helpers';
import { useI18n } from 'vue-i18n';
import { useRuntimeConfig } from 'nuxt/app';
import { FeatureMap } from '@/features/map';
import { PharmacyInfoItem, PharmacyStorehouse } from '@/entities/product/model';
import { ProductCardItem } from '@/pages/product-id/components/map/card-item';
import { useStyle } from '@/shared/lib/style';
import { ProductPopup } from '@/pages/product-id/components/map/popup';
import { ProductListItem } from '@/pages/product-id/components/map/list-item';
import { FeatureMapEvents } from '@/features/map/model.ts';

const emit = defineEmits(Object.values(FeatureMapEvents));

defineProps({
  pharmacies: {
    type: Array as PropType<Array<PharmacyInfoItem>>,
    default: () => [],
  },
  storehouses: {
    type: Array as PropType<Array<PharmacyStorehouse>>,
    default: () => [],
  },
});

const {
  public: { isGzTheme },
} = useRuntimeConfig();

const { t } = useI18n();
const listTitles: string[] = [
  t('tableTitles.address'),
  t('tableTitles.workSchedule'),
  t('tableTitles.inStock'),
  t('tableTitles.orderReady'),
  t('tableTitles.price'),
];

const featureMap = ref<ComponentExposed<typeof FeatureMap> | null>(null);

function closePopup() {
  if (featureMap.value) {
    featureMap.value.closePopup();
  }
}

function openPopup(pharmacy: PharmacyInfoItem) {
  if (featureMap.value) {
    featureMap.value.openPopup(pharmacy);
  }
}

function showOnMap(pharmacy: PharmacyInfoItem) {
  if (featureMap.value) {
    featureMap.value.showOnMap(pharmacy);
  }
}

function emitMapReady() {
  emit(FeatureMapEvents.ready);
}

function renderMarkers(
  visibleMarkers: Array<PharmacyInfoItem>,
): Array<PharmacyInfoItem> {
  return visibleMarkers.slice(0, 40);
}

const { b } = useStyle('product-map-section');
</script>

<style scoped lang="scss">
$block: product-map-section;

.#{$block} {
  &__pharmacies-count {
    @include fontCapture;
    color: color(mine-shaft);
    margin-bottom: 4px;
  }

  &__hint-by-one-click {
    @include fontMedCapture;
    position: absolute;
    top: 20px;
    left: 50%;
    transform: translateX(-50%);
    z-index: 19;
    background-color: color(primary);
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
    border-radius: 5px;
    pointer-events: none;
    padding: 6px 8px;
    color: white;
  }
}
</style>
