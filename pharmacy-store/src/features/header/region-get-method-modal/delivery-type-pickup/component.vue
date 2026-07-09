<template>
  <div :class="b(true)">
    <div :class="b('search-line', { 'margin-on-mobile': showOnMobile })">
      <UiIcon
        v-if="showOnMobile"
        :class="b('back-icon')"
        width="40"
        height="40"
        :name="IconName.ARROW_DOWN"
        @click="emit('hide-list')"
      />

      <MapAddressSearchInput
        v-model="search"
        :placeholder="$t('header.pharmacySearch')"
        :locations="locations"
        @select-address="onSelectAddress"
      />
    </div>

    <MapFilters
      v-if="showOnMobile"
      :around-clock="aroundClock"
      :work-today="workNow"
      @change-around-clock="onChangeAroundClock"
      @change-work-now="onChangeWorkNow"
    />

    <div :class="b('lists-container', { 'show-on-mobile': showOnMobile })">
      <PharmacyList
        v-if="favoriteStore.favoritePharmacies.length"
        :stores-list="favoriteStore.favoritePharmacies as ILocalStore[]"
        :title="
          favoriteStore.favoritePharmacies.length
            ? $t('header.favoritePharmacies')
            : ''
        "
        @on-pharmacy-clicked="showOnMobile ? onPharmacyClicked : () => {}"
        @on-pharmacy-select="onPharmacySelect"
      />

      <PharmacyList
        :stores-list="filteredStoresList"
        :title="
          favoriteStore.favoritePharmacies.length
            ? $t('header.allPharmacies')
            : ''
        "
        @on-pharmacy-clicked="showOnMobile ? onPharmacyClicked : () => {}"
        @on-pharmacy-select="onPharmacySelect"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, PropType } from 'vue';
import { DaDataSuggestionAnyType } from 'vue-dadata-3/dist/types';
import { useStyle } from '@/shared/lib/style';
import { MapAddressSearchInput } from '@/features/map/address-search-input';
import { useCityStore } from '@/entities/city';
import { ILocalStore } from '@/entities/stores/model';
import { useFavoriteStore } from '@/entities/favorite/store';
import { PharmacyList } from '@/features/header/region-get-method-modal/pharmacy-list';
import { IconName, UiIcon } from '@/shared/ui/icon';
import { MapFilters } from '@/features/header/region-get-method-modal/map-filters';

const props = defineProps({
  storesList: {
    type: Array as PropType<ILocalStore[]>,
    default: () => [],
  },
  showOnMobile: {
    type: Boolean,
    default: false,
  },
  aroundClock: {
    type: Boolean,
    default: false,
  },
  workNow: {
    type: Boolean,
    default: false,
  },
});

const cityStore = useCityStore();
const favoriteStore = useFavoriteStore();

const search = ref('');

const locations = computed(() => {
  return {
    locations: cityStore.dadataRegions,
  };
});

const filteredStoresList = computed(() => {
  if (favoriteStore.favoritePharmacies.length) {
    const favoriteStoreIds = new Set(
      favoriteStore.favoritePharmacies.map((pharmacy) => pharmacy.storeId),
    );
    return props.storesList.filter(
      (pharmacy) => !favoriteStoreIds.has(pharmacy.storeId),
    );
  }

  return props.storesList;
});

function onSelectAddress(item: DaDataSuggestionAnyType) {
  emit('select-address', item);
}

function onPharmacyClicked(pharmacy: ILocalStore) {
  emit('show-on-map', pharmacy);
}

function onPharmacySelect(pharmacy: ILocalStore) {
  emit('select-pharmacy', pharmacy);
}

function onChangeAroundClock(value: boolean) {
  emit('change-around-clock', value);
}

function onChangeWorkNow(value: boolean) {
  emit('change-work-now', value);
}

const emit = defineEmits([
  'show-on-map',
  'select-pharmacy',
  'select-address',
  'hide-list',
  'change-work-now',
  'change-around-clock',
]);

const { b } = useStyle('delivery-type-pickup');
</script>

<style scoped lang="scss">
$block: delivery-type-pickup;

.#{$block} {
  max-height: none;
  overflow-y: visible;

  @include tablet {
    overflow-y: hidden;
  }

  &__lists-container {
    display: none;

    @include tablet {
      display: block;
      overflow-y: auto;
      max-height: 285px;
    }

    &--show-on-mobile {
      display: block;
      margin-top: 16px;
    }
  }

  &__search-line {
    display: flex;
    gap: 20px;
    align-items: center;
    margin-bottom: 8px;

    @include tablet {
      margin-bottom: 16px;
    }

    &--margin-on-mobile {
      margin-bottom: 24px;
    }
  }

  &__back-icon {
    transform: rotate(90deg);
    color: color('grey-nobel');
    cursor: pointer;
  }
}
</style>
