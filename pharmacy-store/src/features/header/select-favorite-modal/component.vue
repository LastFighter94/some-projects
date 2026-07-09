<template>
  <div :class="b(true)">
    <ModalDialog
      :show="show"
      :title="$t('header.chooseFavoritePharmacy')"
      :is-fullscreen="{ mobile: true }"
      :offset="ModalDialogOffset.medium"
      max-height="600px"
      max-width="980px"
      @update:show="emitUpdateShow"
    >
      <template #content>
        <UiSkeleton v-if="!isReady" :class="b('skeleton')" />

        <FeatureMap
          v-if="isReady"
          ref="featureMap"
          :pharmacies="storesList"
          :list-titles="listTitles"
          :selected-pharmacy="selectedPharmacy"
          map-height="500px"
          grid-template-columns="1fr 1fr 1fr"
          :is-favorite-pharmacy-map="!isDefaultTheme"
        >
          <template #list-wrapper-desktop="{ visibleItems }">
            <PharmaciesListItem
              v-for="(pharmacy, key) in visibleItems"
              :key="key"
              :pharmacy="pharmacy"
            />
          </template>

          <template #list-wrapper-mobile="{ visibleItems }">
            <PharmaciesCardItem
              v-for="(pharmacy, key) in visibleItems"
              :key="key"
              :pharmacy="pharmacy"
              @show-on-map="showOnMap(pharmacy)"
            />
          </template>

          <template #map-popup="{ marker }">
            <PharmacyPopup :pharmacy="marker" @close-popup="closePopup" />
          </template>
        </FeatureMap>
      </template>
    </ModalDialog>
  </div>
</template>

<script setup lang="ts">
import { ComponentExposed } from 'vue-component-type-helpers';
import { ref } from 'vue';
import { useI18n } from 'vue-i18n';
import { createError, useAsyncData, useRuntimeConfig } from 'nuxt/app';
import { useStyle } from '@/shared/lib/style';
import { ModalDialog } from '@/shared/ui/modal/dialog';
import { ModalDialogOffset } from '@/shared/ui/modal/dialog/model';
import { FeatureMap } from '@/features/map';
import { PharmaciesListItem } from '@/features/header/select-favorite-modal/list-item';
import { PharmaciesCardItem } from '@/features/header/select-favorite-modal/card-item';
import { PharmacyPopup } from '@/features/header/select-favorite-modal/popup';
import { useFavoriteStore } from '@/entities/favorite/store';
import { UiSkeleton } from '@/shared/ui/skeleton';
import { storesApi } from '@/entities/stores';
import { ILocalStore } from '@/entities/stores/model';

const emit = defineEmits(['update:show']);

defineProps({
  /**
   * v-model:show
   */
  show: {
    type: Boolean,
    default: false,
  },
});

const {
  public: { isDefaultTheme },
} = useRuntimeConfig();

const favoriteStore = useFavoriteStore();
const isReady = ref(false);
const { t } = useI18n();
const listTitles: string[] = isDefaultTheme
  ? [t('tableTitles.address'), t('tableTitles.hoursOfWork')]
  : [];
const featureMap = ref<ComponentExposed<typeof FeatureMap> | null>(null);
const storesList = ref<ILocalStore[]>([]);

const { data } = await useAsyncData('getStoreById', () =>
  storesApi.getStores(),
);
const serverData = data.value;
isReady.value = true;

if (!serverData) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Page Not Found',
  });
}
storesList.value = serverData;

const selectedPharmacy = computed(() => {
  if (
    favoriteStore.favoritePharmacy &&
    favoriteStore.favoritePharmacy.latitude
  ) {
    return favoriteStore.favoritePharmacy as ILocalStore;
  }

  return null;
});

function emitUpdateShow(value: boolean) {
  emit('update:show', value);
}

function closePopup() {
  if (featureMap.value) {
    featureMap.value.closePopup();
  }
}

function showOnMap(pharmacy: ILocalStore) {
  if (featureMap.value) {
    featureMap.value.showOnMap(pharmacy);
  }
}

const { b } = useStyle('header-favorite-modal');
</script>

<style scoped lang="scss">
$block: header-favorite-modal;

.#{$block} {
}
</style>
