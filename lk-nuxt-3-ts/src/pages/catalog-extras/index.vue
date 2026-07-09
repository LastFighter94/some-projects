<template>
  <div :class="b()">
    <PageHeaderSection :name="'Оформление подписки'" />

    <div :class="b('content')">
      <div :class="b('left-or-top')">
        <div
          v-if="selectedPriceInfo?.extras.length"
          :class="b('block-wrapper', { 'extras-options': true })"
        >
          <template v-if="selectedPriceInfo?.extras.length">
            <CatalogDeviceBlockTitle
              :main-text="'Дополнительные услуги'"
              :sub-text="'Выберите опции для комфортной работы'"
              :class="b('catalog-device-block-title')"
            />

            <CatalogDeviceExtrasOptions
              v-model:selected-extras="selectedExtras"
              v-model:insurance-param-to-send="insuranceParamToSend"
              :has-insurance="hasInsurance"
              :extras="selectedPriceInfo.extras"
              :extra-period="period"
              :insurance-price="selectedPriceInfo.insurancePrice"
            />
          </template>
        </div>

        <div
          :class="
            b('block-wrapper', {
              'getting-method': true,
              'half-view-over-desktop': !selectedPriceInfo?.extras.length,
            })
          "
        >
          <template v-if="selectedPriceInfo">
            <CatalogDeviceBlockTitle
              :main-text="'Способ получения'"
              :sub-text="'Выберите удобный для вас вариант'"
              :class="b('catalog-device-block-title')"
            />

            <DeviceGettingMethod
              :delivery-price="selectedPriceInfo.deliveryPrice"
              :has-delivery="selectedPriceInfo.delivery"
              :default-office="defaultOffice"
              :is-grey-bg="true"
              @change-chosen-office="(val) => extrasStore.setChosenOffice(val)"
              @change-delivery-param="(val) => (isDeliveryParamChosen = val)"
            />

            <!-- // todo - modal window for pickup options and delivery -->
            <!-- отдельные модальные окна на кнопку "выбрать пункт выдачи" при не выбранном изначально пункте выдачи, + отображение
            этого пункта выдачи с кнопкой редактирование, чтобы вновь открыть модальное окно, будет выполнены позже, чтобы успеть все в срок -->

            <!-- при оценке это не учел так как на первых экранах верстки отображались все пункты выдачи - что ввело меня в заблуждение -->
          </template>
        </div>
      </div>

      <div :class="b('right')">
        <div
          :class="
            b('block-wrapper', {
              'desktop-price-calculation': true,
              shadow: true,
            })
          "
        >
          <PriceCalculateDesktop
            v-if="selectedPriceInfo"
            :is-loading-price="isLoadingPrice"
          />

          <UiButton
            :color="BtnColors.Primary"
            :name="rL.text.continue"
            @click="goToUserPage"
          />
        </div>
      </div>

      <PriceCalculateMobile
        :is-loading-price="isLoadingPrice"
        :btn-text="rL.text.continue"
        @continue-action="goToUserPage"
      />
    </div>
  </div>
</template>

<script setup lang="ts" async>
import { useRoute } from 'nuxt/app';
import { useStyle } from '~/shared/lib/style.ts';
import { PageHeaderSection } from '~/features/page-header-section';
import { DeviceGettingMethod } from '~/features/device-getting-method';
import { CatalogDeviceExtrasOptions } from '~/pages/catalog-extras/components/options';
import { CatalogDeviceBlockTitle } from '~/pages/catalog-extras/components/block-title';
import { PriceCalculateDesktop } from '~/features/price-calculate/desktop';
import { PriceCalculateMobile } from '~/features/price-calculate/mobile';
import { useGlobalStore } from '~/entities/stores/globStore/store.ts';
import { normalizeRouteParam } from '~/shared/lib/router.ts';
import { useGadgetByDeviceParamName } from '~/shared/composition/useGadgetByDeviceParamName.ts';
import type { Price } from '~/entities/dictionary/model';
import type { ApiResponse } from '~/app/api';
import { subscriptionApi } from '~/entities/subscription';
import { type SubscriptionCalculateResponse } from '~/entities/subscription/model';
import { BtnColors } from '~/shared/ui/button/model.ts';
import { UiButton } from '~/shared/ui/button';
import { useExtrasStore } from '~/entities/stores/extrasStore/store.ts';
import { routerName } from '~/router/model.ts';
import { getPromoSubscriptionTariffType } from '~/shared/lib/glob-functions.ts';
import { rL } from '~/shared/locale/ru.ts';

const { b } = useStyle('catalog-extras-page-block');

const globalStore = useGlobalStore();
const extrasStore = useExtrasStore();
const route = useRoute();
const router = useRouter();

const deviceParam = computed(() => {
  return normalizeRouteParam(route.params.device);
});

const hasInsurance = computed(() => {
  if (globalStore.getNewSubscription?.insurancePrice)
    return globalStore.getNewSubscription?.insurancePrice >= 0;
  return false;
});

const selectedPriceInfo = ref<Price>();
const period = ref<string>('');
const { gadget } = useGadgetByDeviceParamName(deviceParam, globalStore);
const isLoading = ref<boolean>(false);
const insuranceParamToSend = ref<boolean>(false);

