<template>
  <div :class="b(true)">
    <h2 :class="b('title')">Карта доставок в {{ title }}</h2>

    <NuxtLazyHydrate when-visible>
      <iframe
        title="map"
        class="delivery-map"
        :src="mapUrl"
        width="100%"
        height="600"
        frameborder="0"
      />
    </NuxtLazyHydrate>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useStyle } from '@/shared/lib/style';
import { useCityStore } from '@/entities/city';

const cityStore = useCityStore();
const title = computed(() => cityStore.activeCityOrRegionDecName);
const mapUrl = computed(() => {
  switch (cityStore?.activeRegion?.regionId) {
    case 'SPE':
      return 'https://dostavista.ru/zone-map/spb';
    default:
      return 'https://dostavista.ru/zone-map/moscow';
  }
});

const { b } = useStyle('delivery-map');
</script>

<style scoped lang="scss">
$block: delivery-map;

.#{$block} {
}

.#{$block}--theme--gz {
  .#{$block} {
    &__title {
      @include fontBoldH3;
      margin-bottom: 20px;
    }
  }
}

.#{$block}--theme--366 {
  .#{$block} {
    &__title {
      @include fontH2;
      line-height: 34px;
      margin-bottom: 34px;
    }
  }
}
</style>
