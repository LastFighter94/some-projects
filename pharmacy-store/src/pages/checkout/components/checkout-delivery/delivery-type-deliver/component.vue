<template>
  <div :class="b(true)">
    <LoginDeliver v-if="!authorized" />

    <!-- форма заполнения адреса -->
    <div v-if="authorized" :class="b('deliver')">
      <div v-if="favoriteStore.savedAddresses.length">
        <div :class="b('address-title')">
          {{ $t('checkout.deliveryAddress') }}
        </div>

        <ul :class="b('addresses-list')">
          <AddressItem
            v-for="(address, index) in favoriteStore.savedAddresses"
            :key="`${address.address} - ${index}`"
            :address="address"
            :selected-address-index="selectedAddressIndex"
            :index="Number(index)"
            @on-address-click="onChangeSelectedAddress(Number(index))"
            @on-delete="deleteAddressModalChangeVisible(true, address)"
          />
        </ul>
      </div>

      <FormButton
        v-if="!addingNewAddress && favoriteStore.savedAddresses.length"
        block
        :size="ButtonSize.LARGE"
        :style-type="isDefaultTheme ? ButtonStyle.BORDER : ButtonStyle.FILLED"
        :class="b('add-address-btn')"
        @click="addingNewAddress = true"
      >
        {{ $t('checkout.addDeliveryAddress') }}
      </FormButton>

      <div :class="b('content')">
        <UiIcon
          :class="b('close-btn')"
          :name="IconName.CLOSE"
          @click="closeModal"
        />

        <template
          v-if="
            !favoriteStore.savedAddresses.length ||
            isPreSelectionForcedDecline ||
            addingNewAddress
          "
        >
          <div v-if="!addingNewAddress" :class="b('head')">
            <p :class="b('head-title')">
              {{ $t('checkout.deliveryAddress') }}
            </p>
          </div>

          <div
            v-if="favoriteStore.savedAddresses.length"
            :class="b('adding-address-header')"
          >
            <p :class="b('head-title')">
              {{ $t('checkout.addingDeliveryAddress') }}
            </p>

            <p
              :class="b('head-title-cancel')"
              @click="addingNewAddress = false"
            >
              {{ $t('checkout.cancel') }}
            </p>
          </div>

          <div :class="b('location')">
            <MapAddressSearchInput
              :model-value="checkoutStore.deliveryForm.address"
              :hide-icon="true"
              :label="$t('checkout.formCity')"
              :default-font-size="true"
              label-color="#666666"
              :error-message="addressFieldErrorText"
              :locations="locations"
              autocomplete="off"
              @update:model-value="onChangeDeliveryAddress"
              @select-address="checkPreSelect"
            />

            <div :class="b('address-details')">
              <FormInput
                v-model:value="checkoutStore.deliveryForm.entrance"
                :is-flat-bottom="false"
                :is-flat-right="false"
                :label="$t('checkout.formEntrance')"
                :default-font-size="true"
                label-color="#666666"
                @blur="updateAddress"
              />

              <FormInput
                v-model:value="checkoutStore.deliveryForm.floor"
                :is-flat-bottom="false"
                :is-flat-right="false"
                :label="$t('checkout.formFloor')"
                :default-font-size="true"
                label-color="#666666"
                @blur="updateAddress"
              />

              <FormInput
                v-model:value="checkoutStore.deliveryForm.home"
                :is-flat-bottom="false"
                :is-flat-right="false"
                :label="$t('checkout.formHome')"
                :default-font-size="true"
                label-color="#666666"
                @blur="updateAddress"
              />
            </div>
          </div>
        </template>
        <div :class="b('comment')">
          <div
            v-if="isFormFilled || favoriteStore.savedAddresses.length"
            :class="b('deliver-form')"
          >
            <h2 :class="b('deliver-form-title')">Выберите время доставки</h2>
            <div :class="b('deliver-form-section')">
              <DeliverySelect
                v-model="checkoutStore.selectedDeliveryDate"
                placeholder="Дата доставки"
                :options="checkoutStore.deliveryTimeSlots.dropDownList.date"
                :is-loading="isLoading"
                @change="onChangeSelectedDeliveryDate"
              />

              <DeliverySelect
                v-model="checkoutStore.selectedDeliveryTime"
                placeholder="Время доставки"
                :options="deliveryTimeOptions"
                :is-loading="isLoading"
                @change="onChangeSelectedDeliveryTime"
              />
            </div>
          </div>
          <p v-if="!isFormFilled" :class="b('instructions')">
            {{ $t('checkout.enterDeliveryAddress') }}
          </p>
          <FormInput
            v-model:value="checkoutStore.deliveryForm.comment"
            :is-flat-bottom="false"
            :is-flat-right="false"
            :label="$t('checkout.formComment')"
            :default-font-size="true"
            label-color="#666666"
            @blur="updateAddress"
          />
        </div>
      </div>

      <div :class="b('checkout-order-mobile')">
        <FormButton
          :block="true"
          :size="ButtonSize.LARGE"
          :disabled="checkoutStore.selectedDeliveryTime === null"
          @click="saveClicked"
        >
          Сохранить
        </FormButton>
      </div>

      <UiTextNotice v-if="errorMessage" :text="errorMessage" error />
      <UiTextNotice v-if="errorMessageSave" :text="errorMessageSave" error />
    </div>

    <!-- форма отображения на моб версии -->
    <div
      v-if="authorized && isSavedAddressOnMobile"
      :class="b('mobile-summary-info')"
    >
      <div :class="b('delivery-row')">
        Доставка курьером
        <span :class="b('delivery-row-price')">{{
          formatCurrency(totals?.totalDeliveryCost || 0)
        }}</span>
      </div>

      <div :class="b('delivery-row-2')">
        {{ deliveryInterval }}
      </div>

      <div :class="b('delivery-row-2')">
        {{ checkoutStore.state?.deliveryInfo?.address }}
      </div>

      <FormButton
        :class="b('change-address-btn')"
        :style-type="ButtonStyle.BORDER"
        :block="true"
        @click="changeAddressClicked"
      >
        Изменить адрес
      </FormButton>
    </div>

    <CheckoutPreSelectModal
      v-if="isPreSelectModalVisible && checkoutStore.isPreSelection"
      :show="isPreSelectModalVisible"
      change-type="switchAddress"
      @close-modal="closePreSelectModal"
      @confirm-change="confirmChangePreSelect"
    />

    <CheckoutDeleteAddressModal
      :show="isDeleteAddressModalVisible"
      :address="
        favoriteStore.savedAddresses[deletingAddressIndex]
          ? favoriteStore.savedAddresses[deletingAddressIndex].address
          : ''
      "
      @close-modal="deleteAddressModalChangeVisible(false)"
      @confirm-delete="deleteAddress"
    />
  </div>
