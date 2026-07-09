<template>
  <div :class="b(true)">
    <UtilityIntersectionObserver @intersect="onIntersect">
      <h2 v-if="pharmacies.length" :class="b('title')" v-html="title" />
    </UtilityIntersectionObserver>
    <UiSkeleton v-if="!isReady" :class="b('skeleton')" />
    <OspMapInner v-if="isReady" :pharmacies="pharmacies" />
  </div>
  <OspIdDetail
    :title="detailedTitle"
    :min-price="minPrice"
    :pharmacies="pharmacies.slice(0, 4)"
  />
</template>

<script setup lang="ts">
import { computed, defineAsyncComponent, PropType, ref } from 'vue';
import { useRuntimeConfig } from 'nuxt/app';
import { useStyle } from '@/shared/lib/style';
import { UiSkeleton } from '@/shared/ui/skeleton';
import { UtilityIntersectionObserver } from '@/shared/ui/utility/intersection-observer';
import { useCityStore } from '@/entities/city/store';
import { productApi } from '@/entities/product';
import { OspIdDetail } from '@/features/osp-id/detail';
import { calculateDistance, getUserLocation } from '@/utils/useGeo';
import { PharmacyInfoItem } from '@/entities/product/model';

const cityStore = useCityStore();
const pharmacies = ref<Array<PharmacyInfoItem>>([]);
const isReady = ref(false);

const {
  public: { isDefaultTheme },
} = useRuntimeConfig();

const OspMapInner = defineAsyncComponent(
  () => import('./map-inner/component.vue'),
);

const props = defineProps({
  productName: {
    type: String,
    required: true,
  },
  productIds: {
    type: Array as PropType<Array<string>>,
    required: true,
  },
  detailedTitle: {
    type: String,
    required: true,
  },
  minPrice: {
    type: String,
    default: '',
  },
});

const title = computed(() => {
  const theme = isDefaultTheme ? '36,6' : 'ГОРЗДРАВ';
  return cityStore.formTitleWithCity(
    `${isDefaultTheme ? 'Наличие ' : ''}${props.productName} в аптеках ${isDefaultTheme ? 'сети' : ''} ${theme}`,
    true,
  );
});

const { data: serverPharmacies } = await useAsyncData(
  'pharmacies',
  async () => {
    const { stores } = await productApi.getPharmacies(props.productIds);
    return stores;
  },
);

pharmacies.value = JSON.parse(JSON.stringify(serverPharmacies.value));

const onIntersect = async () => {
  if (isReady.value) {
    return;
  }
  const userLocation = await getUserLocation();
  if (userLocation) {
    // Добавляем distance
    pharmacies.value.forEach((pharmacy) => {
      pharmacy.distance = calculateDistance(
        userLocation.latitude,
        userLocation.longitude,
        pharmacy.latitude,
        pharmacy.longitude,
      );
    });

    // Сортировка аптек по расстоянию
    pharmacies.value.sort((a, b) => (a.distance || 0) - (b.distance || 0));
  }

  isReady.value = true;
};

const { b } = useStyle('osp-map-section');
</script>

<style scoped lang="scss">
$block: osp-map-section;

.#{$block} {
  &__skeleton {
    height: 500px;
    margin-top: 20px;
  }
}

.#{$block}--theme--gz {
  @include tablet {
    border: 1px solid color(grey-whisper);
    padding: 20px 32px;
  }
  .#{$block} {
    &__title {
      color: color(mine-shaft);
      font-size: 16px;
      font-weight: 700;
      line-height: 24px;
      margin-bottom: 16px;
      margin-left: 10px;

      @include small-desktop {
        font-size: 28px;
        font-weight: 700;
        line-height: 36px;
        margin-bottom: 16px;
        margin-left: 0;
      }

      @include desktop {
        font-size: 32px;
      }
    }
  }
}

.#{$block}--theme--366 {
  @include desktop {
    padding: 20px 30px;
    border-radius: 16px;
    background: color(white-light);
  }

  .#{$block} {
    &__title {
      @include fontRegularH3;
      color: color(mine-shaft);
      margin-bottom: 24px;
      padding: 0 16px;

      @include small-desktop {
        margin-bottom: 16px;
      }

      @include desktop {
        @include fontMedH1;
        margin-bottom: 20px;
      }
    }
  }
}
</style>