// параметры, которые берем с компонента CatalogDeviceGettingMethod (надо будет их отправить)
const defaultOffice = globalStore.getNewSubscription?.office ?? 0;
const isDeliveryParamChosen = ref<boolean>(false);
const isLoadingPrice = ref<boolean>(false);

// параметры, которые берем с компонента CatalogDeviceExtrasOptions (надо будет их отправить)
const selectedExtras = ref<number[]>([]);

onMounted(async () => {
  const gadgetValue = gadget.value;
  const newSubscription = globalStore.getNewSubscription;

  extrasStore.setChosenOffice(defaultOffice);

  isLoading.value = true;

  if (!gadgetValue || !newSubscription) {
    isLoading.value = false;
    return;
  }

  selectedPriceInfo.value = gadgetValue.prices.find(
    (i) => i.period === newSubscription.period,
  );

  extrasStore.setPriceId(selectedPriceInfo.value?.id ?? 0);
  extrasStore.setImgUrl(gadget.value?.images[0]?.url ?? '');
  extrasStore.setPrice(selectedPriceInfo.value?.price ?? 0);

  period.value = globalStore.getPeriodByNewSubscriptionGadgetPrice(
    selectedPriceInfo.value,
  );

  // strange fall back case - обработан
  if (gadget.value?.id !== newSubscription?.device) {
    globalStore.setNewSubscription(null);
  }

  await calculatePrice();

  isLoading.value = false;
});

watch(
  [isDeliveryParamChosen, insuranceParamToSend, selectedExtras],
  async () => {
    await calculatePrice();
  },
  {
    deep: true,
  },
);

const calculatePrice = async () => {
  isLoadingPrice.value = true;
  const gadgetValue = gadget.value;
  const newSubscription = globalStore.getNewSubscription;

  if (!gadgetValue || !newSubscription) return;

  extrasStore.setInsurance(insuranceParamToSend.value);
  extrasStore.setDeliveryType(isDeliveryParamChosen.value);
  extrasStore.setSelectedExtras(selectedExtras.value);

  try {
    const data: ApiResponse<SubscriptionCalculateResponse> =
      await subscriptionApi.calculateSubscriptionPrice({
        category: gadgetValue.categoyID,
        gadget: gadgetValue.id,
        period: newSubscription.period,
        promo: '', // вводим его на следующей странице - информации о пользователе
        insurance: insuranceParamToSend.value,
        deliveryType: isDeliveryParamChosen.value,
        extras: selectedExtras.value,
        priceID: newSubscription.priceID,
        promoSubscriptionTariffType:
          getPromoSubscriptionTariffType(newSubscription),
      });

    if (data.error === 'none') {
      console.log('меняем данные по ценам в интерфейсе');
      extrasStore.setTotalPrice(data.amount);
    }
  } catch (e) {
    console.error(e);
  }

  isLoadingPrice.value = false;
  // также обновляем данные в state manager так как user flow увеличен
  // и внутри личных данных перед оплатой - делаем проверку на strange fall back case вновь
};

const pricesArr = computed(() => {
  if (!selectedPriceInfo.value) return [];

  const {
    price,
    insurancePrice,
    deliveryPrice,
    extras = [],
  } = selectedPriceInfo.value;

  const result = [
    { name: 'Первый платеж', price },
    {
      name: 'Страховка',
      price: insuranceParamToSend.value ? insurancePrice : 0,
    },
  ];

  const extrasPrices = extras
    .filter((extra) => selectedExtras.value.includes(extra.id))
    .map((extra) => ({
      name: extra.name,
      price: extra.price,
    }));

  return [
    ...result,
    ...extrasPrices,
    {
      name: 'Доставка',
      price: isDeliveryParamChosen.value ? deliveryPrice : 0,
    },
  ];
});

watch(
  pricesArr,
  (val) => {
    extrasStore.setPricesArr(val);
  },
  { immediate: true },
);

watchEffect(() => {
  const gadgetValue = gadget.value;
  if (!gadgetValue) return;

  extrasStore.setGadgetName(gadgetValue.name);
  extrasStore.setPricePeriod(period.value);
});

const goToUserPage = async () => {
  await router.push({
    name: routerName.CATALOG_USER,
    params: {
      device: deviceParam.value,
    },
  });
};
</script>

<style scoped lang="scss">
$block: 'catalog-extras-page-block';

.#{$block} {
  display: flex;
  flex-direction: column;
  padding-bottom: 84px; // высота fixed-блока + отступы

  @include tablet {
    padding-bottom: 60px; // высота fixed-блока + отступы
  }

  &__only-mobile {
    display: flex;

    @include desktop {
      display: none;
    }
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
    flex-direction: column-reverse;
    width: 100%;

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

    &--getting-method {
      width: 100%;
    }

    &--extras-options {
      width: 100%;
    }

    &--half-view-over-desktop {
      @include over-desktop {
        width: 50%;
      }
    }

    &--desktop-price-calculation {
      min-width: 352px;
    }

    &--getting-method,
    &--extras-options,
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

  &__catalog-device-block-title {
    margin-bottom: 16px;
  }
}
</style>
