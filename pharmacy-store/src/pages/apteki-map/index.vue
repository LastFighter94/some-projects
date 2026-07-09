<template>
  <AptekiWrapper :pharmacies="filteredStores" :with-metro="haveMetro">
    <PharmacyMap :pharmacies="filteredStores" />
  </AptekiWrapper>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { createError, useAsyncData, useRequestURL } from 'nuxt/app';
import { AptekiWrapper } from '@/features/apteki/wrapper';
import { useStyle } from '@/shared/lib/style';
import { storesApi } from '@/entities/stores/';
import { ILocalStore } from '@/entities/stores/model';
import { CACHE_TIME, seoConfig } from '@/shared/config';

// useRouteCache((helper) => {
//   helper.setMaxAge(CACHE_TIME).setCacheable().addTags(['page:apteki-map']);
// });

const PharmacyMap = defineAsyncComponent(
  () => import('@/pages/apteki-map/components/map/component.vue'),
);
const storesList = ref<ILocalStore[]>([]);
const haveMetro = ref(false);
const pageUrl = useRequestURL();
const route = useRoute();
const { data } = await useAsyncData('getStores', () => storesApi.getStores());

const serverData = data.value;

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

const filteredStores = computed(() => {
  if (route.params?.metro) {
    return storesList.value.filter((store) =>
      store.metros?.some(
        (metro) => metro.prefix && metro.prefix === route.params.metro,
      ),
    );
  }

  return storesList.value;
});

useSeoMeta(seoConfig.aptekiMap(pageUrl));
const { b } = useStyle('pharmacy-map-section');
</script>

<style scoped lang="scss">
$block: pharmacy-map-section;

.#{$block} {
  &__skeleton {
    height: 500px;
    margin-top: 20px;
  }
}
</style>
