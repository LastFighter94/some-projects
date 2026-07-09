<template>
  <ModalDialog
    :show="true"
    :is-fullscreen="{ mobile: true }"
    max-width="980px"
    max-height="calc(100dvh - 160px)"
    @close="closeMap"
  >
    <template #header>
      <div :class="b('title')">Аптеки в которых доступен товар</div>
    </template>
    <template #content>
      <div :class="b('body', { loading: isLoading })">
        <UiSpinLoader v-if="isLoading" :class="b('loading')" :size="80" />
        <FeatureMap
          v-else
          ref="featureMap"
          :pharmacies="pharmacies"
          :list-titles="listTitles"
          :grid-template-columns="headerGridColumns"
        >
          <template #list-wrapper-desktop="{ visibleItems }">
            <ProductListItem
              v-for="(pharmacy, key) in visibleItems"
              :key="key"
              :pharmacy="pharmacy"
              @show-on-map="showOnMap"
            />
          </template>

          <template #list-wrapper-mobile="{ visibleItems }">
            <ProductCardItem
              v-for="(pharmacy, key) in visibleItems"
              :key="key"
              :pharmacy="pharmacy"
            />
          </template>

          <template #map-popup="{ marker }">
            <ProductPopup :pharmacy="marker" @close-popup="closePopup" />
          </template>

          <template #map-marker="{ marker }">
            <UiIcon
              :key="marker.id"
              :name="getIconName(marker)"
              :class="b('map-pin', { orange: isOrangeIcon(marker) }, true)"
              is-filled
              width="20"
              height="20"
            />
          </template>
        </FeatureMap>
      </div>
    </template>
  </ModalDialog>
</template>

<script setup lang="ts">
import { PropType, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import type { ComponentExposed } from 'vue-component-type-helpers';
import { FeatureMap } from '@/features/map';
import { PharmacyInfoItem } from '@/entities/product';
import { ModalDialog } from '@/shared/ui/modal/dialog';
import { useStyle } from '@/shared/lib/style.ts';
import ProductListItem from './components/list-item/component.vue';
import ProductCardItem from './components/card-item/component.vue';
import ProductPopup from './components/popup/component.vue';
import { UiSpinLoader } from '@/shared/ui/spin-loader';
import { IconName, UiIcon } from '@/shared/ui/icon';

defineProps({
  pharmacies: {
    type: Array as PropType<Array<PharmacyInfoItem>>,
    default: () => [],
  },
  isLoading: {
    type: Boolean,
    default: false,
  },
});
const emit = defineEmits(['close']);

const {
  public: { isDefaultTheme },
} = useRuntimeConfig();

const { t } = useI18n();
const listTitles: string[] = [
  t('tableTitles.address'),
  isDefaultTheme ? '' : t('tableTitles.map'),
  t('tableTitles.workSchedule'),
].filter(Boolean);
const headerGridColumns = isDefaultTheme
  ? '1fr 1fr'
  : 'minmax(267px, 1fr) 80px 1fr 160px';
const featureMap = ref<ComponentExposed<typeof FeatureMap> | null>(null);

function getIconName(marker: PharmacyInfoItem) {
  if (isDefaultTheme) {
    return IconName.MARKER_366;
  }

  return marker.stockCountToday
    ? IconName.MARKER_GZ
    : IconName.MARKER_GZ_ORANGE;
}

function isOrangeIcon(marker: PharmacyInfoItem) {
  return getIconName(marker) === IconName.MARKER_GZ_ORANGE;
}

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
    openPopup(pharmacy);
  }
}

function closeMap() {
  emit('close');
}

const { b } = useStyle('map');
</script>

<style scoped lang="scss">
$block: map;

.#{$block} {
  &__title {
    @include fontBoldH4;
    padding: 40px 16px 12px;

    @include tablet {
      @include fontH2;
      padding: 40px 40px 0;
    }
  }

  &__body {
    min-height: 555px;
    padding: 0;

    &--loading {
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
    }

    @include tablet {
      padding: 2px 40px 40px;
    }
  }

  &__map-pin {
    cursor: pointer;
    max-width: unset;
    border-radius: 50%;
  }

  &__loading {
    margin: 60px auto;

    @include small-desktop {
      margin: 120px auto;
    }
  }

  &__map-pin--theme--gz {
    width: 34px !important;
    height: 46px !important;
  }

  &__map-pin--orange {
    width: 24px !important;
    height: 46px !important;
  }

  &__map-pin--theme--366 {
    width: 48px !important;
    height: 68px !important;
  }
}
</style>
