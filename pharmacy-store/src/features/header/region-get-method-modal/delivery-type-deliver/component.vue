<template>
  <div :class="b(true)">
    <template v-if="favoriteStore.savedAddresses.length">
      <h2 :class="b('title')">{{ $t('header.deliveryAddress') }}</h2>

      <ul :class="b('addresses-list')">
        <AddressItem
          v-for="(address, index) in favoriteStore.savedAddresses"
          :key="`${address.address} - ${index}`"
          :address="address"
          :selected-address-index="selectedAddressIndex"
          :index="Number(index)"
          @on-address-click="onChangeSelectedAddress(index)"
          @on-delete="deleteAddress"
        />
      </ul>

      <h2 v-if="addingNewAddress" :class="b('title')">
        {{ $t('header.addDeliveryAddress') }}
      </h2>
    </template>

    <div
      v-if="favoriteStore.savedAddresses.length && !addingNewAddress"
      :class="b('add-new-address-btn')"
      @click="addingNewAddress = true"
    >
      <UiIcon
        :class="b('add-icon')"
        :name="IconName.PLUS"
        width="18"
        height="18"
      />
      {{ $t('header.addNewAddress') }}
    </div>

    <template v-if="addingNewAddress">
      <MapAddressSearchInput
        :model-value="deliveryForm.address"
        :hide-icon="true"
        :label="$t('checkout.formCity')"
        :default-font-size="true"
        label-color="#666666"
        :error-message="addressFieldErrorText"
        :locations="locations"
        :address-from-map="addressFromMap"
        autocomplete="off"
        @update:model-value="onChangeDeliveryAddress"
        @select-address="checkAddressIsFilled"
      />

      <div :class="b('address-details')">
        <FormInput
          v-model:value="deliveryForm.entrance"
          :is-flat-bottom="false"
          :is-flat-right="false"
          :label="$t('checkout.formEntrance')"
          :default-font-size="true"
          label-color="#666666"
          numbers-only
        />

        <FormInput
          v-model:value="deliveryForm.floor"
          :is-flat-bottom="false"
          :is-flat-right="false"
          :label="$t('checkout.formFloor')"
          :default-font-size="true"
          label-color="#666666"
          numbers-only
        />

        <FormInput
          v-model:value="deliveryForm.apartment"
          :is-flat-bottom="false"
          :is-flat-right="false"
          :label="$t('checkout.formHome')"
          :default-font-size="true"
          label-color="#666666"
          numbers-only
        />
      </div>

      <FormButton
        :size="ButtonSize.LARGE"
        :style-type="ButtonStyle.FILLED"
        :disabled="!isHouseChosen"
        :class="b('save-button')"
        @click="save"
      >
        {{ $t('header.save') }}
      </FormButton>
    </template>

    <FormButton
      v-if="favoriteStore.savedAddresses.length && !addingNewAddress"
      :size="ButtonSize.LARGE"
      :style-type="ButtonStyle.FILLED"
      :class="b('select-button')"
      @click="selectAddress"
    >
      {{ $t('header.select') }}
    </FormButton>
  </div>
</template>

<script setup lang="ts">
import { computed, reactive, ref, watch } from 'vue';
import { useI18n } from 'vue-i18n';
import { DaDataSuggestionAnyType } from 'vue-dadata-3/dist/types';
import { useStyle } from '@/shared/lib/style';
import { FormInput } from '@/shared/ui/form/input';
import { MapAddressSearchInput } from '@/features/map/address-search-input';
import { useCityStore } from '@/entities/city';
import { ButtonSize, ButtonStyle, FormButton } from '@/shared/ui/form/button';
import { useFavoriteStore } from '@/entities/favorite/store';
import { DeliveryFormAddress } from '@/features/header/region-get-method-modal/model';
import { AddressItem } from '@/features/header/region-get-method-modal/address-item';
import { IconName, UiIcon } from '@/shared/ui/icon';
import { IDeliveryPoint } from '@/entities/favorite/model';

const props = defineProps({
  isEdit: {
    type: Boolean,
    default: false,
  },
  addressFromMap: {
    type: String,
    default: '',
  },
});

const { t } = useI18n();
const cityStore = useCityStore();
const favoriteStore = useFavoriteStore();

const isHouseChosen = ref<boolean | null>(null);
const isLoading = ref(false);
const errorMessage = ref<string>('');
const addingNewAddress = ref<boolean>(false);

const selectedAddressIndex = ref<number | null>(null);

const deliveryForm = reactive<DeliveryFormAddress>({
  address: '',
  house: '',
  entrance: '',
  floor: '',
  regionId: '',
  apartment: '',
  cordsAddress: '',
  latitude: 0,
  longitude: 0,
  active: false,
});