</template>

<script setup lang="ts">
import { computed, ref, onMounted, onBeforeUnmount } from 'vue';
import { DaDataSuggestionAnyType } from 'vue-dadata-3/dist/types';
import { useI18n } from 'vue-i18n';
import { useRuntimeConfig } from 'nuxt/app';
import { LoginDeliver } from '@/pages/checkout/components/checkout-delivery/delivery-type-deliver/login-deliver';
import { DeliverySelect } from '@/pages/checkout/components/checkout-delivery/delivery-type-deliver/delivery-select';
import { UiIcon, IconName } from '@/shared/ui/icon';
import { FormInput } from '@/shared/ui/form/input';
import { useStyle } from '@/shared/lib/style';
import { useUserStore } from '@/entities/user';
import { useCheckoutStore } from '@/entities/checkout/store';
import { MapAddressSearchInput } from '@/features/map/address-search-input';
import { useCityStore } from '@/entities/city';
import { UiTextNotice } from '@/shared/ui/text-notice';
import { ButtonSize, ButtonStyle, FormButton } from '@/shared/ui/form/button';
import { formatCurrency } from '@/shared/lib/formatter';
import { getTimeslotLabel } from '@/entities/checkout/helpers/convert-time-slots';
import { CheckoutPreSelectModal } from '@/pages/checkout/components/checkout-pre-select-modal';
import { CheckoutDeleteAddressModal } from '@/pages/checkout/components/checkout-delete-address-modal';
import { useFavoriteStore } from '@/entities/favorite/store';
import { AddressItem } from '@/features/header/region-get-method-modal/address-item';
import { IDeliveryPoint } from '@/entities/favorite/model';

const props = defineProps({
  isPreSelectionForcedDecline: {
    type: Boolean,
    default: false,
  },
});

const {
  public: { isDefaultTheme },
} = useRuntimeConfig();

const { t } = useI18n();
const checkoutStore = useCheckoutStore();
const favoriteStore = useFavoriteStore();
const userStore = useUserStore();
const cityStore = useCityStore();

const isLoading = ref(false);
const isPreSelectModalVisible = ref(false);
const isDeleteAddressModalVisible = ref(false);
const deletingAddressIndex = ref(0);
const dadataSuggestion = ref<DaDataSuggestionAnyType | null>(null);
const oldAddressValue = ref('');

