<template>
  <UiBreadcrumbs :list="breadcrumbs" />
  <UiContainer>
    <div :class="b(true)">
      <template v-if="isReady && currentPharmacy">
        <div :class="b('map-block')">
          <client-only>
            <Map
              ref="uiMapRef"
              :selected-item="currentPharmacy"
              :markers="currentPharmacy ? [currentPharmacy] : []"
              map-height="450px"
            />
          </client-only>
        </div>

        <div :class="b('info-block')">
          <h1 :class="b('title')">
            <span :class="b('title-text')">{{ title }} {{ currentPharmacy?.address }}</span>

            <ModalTooltip
              v-if="isGzTheme"
              text="Отметьте данную аптеку, чтобы легко выбирать её при оформлении заказа"
              width="425px"
              placement="bottom"
              :offset-main="2"
            >
              <UiIcon
                :key="
                  favoriteStore.isFavoritePharmacy(currentPharmacy)
                    ? 'fav'
                    : 'unfav'
                "
                :name="
                  favoriteStore.isFavoritePharmacy(currentPharmacy)
                    ? IconName.HEART
                    : IconName.HEART_V2
                "
                width="40"
                height="40"
                :class="b('favorite-icon')"
                @click="toggleFavoritePharmacy(currentPharmacy)"
              />
            </ModalTooltip>
          </h1>

          <p v-if="currentPharmacy?.metros?.length" :class="b('metro-text')">
            {{ $t('pharmacy.pharmacyAroundMetro') }}:
          </p>

          <template v-if="currentPharmacy?.metros?.length">
            <div
              v-for="metro in currentPharmacy?.metros"
              :key="metro.name"
              :class="b('metro')"
            >
              <span
                v-if="metro.color"
                :class="b('metro-dot')"
                :style="`background-color: #${metro.color}`"
              >
                <span v-if="isDefaultTheme">M</span>
              </span>
              {{ metro.name }}
            </div>
          </template>

          <p v-if="isGzTheme" :class="b('is-available')">
            <span>
              {{ $t('pharmacy.availableAtPharmacy') }}
            </span>
            {{ $t('pharmacy.in15minutes') }}
          </p>

          <div v-if="currentPharmacy?.schedule" :class="b('schedule')">
            <span v-if="isGzTheme" :class="b('info-title')">
              <UiIcon
                :name="IconName.CLOCK"
                width="20"
                height="20"
                :class="b('icon')"
              />
              {{ $t('pharmacy.timeWork') }}
            </span>
            <div>
              <p
                v-for="schedule in formatCombinedSchedule(
                  currentPharmacy.schedule,
                )"
                :key="schedule"
                :class="b('schedule-stroke')"
              >
                {{ schedule }}
              </p>
            </div>
          </div>

          <p v-if="currentPharmacy?.phone" :class="b('phone')">
            <span :class="b('info-title')">
              <UiIcon
                v-if="isGzTheme"
                :name="IconName.CALL"
                width="20"
                height="20"
                :class="b('icon')"
              />
              {{ $t('pharmacy.phone') }}
            </span>
            {{ currentPharmacy?.phone }}
          </p>

          <p v-if="currentPharmacy?.paymentMethod" :class="b('payment-method')">
            <span :class="b('info-title')">
              <UiIcon
                v-if="isGzTheme"
                :name="IconName.OK_CIRCLE"
                width="20"
                height="20"
                is-filled
                :class="b('icon')"
              />
              {{ $t('pharmacy.paymentMethod') }}
            </span>
            {{ paymentMethodText }}
          </p>

          <template v-if="currentPharmacy?.additionalInfo">
            <h2 :class="b('sub-title')">
              {{ $t('pharmacy.additionalInfo') }}
            </h2>
            <p :class="b('additional-info')">
              {{ currentPharmacy?.additionalInfo }}
            </p>
          </template>

          <template v-if="currentPharmacy?.howToGet">
            <h2 :class="b('sub-title')">
              {{ $t('pharmacy.howToGet') }}
            </h2>
            <p :class="b('additional-info')">
              {{ currentPharmacy?.howToGet }}
            </p>
          </template>
        </div>
      </template>
      <template v-else>
        <div :class="b('loader')">
          <UiSpinLoader :size="80" />
        </div>
      </template>
    </div>
  </UiContainer>
</template>

<script setup lang="ts">
import { createError, useAsyncData, useRequestURL, useRuntimeConfig } from 'nuxt/app';
import { ref, onMounted, computed } from 'vue';
import { Breadcrumb, UiBreadcrumbs } from '@/shared/ui/breadcrumbs';
import { UiContainer } from '@/shared/ui/blocks/container';
import { routerPath } from '@/router';
import { useCityStore } from '@/entities/city';
import { useStyle } from '@/shared/lib/style';
import { IconName, UiIcon } from '@/shared/ui/icon';
import { storesApi } from '@/entities/stores';
import { ILocalStore } from '@/entities/stores/model';
import { UiSpinLoader } from '@/shared/ui/spin-loader';
import { useFavoriteStore } from '@/entities/favorite/store';
import { ModalTooltip } from '@/shared/ui/modal/tooltip';
import { seoConfig } from '@/shared/config';
import { useMindbox } from '@/shared/services/mindbox';
import { PAYMENT_METHODS, PAYMENT_METHODS_TEXT } from '@/pages/apteki-id/model';
import { formatCombinedSchedule } from '@/utils/formatCombinedSchedule';