onMounted(() => {
  if (
    !favoriteStore.savedAddresses.length ||
    favoriteStore.savedAddresses.length === 0
  ) {
    addingNewAddress.value = true;
  }

  deliveryForm.regionId = cityStore.activeRegion?.regionId || '';
});

const addressFieldErrorText = computed<string>(() => {
  const noHouseSelected = !isHouseChosen.value;
  const isNotFilled = !deliveryForm.address;
  const addressNotMatch =
    !noHouseSelected &&
    deliveryForm.cordsAddress &&
    deliveryForm.cordsAddress !== deliveryForm.address;
  let errorAddress: string = '';

  if (noHouseSelected || isNotFilled) {
    errorAddress = t('checkout.errorInEnteredAddress');
  } else if (addressNotMatch) {
    errorAddress = t('checkout.errorAddressMatch');
  }

  return errorAddress;
});

const locations = computed(() => {
  return {
    locations: cityStore.dadataRegions,
  };
});

function onChangeDeliveryAddress(deliveryAddress: string) {
  deliveryForm.address = deliveryAddress;

  if (
    isHouseChosen.value &&
    deliveryForm.cordsAddress &&
    deliveryForm.cordsAddress !== deliveryForm.address
  ) {
    deliveryForm.house = '';
    deliveryForm.apartment = '';

    if (!deliveryAddress) {
      clearDeliveryCoordinates();
    }
  }
}

function clearDeliveryCoordinates() {
  deliveryForm.cordsAddress = '';
  deliveryForm.longitude = 0;
  deliveryForm.latitude = 0;
}

async function checkAddressIsFilled(daData: DaDataSuggestionAnyType) {
  if (isLoading.value) {
    return;
  }

  emit('select-address', daData);

  if (
    !deliveryForm.address.trim() ||
    !('geo_lat' in daData.data) ||
    !daData.data.street ||
    !daData.data.house ||
    !daData.data.geo_lat ||
    !daData.data.geo_lon
  ) {
    isHouseChosen.value = false;

    return;
  }

  errorMessage.value = '';
  isHouseChosen.value = true;
  deliveryForm.house = daData.data.house;
  deliveryForm.cordsAddress = daData.value;
  deliveryForm.latitude = Number(daData.data.geo_lat);
  deliveryForm.longitude = Number(daData.data.geo_lon);
  deliveryForm.apartment = daData.data.flat || '';
  deliveryForm.regionId = cityStore.activeRegion?.regionId || '';
}

async function save() {
  deliveryForm.regionId = cityStore.activeRegion?.regionId || '';
  emit('on-save-address', deliveryForm);
}

async function selectAddress() {
  emit('on-save-address-index', selectedAddressIndex.value);
}

function onChangeSelectedAddress(index: number) {
  selectedAddressIndex.value = index;
  emit('show-on-map', favoriteStore.savedAddresses[index]);
}

function deleteAddress(index: number) {
  favoriteStore.deleteAddress(index);
  if (favoriteStore.savedAddresses.length < 1) {
    addingNewAddress.value = true;
  }
}

watch(
  () => props.addressFromMap,
  () => {
    if (props.addressFromMap && addingNewAddress.value) {
      deliveryForm.address = props.addressFromMap;
    }
  },
);

const emit = defineEmits([
  'select-address',
  'on-save-address',
  'show-on-map',
  'show-loader',
  'on-save-address-index',
]);

const { b } = useStyle('delivery-type-deliver');
</script>

<style scoped lang="scss">
$block: delivery-type-deliver;

.#{$block} {
  max-height: none;
  overflow-x: auto;

  @include tablet {
    max-height: 346px;
  }

  &__location {
    margin-top: 24px;
    display: flex;
    flex-direction: column;
    gap: 20px;
  }

  &__address-details {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    gap: 16px;
    margin: 20px 0 20px 0;

    @include tablet {
      display: flex;
      gap: 16px;
    }
  }

  &__save-button {
    width: 100%;
  }

  &__title {
    @include fontSemiBoldRegular;
    line-height: 24px;
    margin-bottom: 20px;

    &:first-child {
      margin-bottom: 8px;
    }
  }

  &__addresses-list {
    list-style-type: none;
    padding: 0;
    margin-bottom: 20px;
  }

  &__add-new-address-btn {
    @include fontSemiBoldRegular;
    line-height: 24px;
    display: flex;
    align-items: center;
    gap: 12px;

    @include hover {
      opacity: 0.7;
    }
  }

  &__add-icon {
    color: color('primary');
  }

  &__select-button {
    position: absolute;
    left: 50%;
    bottom: 10px;
    transform: translateX(-50%);
    width: calc(100% - 48px);
  }
}

.#{$block}--theme--gz {
  .#{$block} {
    &__select-button {
      width: calc(100% - 48px);
    }
  }
}

:deep(.address-search-input__suggestions) {
  max-height: 150px;
}

:deep(.address-search-input) {
  padding-top: 6px;
}
</style>
