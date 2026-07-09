<template>
  <div :class="b(true)">
    <FeatureMap
      ref="featureMap"
      :pharmacies="filteredPharmacies"
      :list-titles="listTitles"
      :with-switch="false"
      :search-full-width="isDefaultTheme"
    >
      <template #filters>
        <FormCheckbox v-model:value="isAroundClock" label="Круглосуточно" />
        <FormCheckbox v-model:value="workNow" label="Работает сейчас" />
      </template>

      <template #list-wrapper-desktop="{ visibleItems }">
        <OspListItem
          v-for="(pharmacy, key) in visibleItems"
          :key="key"
          :pharmacy="pharmacy"
        />
      </template>

      <template #list-wrapper-mobile="{ visibleItems }">
        <OspCardItem
          v-for="(pharmacy, key) in visibleItems"
          :key="key"
          :pharmacy="pharmacy"
          @show-on-map="showOnMap(pharmacy)"
        />
      </template>

      <template #map-content="{ visibleMarkers, filteredPharmacies }">
        <h2 :class="b('pharmacies-count')">
          Показано аптек: {{ (visibleMarkers as PharmacyInfoItem[]).length }} из
          {{ (filteredPharmacies as PharmacyInfoItem[]).length }}
        </h2>
        <OspCardItem
          v-for="(pharmacy, key) in visibleMarkers"
          :key="key"
          :pharmacy="pharmacy"
          @click="openPopup(pharmacy)"
        />
      </template>

      <template #map-popup="{ marker }">
        <OspPopup :pharmacy="marker" @close-popup="closePopup" />
      </template>
    </FeatureMap>
  </div>
</template>

<script setup lang="ts">
import { ref, PropType, computed } from 'vue';
import { useRuntimeConfig } from 'nuxt/app';
import type { ComponentExposed } from 'vue-component-type-helpers';
import { useI18n } from 'vue-i18n';
import { FeatureMap } from '@/features/map';
import { PharmacyInfoItem } from '@/entities/product';
import { OspCardItem } from '@/pages/osp-id/components/map/card-item';
import { useStyle } from '@/shared/lib/style';
import { OspPopup } from '@/pages/osp-id/components/map/popup';
import { OspListItem } from '@/pages/osp-id/components/map/list-item';
import { IconName, UiIcon } from '@/shared/ui/icon';
import { FormCheckbox } from '@/shared/ui/form/checkbox';
import { isOpen } from '@/shared/lib/workTime';
import { ISchedule } from '@/entities/stores/model';

const props = defineProps({
  pharmacies: {
    type: Array as PropType<Array<PharmacyInfoItem>>,
    default: () => [],
  },
});

const { t } = useI18n();
const listTitles: string[] = [
  t('tableTitles.address'),
  t('tableTitles.workSchedule'),
];

const {
  public: { isGzTheme, isDefaultTheme },
} = useRuntimeConfig();
const featureMap = ref<ComponentExposed<typeof FeatureMap> | null>(null);
const isAroundClock = ref(false);
const workNow = ref(false);

const filteredPharmacies = computed<Array<PharmacyInfoItem>>(() => {
  let resList = [...props.pharmacies];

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

const { b } = useStyle('product-map-section');
</script>

<style scoped lang="scss">
$block: product-map-section;

.#{$block} {
  &__map-pin {
    cursor: pointer;
    max-width: unset;
    border-radius: 50%;
  }
}

.#{$block}--theme--gz {
  .#{$block} {
    &__pharmacies-count {
      color: color(mine-shaft);
      font-size: 14px;
      font-weight: 400;
      line-height: 20px;
      margin-bottom: 4px;
    }
  }
}

.#{$block}--theme--366 {
  .#{$block} {
    &__pharmacies-count {
      color: color(mine-shaft);
      font-size: 14px;
      font-weight: 400;
      line-height: 20px;
      margin-bottom: 4px;
    }
  }
}
</style>
