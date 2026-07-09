<template>
  <AptekiWrapper :with-metro="haveMetro">
    <PharmacyMapSearch
      v-model:around-clock="isAroundClock"
      v-model:take-today="workNow"
      @select-address="onSelectPharmacyOption"
    />

    <UiSkeleton v-if="!isReady" :class="b('skeleton')" />
    <ListSection
      v-else
      :grid-template-columns="
        isDefaultTheme ? gridTemplateColumns366 : gridTemplateColumnsGz
      "
      :pharmacies="filteredPharmacies"
      :header-titles="isDefaultTheme ? listTitles366 : listTitlesGz"
    >
      <template #list-wrapper-desktop="{ displayedItems }">
        <PharmacyListItem
          v-for="(pharmacy, key) in displayedItems"
          :key="key"
          :pharmacy="pharmacy"
          @show-on-map="onSelectPharmacy(pharmacy)"
        />
      </template>

      <template #list-wrapper-mobile="{ displayedItems }">
        <PharmacyCardItem
          v-for="(pharmacy, key) in displayedItems"
          :key="key"
          :pharmacy="pharmacy"
        />
      </template>
    </ListSection>
  </AptekiWrapper>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import {
  useRuntimeConfig,
  createError,
  useAsyncData,
  useRequestURL,
} from 'nuxt/app';

import { ListSection } from '@/features/map/list-section';
import { AptekiWrapper } from '@/features/apteki/wrapper';
import { PharmacyListItem } from '@/pages/apteki-list/components/list-item';
import { PharmacyCardItem } from '@/pages/apteki-list/components/card-item';
import { PharmacyMapSearch } from '@/features/map/search';
import { ILocalStore } from '@/entities/stores/model';
import { storesApi } from '@/entities/stores';
import { UiSkeleton } from '@/shared/ui/skeleton';
import { useStyle } from '@/shared/lib/style';
import { CACHE_TIME, seoConfig } from '@/shared/config';

// useRouteCache((helper) => {
//   helper.setMaxAge(CACHE_TIME).setCacheable().addTags(['page:apteki-list']);
// });

const {
  public: { isDefaultTheme },
} = useRuntimeConfig();
const pageUrl = useRequestURL();
const isReady = ref(false);
const isAroundClock = ref(false);
const workNow = ref(false);
const storesList = ref<ILocalStore[]>([]);
const haveMetro = ref(false);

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
haveMetro.value = serverData.some(
  (store) => store.metros && store.metros.length > 0,
);
storesList.value = serverData;

const filteredPharmacies = computed<Array<ILocalStore>>(() => {
  let resList = [...storesList.value];

  if (isAroundClock.value) {
    resList = resList.filter((pharmacy) => pharmacy.is24Hour);
  }

  if (workNow.value) {
    resList = resList.filter((pharmacy) =>
      pharmacy.scheduleText?.includes('Открыта'),
    );
  }

  return resList;
});

const { t } = useI18n();
const listTitlesGz: string[] = [
  t('tableTitles.address'),
  t('tableTitles.metro'),
  t('tableTitles.hoursOfWork'),
];
const listTitles366: string[] = [
  t('tableTitles.address'),
  t('tableTitles.metro'),
  t('tableTitles.hoursOfWork'),
];
const gridTemplateColumnsGz = '1.2fr 1.1fr 1.1fr 0.6fr';
const gridTemplateColumns366 = '1.2fr 1.2fr 1.2fr 0.6fr';

const onSelectPharmacy = (pharmacy: ILocalStore) => {};

const onSelectPharmacyOption = () => {};

useSeoMeta(seoConfig.aptekiList(pageUrl));
const { b } = useStyle('apteki-list');
</script>