const errorMessage = ref<string>('');
const errorMessageSave = ref<string>('');
const isHouseChosen = ref<boolean | null>(null);
const selectedAddressIndex = ref<number | null>(null);
const addingNewAddress = ref<boolean>(false);

const addressFieldErrorText = computed<string>(() => {
  const noHouseSelected = isHouseChosen.value === false;
  const isNotFilled =
    checkoutStore.hasErrorBeforeMakeOrder &&
    !checkoutStore.deliveryForm.address;
  const addressNotMatch =
    !noHouseSelected &&
    checkoutStore.deliveryCoordinates.address &&
    checkoutStore.deliveryCoordinates.address !==
      checkoutStore.deliveryForm.address;
  let errorAddress: string = '';

  if (noHouseSelected || isNotFilled) {
    errorAddress = t('checkout.errorInEnteredAddress');
  } else if (addressNotMatch) {
    errorAddress = t('checkout.errorAddressMatch');
  }

  return errorAddress;
});

const isSavedAddressOnMobile = computed(() => {
  return Boolean(
    checkoutStore.savedAddressOnMobile &&
      checkoutStore.selectedDeliveryTime !== null &&
      checkoutStore.state.deliveryInfo,
  );
});

const deliveryTimeOptions = computed(() =>
  checkoutStore.selectedDeliveryDate
    ? checkoutStore.deliveryTimeSlots.dropDownList.time[
        checkoutStore.selectedDeliveryDate
      ]
    : [],
);

const authorized = computed(() => {
  return userStore.isAuthorized;
});

const isFormFilled = computed(() => {
  return checkoutStore.deliveryForm.house;
});

const locations = computed(() => {
  return {
    locations: cityStore.dadataRegions,
  };
});

const totals = computed(() => {
  return checkoutStore.state.totals;
});

const deliveryInterval = computed(() => {
  if (!checkoutStore.state?.deliveryInfo?.timeslot) {
    return '';
  }

  const { start, end } = checkoutStore.state?.deliveryInfo.timeslot || {};

  const { dateLabel, timeLabel } = getTimeslotLabel(start || '', end || '');

  return `${dateLabel} ${timeLabel}`;
});

// либо обновили страницу либо - переключили вкладку
// поэтому запросим тайм слоты
onMounted(async () => {
  if (checkoutStore.deliveryForm.address) {
    oldAddressValue.value = checkoutStore.deliveryForm.address;
  }

  if (
    checkoutStore.deliveryCoordinates.address &&
    checkoutStore.deliveryCoordinates.longitude &&
    !checkoutStore.deliveryTimeSlots.timeSlotsFromServer.length
  ) {
    checkoutStore.clearTimeSlots();

    isLoading.value = true;
    const resTimeSlots = await checkoutStore.fetchTimeSlots(
      checkoutStore.deliveryCoordinates,
    );

    if (!resTimeSlots) {
      errorMessage.value = t('checkout.errorTimeSlots');
    }

    isLoading.value = false;
  }

  console.log(favoriteStore.savedAddresses);
});

onBeforeUnmount(() => {
  if (checkoutStore.isPreSelection) {
    checkoutStore.isPreSelectionForcedDecline = false;
  }
});

function closeModal() {
  checkoutStore.changeDeliveryType('pickup');
}

function onChangeDeliveryAddress(deliveryAddress: string) {
  checkoutStore.deliveryForm.address = deliveryAddress;

  if (
    isHouseChosen.value &&
    checkoutStore.deliveryCoordinates.address &&
    checkoutStore.deliveryCoordinates.address !==
      checkoutStore.deliveryForm.address
  ) {
    checkoutStore.deliveryForm.house = '';
    checkoutStore.deliveryForm.home = '';

    if (!deliveryAddress) {
      clearDeliveryCoordinates();
    }

    checkoutStore.clearTimeSlots();
  }
}

function clearDeliveryCoordinates() {
  checkoutStore.deliveryCoordinates.address = '';
  checkoutStore.deliveryCoordinates.longitude = 0;
  checkoutStore.deliveryCoordinates.latitude = 0;
}

function checkPreSelect(daData: DaDataSuggestionAnyType) {
  if (checkoutStore.isPreSelection) {
    if (
      !props.isPreSelectionForcedDecline &&
      daData.value !== oldAddressValue.value
    ) {
      isPreSelectModalVisible.value = true;
      dadataSuggestion.value = daData;
    } else {
      checkAddressIsFilled(daData);
    }
  } else {
    checkAddressIsFilled(daData);
  }
}

