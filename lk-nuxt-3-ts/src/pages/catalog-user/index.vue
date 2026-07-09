<template>
  <div :class="b()">
    <PageHeaderSection :name="'Введите личные данные'" />

    <div :class="b('content')">
      <div :class="b('left-or-top')">
        <div :class="b('block-wrapper', { 'user-data': true })">
          <CatalogDeviceBlockTitle
            :main-text="'1. Заполните поля'"
            :sub-text="''"
          />

          <UiNote
            :text="'Пожалуйста, указывайте реальные данные — при получении понадобится паспорт'"
            :color="NoteColors.Grey"
          />

          <UiInput
            v-for="(input, index) in userInputs"
            :key="index"
            v-model="input.model.value"
            :label="input.placeholder"
            :placeholder="input.placeholder"
            :was-edited-from-parent="wasEdited"
            :error-text="fillDataStr"
            :error="input.required && !input.model.value"
            autocomplete="on"
            :input-type="input.type"
            width="100%"
          />
          <!--    :with-icon="true"-->
          <!--    :is-disabled="true"-->
          <!--    замки в inputs - по следующим props активируются - можно сделать иначе-->

          <span :class="b('required-inputs-text')">
            * Обязательны для заполнения
          </span>
        </div>

        <div :class="b('block-wrapper', { 'only-mobile': true })">
          <CatalogDeviceBlockTitle
            :main-text="'2. Проставьте галочки и оплачивайте'"
            :sub-text="''"
          />

          <CatalogDevicePromoBlock
            v-model="promoString"
            :error="promoErrString"
            :success="isPromoSuccess"
            success-text="Промокод применен"
          />

          <CatalogDeviceAgreementCheckboxes
            v-model:oferta="isAgreeWithOferta"
            v-model:notifications="isAgreeWithNotifications"
            :is-required="isRequiredAgreementCheckboxesView"
          />
        </div>
      </div>

      <span
        :class="b('pay-after-getting-text', { 'only-mobile': true })"
        @click="submitSubscription(1)"
      >
        {{ rL.paymentsText.payAfterGetting }}
      </span>

      <div :class="b('right')">
        <div
          :class="
            b('block-wrapper', {
              'desktop-price-calculation': true,
              shadow: true,
            })
          "
        >
          <CatalogDeviceBlockTitle
            :main-text="'2. Проставьте галочки и оплачивайте'"
            :sub-text="''"
          />

          <PriceCalculateDesktop :is-loading-price="isLoadingPrice" />

          <CatalogDevicePromoBlock
            v-model="promoString"
            :error="promoErrString"
            :success="isPromoSuccess"
            success-text="Промокод применен"
          />

          <UiButton
            :is-loading="isLoadingPaymentLogic"
            :color="BtnColors.Primary"
            :name="rL.paymentsText.goToPayment"
            @click="submitSubscription(2)"
          />

          <UiButton
            :is-loading="isLoadingAfterPaymentLogic"
            :color="BtnColors.Outline"
            :name="rL.paymentsText.payAfterGetting"
            @click="submitSubscription(1)"
          />

          <CatalogDeviceAgreementCheckboxes
            v-model:oferta="isAgreeWithOferta"
            v-model:notifications="isAgreeWithNotifications"
            :is-required="isRequiredAgreementCheckboxesView"
          />
        </div>
      </div>

      <PriceCalculateMobile
        :is-loading-price="isLoadingPrice"
        :btn-text="rL.paymentsText.goToPayment"
        @continue-action="submitSubscription(2)"
      />
    </div>
  </div>
</template>

<script setup lang="ts" async>
import { useRoute } from 'nuxt/app';
import debounce from 'lodash/debounce';
import { useStyle } from '~/shared/lib/style.ts';
import { PageHeaderSection } from '~/features/page-header-section';
import { PriceCalculateDesktop } from '~/features/price-calculate/desktop';
import { PriceCalculateMobile } from '~/features/price-calculate/mobile';
import { CatalogDevicePromoBlock } from '~/pages/catalog-user/components/promo-block';
import { CatalogDeviceAgreementCheckboxes } from '~/pages/catalog-user/components/agreement-checkboxes';
import { BtnColors } from '~/shared/ui/button/model.ts';
import { UiButton } from '~/shared/ui/button';
import { type ApiResponse } from '~/app/api';
import {
  type SubscriptionCalculateResponse,
  type SubscriptionCreatePayload,
  type SubscriptionInfoResponse,
} from '~/entities/subscription/model';
import { subscriptionApi } from '~/entities/subscription';
import {
  createPayment,
  getPromoSubscriptionTariffType,
} from '~/shared/lib/glob-functions.ts';
import { useGlobalStore } from '~/entities/stores/globStore/store.ts';
import { useExtrasStore } from '~/entities/stores/extrasStore/store.ts';
import { normalizeRouteParam } from '~/shared/lib/router.ts';
import { useGadgetByDeviceParamName } from '~/shared/composition/useGadgetByDeviceParamName.ts';
import { CatalogDeviceBlockTitle } from '~/pages/catalog-extras/components/block-title';
import { NoteColors } from '~/shared/ui/note/model.ts';
import { UiNote } from '~/shared/ui/note';
import { UiInput } from '~/shared/ui/input';
import type { FormInputTypes } from '~/shared/ui/input/model.ts';
import { rL } from '~/shared/locale/ru.ts';
import { userApi } from '~/entities/user';
import { type NewUserInfoPayload } from '~/entities/user/model';
import { routerName } from '~/router/model.ts';

