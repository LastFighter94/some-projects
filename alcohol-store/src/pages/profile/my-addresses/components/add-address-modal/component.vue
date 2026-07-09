<template>
  <div :class="b()">
    <p :class="b('title')">Куда доставить заказ?</p>

    <p v-if="!selectedAddress" :class="b('text')">
      Укажите адрес доставки для удобства оформления заказов
    </p>

    <div :class="b('wrapper')">
      <div :class="b('left')">
        <UiTabs
          v-if="showMobileTabs"
          v-model:active-tab-index="selectedTabMobile"
          :class="b('tabs-mobile')"
          :tabs="['На карте', 'Списком']"
          :usual-text="true"
        />

        <UiTabs
          v-if="showDesktopTabs"
          v-model:active-tab-index="selectedTabDesktop"
          :class="b('tabs-desktop')"
          :tabs="['Доставка курьером', 'Магазин']"
          :usual-text="true"
        />

        <UiSearch
          v-if="showSearch"
          :class="b('search')"
          :model-value="search"
          placeholder="Поиск по адресу"
        />

        <ButtonGeo v-if="!selectedAddress" :class="b('geo')" />

        <div v-if="showListMobile" :class="b('list-wrapper')">
          <MyAddressesListCard
            v-for="item in serverData"
            :id="item.id"
            :key="item.id"
            :name="item.name"
            :address="item.address"
            :phone="item.phone"
            :metros="item.metros"
            :schedule="item.schedule"
            :payment-method="item.paymentMethod"
            :latitude="item.latitude"
            :longitude="item.longitude"
            :store-id="item.storeId"
            @on-click-card="handleSelectedAddress"
          />
        </div>

        <div
          v-if="selectedTabDesktop === 1 && !selectedAddress && isLegalEntity"
          :class="b('list-wrapper')"
        >
          <MyAddressesListCard
            v-for="item in serverData"
            :id="item.id"
            :key="item.id"
            :name="item.name"
            :address="item.address"
            :phone="item.phone"
            :metros="item.metros"
            :schedule="item.schedule"
            :payment-method="item.paymentMethod"
            :latitude="item.latitude"
            :longitude="item.longitude"
            :store-id="item.storeId"
            @on-click-card="handleSelectedAddress"
          />
        </div>
        <div
          v-if="!isLegalEntity && !selectedAddress"
          :class="b('list-wrapper')"
          class="desktop"
        >
          <MyAddressesListCard
            v-for="item in serverData"
            :id="item.id"
            :key="item.id"
            :name="item.name"
            :address="item.address"
            :phone="item.phone"
            :metros="item.metros"
            :schedule="item.schedule"
            :payment-method="item.paymentMethod"
            :latitude="item.latitude"
            :longitude="item.longitude"
            :store-id="item.storeId"
            @on-click-card="handleSelectedAddress"
          />
        </div>

        <AddAddressLegalEntity v-if="isLegalEntity && isCourierMode" />
        <AddAddressLegalEntity v-if="showDesktopLegalEntity" />

        <MyAddressesListCardItem
          v-if="(showSelectedItem && selectedStore) || showStoreDetailsCard"
          :store="selectedStore!"
          :is-add-modal-opened="isAddModalOpened"
          @back="onBackFromStoreDetails"
          @update:is-add-modal-opened="handleUpdateAddModalOpened"
        />
        <NoFoundResult v-if="isEmptyList" />
      </div>

      <div v-if="showMap" :class="b('map')">
        <ProductMap
          :markers="transformedStoresData"
          :selected-store="transformedSelectedStore"
          @marker-clicked="handleMarkerClicked"
        />
      </div>
      <MobileStoreInfoModal
        v-if="openStoreInfoMobile"
        @close="openStoreInfoMobile = false"
        @more-detail="openStoreInfoMobile = false"
      />
    </div>

    <MapStoreInfo
      v-if="isMapStoreInfo"
      :address="selectedStore?.address || ''"
      :schedule="selectedStore?.schedule?.name || ''"
      @exit="closeMapStoreInfo"
      @more-details="showStoreDetails"
    />
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { useAsyncData } from 'nuxt/app';
import { isPseudoMobile } from '@/shared/lib/browser';
import { storesApi } from '~/entities/stores';
import { type ILocalStore } from '~/entities/stores/model';
import { type IStoreData } from '~/pages/product-id/components/list/model';
import {
  mapLocalStoreToStoreData,
  mapLocalStoresToStoreData,
} from '~/entities/stores/model/mappers';
import { ProductMap } from '~/pages/product-id/components/map';
import { AddAddressLegalEntity } from '~/pages/profile/my-addresses/components/add-address-legal-entity';
import { MyAddressesListCard } from '~/pages/profile/my-addresses/components/list-card';
import { MyAddressesListCardItem } from '~/pages/profile/my-addresses/components/list-card-item';
import { MobileStoreInfoModal } from '~/pages/profile/my-addresses/components/mobile-store-info-modal';
import { NoFoundResult } from '~/pages/profile/my-addresses/components/no-result-found';
import { useStyle } from '~/shared/lib/style';
import { ButtonGeo } from '~/shared/ui/ui-button/button-geo';
import { UiTabs } from '~/shared/ui/ui-form/tabs';
import { UiSearch } from '~/shared/ui/ui-input/search';
import { MapStoreInfo } from '~/pages/profile/my-addresses/components/map-store-info';