function closePreSelectModal() {
  isPreSelectModalVisible.value = false;
  if (dadataSuggestion.value)
    checkoutStore.deliveryForm.address = oldAddressValue.value;
}

function confirmChangePreSelect() {
  checkoutStore.isPreSelection = false;
  checkoutStore.isPreSelectionForcedDecline = true;
  emit('set-pre-selection-forced-decline');
  isPreSelectModalVisible.value = false;
  if (dadataSuggestion.value)
    checkAddressIsFilled(dadataSuggestion.value as DaDataSuggestionAnyType);
}

async function checkAddressIsFilled(daData: DaDataSuggestionAnyType) {
  if (isLoading.value) {
    return;
  }

  if (
    !checkoutStore.deliveryForm.address.trim() ||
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
  checkoutStore.deliveryForm.house = daData.data.house;
  checkoutStore.deliveryCoordinates.address = daData.value;
  checkoutStore.deliveryCoordinates.latitude = Number(daData.data.geo_lat);
  checkoutStore.deliveryCoordinates.longitude = Number(daData.data.geo_lon);
  checkoutStore.deliveryForm.home = daData.data.flat || '';

  checkoutStore.clearTimeSlots();

  isLoading.value = true;
  const resTimeSlots = await checkoutStore.fetchTimeSlots(
    checkoutStore.deliveryCoordinates,
  );

  if (!resTimeSlots) {
    errorMessage.value = t('checkout.errorTimeSlots');
    isLoading.value = false;
    return;
  }

  checkoutStore.selectedDeliveryDate =
    checkoutStore.deliveryTimeSlots.dropDownList.date[0].value;
  checkoutStore.selectedDeliveryTime =
    checkoutStore.deliveryTimeSlots.dropDownList.time[
      checkoutStore.selectedDeliveryDate
    ][0].value;
  isLoading.value = false;

  onChangeSelectedDeliveryTime();
}

function onChangeSelectedDeliveryDate() {
  checkoutStore.selectedDeliveryTime = null;
}

function updateAddress() {
  onChangeSelectedDeliveryTime();
}

async function onChangeSelectedDeliveryTime() {
  if (checkoutStore.selectedDeliveryTime === null) {
    return;
  }

  errorMessageSave.value = '';

  const isSuccess = await checkoutStore.saveDeliveryInfo({
    address: checkoutStore.deliveryCoordinates.address,
    entrance: checkoutStore.deliveryForm.entrance,
    floor: checkoutStore.deliveryForm.floor,
    apartment: checkoutStore.deliveryForm.home,
    latitude: checkoutStore.deliveryCoordinates.latitude,
    longitude: checkoutStore.deliveryCoordinates.longitude,
    comment: checkoutStore.deliveryForm.comment,
    timeslot:
      checkoutStore.deliveryTimeSlots.timeSlotsFromServer[
        checkoutStore.selectedDeliveryTime
      ],
  });

  if (!isSuccess) {
    errorMessageSave.value = 'Не удалось сохранить данные по доставке';
  } else {
    await checkoutStore.fetchPaymentCards();
  }
}

function saveClicked() {
  checkoutStore.savedAddressOnMobileVersion(true);
}

function changeAddressClicked() {
  checkoutStore.savedAddressOnMobileVersion(false);
}

async function onChangeSelectedAddress(index: number) {
  addingNewAddress.value = false;
  selectedAddressIndex.value = index;
  checkoutStore.deliveryForm.address =
    favoriteStore.savedAddresses[index].address;
  checkoutStore.deliveryForm.entrance =
    favoriteStore.savedAddresses[index].entrance;
  checkoutStore.deliveryForm.floor = favoriteStore.savedAddresses[index].floor;
  checkoutStore.deliveryForm.home =
    favoriteStore.savedAddresses[index].apartment;
  checkoutStore.deliveryCoordinates = {
    address: favoriteStore.savedAddresses[index].address,
    latitude: favoriteStore.savedAddresses[index].latitude,
    longitude: favoriteStore.savedAddresses[index].longitude,
  };
  isHouseChosen.value = true;

  checkoutStore.clearTimeSlots();

  try {
    if (selectedAddressIndex.value !== null) {
      await favoriteStore.changeActiveAddress(selectedAddressIndex.value);
    }
  } catch (e) {
    // eslint-disable-next-line
    console.log(e);
  } finally {
    isLoading.value = true;
    const resTimeSlots = await checkoutStore.fetchTimeSlots(
      checkoutStore.deliveryCoordinates,
    );

    if (!resTimeSlots) {
      errorMessage.value = t('checkout.errorTimeSlots');
      isLoading.value = false;
    } else {
      errorMessage.value = '';
    }

    checkoutStore.selectedDeliveryDate =
      checkoutStore.deliveryTimeSlots.dropDownList.date[0].value;
    checkoutStore.selectedDeliveryTime =
      checkoutStore.deliveryTimeSlots.dropDownList.time[
        checkoutStore.selectedDeliveryDate
      ][0].value;
    isLoading.value = false;

    onChangeSelectedDeliveryTime();
  }
}

function deleteAddress() {
  favoriteStore.deleteAddress(deletingAddressIndex.value);
  deleteAddressModalChangeVisible(false);

  if (favoriteStore.savedAddresses.length < 1) {
    addingNewAddress.value = true;
  }

  if (
    selectedAddressIndex.value === deletingAddressIndex.value &&
    favoriteStore.savedAddresses.length
  ) {
    onChangeSelectedAddress(0);
  }
}

function deleteAddressModalChangeVisible(
  value: boolean,
  address?: IDeliveryPoint,
) {
  isDeleteAddressModalVisible.value = value;
  if (address) {
    deletingAddressIndex.value = favoriteStore.savedAddresses.findIndex(
      (savedAddress) => savedAddress === address,
    );
  }
  if (favoriteStore.savedAddresses.length < 1) {
    addingNewAddress.value = true;
  }
}

const emit = defineEmits(['set-pre-selection-forced-decline']);

const { b } = useStyle('type-deliver');
</script>

<style scoped lang="scss">
$block: 'type-deliver';

.#{$block} {
  &__checkout-order-mobile {
    margin-top: 20px;

    @include tablet {
      display: none;
    }
  }

  &__deliver {
    position: fixed;
    display: flex;
    flex-direction: column;
    background: color(white-light);
    inset: 0;
    z-index: 1;
    padding: 16px;

    @include tablet {
      position: relative;
      display: flex;
      flex-direction: column;
      padding: 0;
    }

    &--saved-address {
      display: none;

      @include tablet {
        display: flex;
      }
    }
  }

  &__mobile-summary-info {
    display: block;

    @include tablet {
      display: none;
    }
  }

  &__change-address-btn {
    margin-top: 10px;
  }

  &__delivery-row {
    @include fontMedRegular;
  }

  &__delivery-row-2 {
    @include fontRegular;

    margin-top: 8px;
  }

  &__delivery-row-price {
    color: color(primary);
  }

  &__head {
    display: flex;
    justify-content: space-between;
    align-items: center;

    @include tablet {
      display: none;
    }
  }

  &__head-title {
    @include fontBoldRegular;
  }

  &__address-details {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 16px;

    @include tablet {
      display: flex;
      gap: 16px;
    }
  }

  &__location {
    margin-top: 24px;
    margin-bottom: 20px;
    display: flex;
    flex-direction: column;
    gap: 20px;
  }

  &__comment {
    display: flex;
    flex-direction: column;
    gap: 20px;
  }

  &__instructions {
    @include fontCapture();
  }

  &__address-title {
    @include fontBoldRegular;
    margin-bottom: 16px;
  }

  &__deliver-form-section {
    display: flex;
    flex-direction: column;
    gap: 16px;

    @include tablet {
      flex-direction: row;
    }
  }

  &__deliver-form-title {
    @include fontBoldRegular;
    margin-bottom: 10px;
  }

  &__addresses-list {
    list-style-type: none;
    padding: 0;
  }

  &__close-btn {
    display: block;
    position: absolute;
    top: 24px;
    right: 24px;

    @include tablet {
      display: none;
    }
  }

  &__add-address-btn {
    margin: 20px 0;
  }

  &__adding-address-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: 20px;
  }

  &__head-title-cancel {
    @include fontRegular;
    color: color(grey-dim);

    @include hover {
      cursor: pointer;
      opacity: 0.7;
    }
  }

  :deep(.text-message.text-message--error) {
    margin-top: 10px;
  }
}

.#{$block}--theme--gz {
  .#{$block} {
    &__add-address-btn {
      background: color(blue-gray-fon);
      color: color(primary);

      @include hover {
        background: color(blue-gray-fon);
        color: color(primary);
        opacity: 0.7;
      }
    }
  }
}

.#{$block}--theme--366 {
  .#{$block} {
  }
}
</style>