const {
  public: { isDefaultTheme, isGzTheme },
} = useRuntimeConfig();
const pageUrl = useRequestURL();
const pharmacyId = useRoute().params.id;
const currentPharmacy = ref<ILocalStore | null>(null);
const isReady = ref(false);
const title = ref('');
const mindbox = useMindbox();
const Map = defineAsyncComponent(() => import('@/shared/ui/map/component.vue'));

const cityStore = useCityStore();
const favoriteStore = useFavoriteStore();
const prevTitle = computed(() =>
  cityStore.formTitleWithCity('Аптеки', true, 'в'),
);
const breadcrumbs = ref<Breadcrumb[]>([]);

const { data } = await useAsyncData('getStoreById', () =>
  storesApi.getStoreById(pharmacyId),
);
const serverData = data.value;
isReady.value = true;

if (!serverData) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Page Not Found',
  });
}

currentPharmacy.value = serverData;
title.value = currentPharmacy.value ? currentPharmacy.value.name : '';
breadcrumbs.value = [
  { name: cityStore.mainPageName, link: routerPath.index() },
  { name: prevTitle.value, link: routerPath.aptekiMap() },
  { name: title.value },
];

function formatPaymentMethods(methods: string) {
  const paymentMethods = methods.split(',');

  const formattedMethods = paymentMethods
    .map((method) => {
      switch (method) {
        case PAYMENT_METHODS.CARD:
          return PAYMENT_METHODS_TEXT.CARD;
        case PAYMENT_METHODS.CASH:
          return PAYMENT_METHODS_TEXT.CASH;
        default:
          return null;
      }
    })
    .filter((method) => method !== null);

  return formattedMethods.join(', ');
}

const paymentMethodText = computed(() => {
  return formatPaymentMethods(currentPharmacy.value?.paymentMethod || '');
});

const toggleFavoritePharmacy = (pharmacy: ILocalStore) => {
  favoriteStore.toggleFavoritePharmacy(pharmacy);
};

onMounted(() => {
  if (currentPharmacy.value && currentPharmacy.value.storeId) {
    mindbox.viewProductPharmacies(currentPharmacy.value.storeId);
  }
});

useSeoMeta(seoConfig.aptekiIdPage(pageUrl, serverData));
const { b } = useStyle('current-pharmacy');
</script>

<style scoped lang="scss">
$block: current-pharmacy;

.#{$block} {
  display: flex;
  margin-bottom: 50px;
  flex-wrap: wrap;

  @include tablet {
    flex-wrap: nowrap;
  }

  &__map-block,
  &__info-block {
    padding: 1%;
    min-width: 320px;
  }

  &__info-block {
    width: 100%;
    margin-top: 25px;
    height: fit-content;

    @include tablet {
      width: 40%;
      margin-top: 0;
    }
  }

  &__map-block {
    height: 450px;
    margin-top: -20px;
    width: 100%;

    @include tablet {
      width: 56%;
    }
  }

  &__title {
    @include fontMedH3;
    margin-bottom: 20px;

    @include tablet {
      @include fontMedH2;
    }

    @include desktop {
      @include fontMedH1;
    }
  }

  &__metro {
    @include fontRegular;
    display: flex;
    align-items: center;
    margin-bottom: 12px;
  }

  &__metro-text {
    @include fontRegular;
  }

  &__schedule {
    @include fontRegular;
    align-items: center;
  }

  &__phone,
  &__payment-method,
  &__schedule {
    @include fontRegular;
    color: color(grey-nobel);
    display: flex;
    gap: 20px;
  }

  &__info-title {
    display: flex;
    gap: 4px;
  }

  &__sub-title {
    @include fontBoldRegular;
    margin-top: 15px;
  }

  &__additional-info {
    @include fontRegular;
    margin-top: 5px;
  }

  &__loader {
    display: flex;
    justify-content: center;
    align-items: center;
    margin: 50px 0;
    width: 100%;
  }
}

.#{$block}--theme--366 {
  .#{$block} {
    &__metro-dot {
      @include fontBoldSmall;
      color: white;
      width: 20px;
      height: 20px;
      display: flex;
      justify-content: center;
      align-items: center;
      border-radius: 50%;
      flex-shrink: 0;
    }

    &__metro {
      gap: 4px;
    }

    &__info-title {
      width: 105px;
    }
  }
}

.#{$block}--theme--gz {
  .#{$block} {
    &__is-available {
      @include fontBoldRegular;
      color: color(grey-nobel);
      margin-bottom: 5px;
      display: flex;
      gap: 16px;
    }

    &__title {
      display: flex;
      justify-content: space-between;
    }

    &__metro-dot {
      width: 12px;
      height: 12px;
      border-radius: 50%;
      flex-shrink: 0;
    }

    &__metro {
      gap: 8px;
    }

    &__schedule {
      color: color(grey-nobel);
    }

    &__info-title {
      @include fontCapture;
      width: 140px;
    }

    &__title-text {
      flex: 1;
    }

    &__favorite-icon {
      cursor: pointer;
      color: color(orange-main);
    }
  }
}
</style>