const { b } = useStyle('catalog-extras-page-block');

const globalStore = useGlobalStore();
const extrasStore = useExtrasStore();

const isLoadingPaymentLogic = ref<boolean>(false);
const isLoadingAfterPaymentLogic = ref<boolean>(false);

const isLoadingPrice = ref<boolean>(false);
const isPromoSuccess = ref<boolean>(false);
const isAgreeWithOferta = ref<boolean>(false);
const isAgreeWithNotifications = ref<boolean>(false);
const isRequiredAgreementCheckboxesView = ref<boolean>(false);
const wasEdited = ref<boolean>(false);
const promoErrString = ref<string>('');
const promoString = ref<string>('');

const userNameStr = ref<string>('');
const userFirstNameStr = ref<string>('');
const userFatherNameStr = ref<string>('');
const userEmailStr = ref<string>('');

const userInputs = [
  {
    model: userFirstNameStr,
    placeholder: 'Ваша фамилия *',
    required: true,
    type: 'text' as FormInputTypes,
  },
  {
    model: userNameStr,
    placeholder: 'Ваше имя *',
    required: true,
    type: 'text' as FormInputTypes,
  },
  {
    model: userFatherNameStr,
    placeholder: 'Ваше отчество',
    required: false,
    type: 'text' as FormInputTypes,
  },
  {
    model: userEmailStr,
    placeholder: 'Электронная почта *',
    required: true,
    type: 'email' as FormInputTypes,
  },
];

const fillDataStr = 'Заполните данные';

const route = useRoute();
const router = useRouter();

const deviceParam = computed(() => {
  return normalizeRouteParam(route.params.device);
});

const { gadget } = useGadgetByDeviceParamName(deviceParam, globalStore);

const debouncedCalculatePrice = debounce(async () => {
  await calculatePrice();
}, 1000); // 1000ms delay

watch(
  promoString,
  () => {
    debouncedCalculatePrice();
  },
  { deep: true },
);

const newSubscription = globalStore.getNewSubscription;
const client = globalStore.getClient;

// strange fall back case - обработан
if (gadget.value?.id !== newSubscription?.device) {
  globalStore.setNewSubscription(null);
}

const calculatePrice = async () => {
  isLoadingPrice.value = true;
  const gadgetValue = gadget.value;

  if (!gadgetValue || !newSubscription) return;

  try {
    const data: ApiResponse<SubscriptionCalculateResponse> =
      await subscriptionApi.calculateSubscriptionPrice({
        category: gadgetValue.categoyID,
        gadget: gadgetValue.id,
        period: newSubscription.period,
        promo: promoString.value,
        insurance: extrasStore.getInsurance,
        deliveryType: extrasStore.getDeliveryType,
        extras: extrasStore.getSelectedExtras,
        priceID: newSubscription.priceID,
        promoSubscriptionTariffType:
          getPromoSubscriptionTariffType(newSubscription),
      });

    if (data.error === 'none') {
      extrasStore.setTotalPrice(data.amount);

      if (data.discountDescription !== 'Промокод не действителен') {
        // подсвечиваем зеленым форму промокода
        promoErrString.value = '';
        isPromoSuccess.value = true;
      } else {
        // подсвечиваем красным форму промокода
        promoErrString.value = 'Такого промокода не существует';
        isPromoSuccess.value = false;
      }
    }
  } catch (e) {
    console.error(e);
  }

  isLoadingPrice.value = false;
};

const isValidDataToSend = computed(() => {
  return (
    userNameStr.value &&
    userFirstNameStr.value &&
    userEmailStr.value &&
    isAgreeWithOferta.value &&
    isAgreeWithNotifications
  );
});

const submitSubscription = async (paymentType = 1) => {
  // в зависимости от того какая нажата кнопка - paymentType === 1 или 2
  // оплатить потом === 1 оплатить сейчас === 2

  // чтобы дубль запросов избежать
  if (isLoadingAfterPaymentLogic.value || isLoadingPaymentLogic.value) return;

  if (!isValidDataToSend.value) {
    isRequiredAgreementCheckboxesView.value = true;
    wasEdited.value = true;
  } else {
    if (paymentType === 1) {
      isLoadingAfterPaymentLogic.value = true;
    } else {
      isLoadingPaymentLogic.value = true;
    }

    await updateUser();

    if (paymentType === 1) {
      await createSubscription(paymentType);
    } else {
      const subscriptionId = await createSubscription(paymentType);
      if (globalStore.getClient?.city) {
        await createPayment(subscriptionId, globalStore.getClient.city);
      }
    }

    isLoadingAfterPaymentLogic.value = false;
    isLoadingPaymentLogic.value = false;
  }
};