const { data } = await useAsyncData<ILocalStore[]>('getStores', () =>
  storesApi.getStores(),
);

const serverData = computed(() => data.value);

const isMapStoreInfo = ref<boolean>(false);
const showStoreDetailsCard = ref<boolean>(false);

const transformedStoresData = computed(() =>
  mapLocalStoresToStoreData(serverData.value),
);

const transformedSelectedStore = computed((): IStoreData | null => {
  if (!selectedStore.value) return null;

  return mapLocalStoreToStoreData(selectedStore.value);
});

const isEmptyList = computed(() => !serverData.value?.length);

const props = defineProps<{
  isStoreMode?: boolean;
  isCourierMode?: boolean;
  isAddModalOpened?: boolean;
}>();

function handleUpdateAddModalOpened(value: boolean) {
  emits('update:isAddModalOpened', value);
}

const selectedTabMobile = ref(0);
const selectedTabDesktop = ref(0);
const selectedAddress = ref(false);
const selectedStore = ref<ILocalStore | null>(null);
const isLegalEntity = ref(false);
const openStoreInfoMobile = ref(false);
const search = ref('');

function handleSelectedAddress(store: ILocalStore) {
  selectedStore.value = store;
  selectedAddress.value = true;
}

function handleMarkerClicked(marker: IStoreData) {
  if (!serverData.value || !marker.id) return;

  const store = serverData.value.find((s) => s.id === marker.id);
  if (store) {
    selectedStore.value = store;
    isMapStoreInfo.value = true;
  }
}

function closeMapStoreInfo() {
  isMapStoreInfo.value = false;
}

function showStoreDetails() {
  isMapStoreInfo.value = false;
  showStoreDetailsCard.value = true;
}

function onBackFromStoreDetails() {
  if (showStoreDetailsCard.value) {
    showStoreDetailsCard.value = false;
  } else {
    selectedAddress.value = false;
    selectedStore.value = null;
  }
}

const isMobile = computed(() => isPseudoMobile());

const showMobileTabs = computed(
  () => !selectedAddress.value && !props.isCourierMode,
);
const showDesktopTabs = computed(() => isLegalEntity.value);

const showSearchMobileList = computed(
  () => !selectedAddress.value && selectedTabMobile.value === 1,
);
const showSearchDesktop = computed(
  () => !selectedAddress.value && !isMobile.value && !isLegalEntity.value,
);
const showSearch = computed(
  () => showSearchMobileList.value || showSearchDesktop.value,
);

const showListMobile = computed(() => showSearchMobileList.value);

const showMap = computed(
  () =>
    selectedTabMobile.value === 0 &&
    !props.isCourierMode &&
    !showStoreDetailsCard.value,
);

const showDesktopLegalEntity = computed(
  () =>
    selectedTabDesktop.value === 0 && !isMobile.value && isLegalEntity.value,
);

const showSelectedItem = computed(
  () =>
    (selectedAddress.value && selectedTabDesktop.value === 1) ||
    (selectedAddress.value && isMobile.value) ||
    (selectedAddress.value && !isLegalEntity.value),
);

const emits = defineEmits(['update:isAddModalOpened']);

const { b } = useStyle('my-addresses-map-section');
</script>

<style scoped lang="scss">
$block: 'my-addresses-map-section';

.#{$block} {
  width: 100%;

  &__title {
    color: color(dark-violet);
    font-size: 22px;
    font-weight: 700;
    line-height: 120%;

    @include small-desktop {
      font-size: 24px;
    }
  }

  &__text {
    margin-top: 16px;
    color: color(dark-grey);
    font-size: 14px;
    font-weight: 500;
    line-height: 130%;

    @include small-desktop {
      margin-top: 12px;
      font-size: 16px;
      line-height: 140%;
      letter-spacing: 0.16px;
    }
  }

  &__wrapper {
    @include small-desktop {
      margin-top: 20px;
      display: flex;
      gap: 20px;
    }
  }

  &__left {
    @include small-desktop {
      min-width: 453px;
    }
  }

  &__map {
    width: 100%;
    margin-top: 16px;
    border-radius: 16px;
    overflow: hidden;
  }

  &__image {
    object-fit: cover;
    max-height: 545px;

    @include small-desktop {
      min-width: 630px;
      max-height: 630px;
      height: 100%;
    }
  }

  &__tabs-mobile {
    margin-top: 20px;
    @include small-desktop {
      display: none;
    }
  }

  &__tabs-desktop {
    display: none;

    @include small-desktop {
      display: grid;
    }
  }

  &__search {
    margin-top: 12px;

    @include small-desktop {
      margin-top: 16px;
    }
  }

  &__geo {
    margin-top: 12px;

    @include small-desktop {
      margin-top: 8px;
    }
  }

  &__list-wrapper {
    position: relative;
    margin-top: 12px;
    display: flex;
    flex-direction: column;
    gap: 8px;

    @include small-desktop {
      margin-top: 24px;
      max-height: 434px;
      overflow-y: scroll;
    }
  }
}

.desktop {
  display: none;

  @include small-desktop {
    display: flex;
  }
}
</style>