const updateUser = async () => {
  if (!client) return;

  try {
    const payload: NewUserInfoPayload = {
      clientID: client.phone,
      phone: String(client.phone),
      email: userEmailStr.value,
      firstName: userNameStr.value,
      lastName: userFirstNameStr.value,
      patronymic: userFatherNameStr.value,
      city: client.city,
      communication: client.city,
    };

    await userApi.updateUserInfo(payload);
  } catch (error: any) {
    console.log('Catch error:', error);

    // если это axios ошибка
    const apiError = error?.response?.data;

    if (apiError?.error) {
      console.log('API error from catch:', apiError.error);
    }
  }
};

const createSubscription = async (paymentType: number) => {
  const gadgetValue = gadget.value;

  if (!gadgetValue || !newSubscription) return;

  try {
    const payload: SubscriptionCreatePayload = {
      category: gadgetValue.categoyID,
      gadget: gadgetValue.id,
      //
      period: newSubscription.period || newSubscription.month,
      promoSubscriptionTariffType:
        getPromoSubscriptionTariffType(newSubscription),
      //
      amount: extrasStore.getTotalPrice,
      insurance: extrasStore.getInsurance,
      deliveryType: extrasStore.getDeliveryType,
      extras: extrasStore.getSelectedExtras,
      priceID: extrasStore.getPriceId,
      office: extrasStore.getChosenOffice,
      //
      paymentType,
      address: '',
      promo: promoString.value,
      type: 2,
    };

    const data: SubscriptionInfoResponse =
      await subscriptionApi.createSubscription(payload);

    if (paymentType === 1) {
      if (!extrasStore.getDeliveryType) {
        // отправляем на успешную подписку и добавляем офис + payment type
        // router.push({ path: `/success-subscription/${office}/`, query: { paymentType } })
        await router.push({
          name: routerName.SUCCESS_SUBSCRIPTION,
          params: {
            office: extrasStore.getChosenOffice,
          },
          query: {
            paymentType,
          },
        });
      }
    }

    // eslint-disable-next-line consistent-return
    return data.subscriptions[data.subscriptions.length - 1].id;
  } catch (error: any) {
    console.log('Catch error:', error);

    // если это axios ошибка
    const apiError = error?.response?.data;

    if (apiError?.error) {
      console.log('API error from catch:', apiError.error);
    }
  }
};
</script>

<style scoped lang="scss">
$block: 'catalog-extras-page-block';

.#{$block} {
  display: flex;
  flex-direction: column;
  padding-bottom: 124px; // высота fixed-блока + отступы

  @include tablet {
    padding-bottom: 100px; // высота fixed-блока + отступы
  }

  &__content {
    display: flex;
    gap: 16px;
    flex-direction: column;

    @include desktop {
      flex-direction: row;
    }
  }

  &__left-or-top {
    display: flex;
    gap: 16px;
    height: fit-content;
    width: 100%;
    flex-direction: column;

    @include over-desktop {
      flex-direction: row;
    }
  }

  &__right {
    display: none;

    @include desktop {
      display: flex;
    }
  }

  &__block-wrapper {
    background-color: color('white');
    padding: 24px;
    border-radius: 24px;

    &--user-data {
      width: 100%;
      display: flex;
      flex-direction: column;
      gap: 16px;

      @include desktop {
        width: 536px;
      }

      @include over-desktop {
        width: 776px;
      }
    }

    &--only-mobile {
      display: flex;
      flex-direction: column;
      gap: 16px;

      @include desktop {
        display: none;
      }
    }

    &--desktop-price-calculation {
      min-width: 352px;
    }

    &--desktop-price-calculation {
      height: fit-content;
    }

    &--desktop-price-calculation {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    &--shadow {
      box-shadow:
        0 8px 12px -2px rgba(31, 31, 31, 0.05),
        0 2px 12px -4px rgba(0, 0, 0, 0.05);
    }
  }

  &__pay-after-getting-text {
    font-size: 14px;
    font-style: normal;
    font-weight: 600;
    line-height: 140%; /* 19.6px */
    letter-spacing: 0.12px;
    color: color('text-disabled');

    &--only-mobile {
      display: flex;
      width: 100%;
      justify-content: center;
      align-items: center;

      @include desktop {
        display: none;
      }
    }
  }

  &__required-inputs-text {
    font-size: 14px;
    font-style: normal;
    font-weight: 500;
    line-height: 140%; /* 19.6px */
    letter-spacing: 0.12px;
    color: color('faint-sd');
  }
}
</style>
