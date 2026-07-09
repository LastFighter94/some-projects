<template>
  <UiSpinLoader v-if="isLoading" />

  <div v-if="!isLoading" :class="b()">
    <SubscriptionStoppedRentPageInfo
      v-if="isSubscriptionStopped && currentSubscription"
      :current-subscription="currentSubscription!"
      :chosen-office="chosenOfficeStopSubParam"
      :delivery-type="deliveryTypeSubParam"
    />

    <template v-else>
      <PageHeaderSection :name="'Моя аренда'" />

      <div v-if="hasSubscriptions" :class="b('rent-page-content')">
        <div :class="b('switcher-wrapper')">
          <UiTabsSwitcher v-model="deliveryType" :tabs="rentTabs" is-white-bg />
        </div>

        <template
          v-for="subscription in viewedSubscriptionsArr"
          :key="subscription.id"
        >
          <RentItem
            :subscription="subscription"
            @click-action="() => setCurrentSubscription(subscription)"
          />
        </template>
      </div>

      <NoDataInfo
        v-if="!hasSubscriptions"
        title="Пока что нет подписки!"
        description="У вас еще нет подписки, посмотрите каталог и выберите то, что вам больше подходит"
      />
    </template>
  </div>

  <UiModal
    v-model="isSubscriptionInfoModalOpen"
    is-first-overlay
    @close-all="closeAll"
  >
    <template #title>Подробнее о подписке</template>
    <template #content>
      <SubscriptionInfoModalContent
        v-if="currentSubscription"
        :current-subscription="currentSubscription"
        @open-passport="() => (isSubscriptionPassportModalOpen = true)"
      />
    </template>
    <template #buttons>
      <UiButton
        v-if="currentSubscription?.status !== 5"
        :color="BtnColors.NoBorder"
        :name="'Остановить подписку'"
        @click="isSubscriptionStopModalOpen = true"
      />
    </template>
  </UiModal>

  <UiModal v-model="isSubscriptionPassportModalOpen" @close-all="closeAll">
    <!--    Паспорт велосипеда - а что если это не велосипед? Я пока поменял на "девайс"-->
    <template #title>Паспорт велосипеда</template>
    <template #content>
      <SubscriptionPassportModalContent
        v-if="currentSubscription"
        :current-subscription="currentSubscription"
      />
    </template>
    <template #buttons>
      <UiButton
        :color="BtnColors.Outline"
        :icon="'svgIotBig'"
        :name="'Проверить IoT-модуль'"
      />
    </template>
  </UiModal>

  <UiModal v-model="isSubscriptionStopModalOpen" @close-all="closeAll">
    <template #content>
      <SubscriptionStopModalContent
        v-if="currentSubscription"
        :current-subscription="currentSubscription"
        @close-subscription-stop-flow="isSubscriptionStopModalOpen = false"
        @stop-subscription="
          (params: StopSubscriptionParams) => stopSubscriptionLogic(params)
        "
      />
    </template>
  </UiModal>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style.ts';
import { PageHeaderSection } from '~/features/page-header-section';
import { UiTabsSwitcher } from '~/shared/ui/tabs-switcher';
import { RentItem } from '~/features/rent-item';
import { UiModal } from '~/shared/ui/modal';
import { NoDataInfo } from '~/features/no-data-info';
import { SubscriptionStoppedRentPageInfo } from '~/pages/my-rent/subscrition-stopped-info';
import { type Tab } from '~/entities/commonTypes.ts';
import { SubscriptionInfoModalContent } from '~/pages/my-rent/modal-content/subscription-info';
import { SubscriptionPassportModalContent } from '~/pages/my-rent/modal-content/subscription-passport';
import { SubscriptionStopModalContent } from '~/pages/my-rent/modal-content/subscription-stop';
import {
  type Subscription,
  type SubscriptionInfoResponse,
  type SubscriptionSetStatusPayload,
} from '~/entities/subscription/model';
import { type ApiResponse } from '~/app/api';
import { subscriptionApi } from '~/entities/subscription';
import { useGlobalStore } from '~/entities/stores/globStore/store.ts';
import { useExtrasStore } from '~/entities/stores/extrasStore/store.ts';
import { UiSpinLoader } from '~/shared/ui/spin-loader';
import type { StopSubscriptionParams } from '~/pages/my-rent/modal-content/subscription-stop/component.vue';
import { BtnColors } from '~/shared/ui/button/model.ts';
import { UiButton } from '~/shared/ui/button';

const { b } = useStyle('my-rent-page-block');

const isSubscriptionInfoModalOpen = ref(false);
const isSubscriptionPassportModalOpen = ref(false);
const isSubscriptionStopModalOpen = ref(false);
const isSubscriptionStopped = ref(false);

const hasSubscriptions = ref<boolean>(false);
const deliveryType = ref<number>(1);

const isLoading = ref<boolean>(false);
const subscriptions = shallowRef<Subscription[]>([]);
const currentSubscription = ref<Subscription>();
const period = ref<string>('');

const chosenOfficeStopSubParam = ref<number>(0);
const deliveryTypeSubParam = ref<boolean>(false);

const globalStore = useGlobalStore();
const extrasStore = useExtrasStore();

const setCurrentSubscription = (subscription: Subscription) => {
  currentSubscription.value = subscription;

  // просто берем данные из currentSubscription и кладем все в extraStore как в catalogExtras
  // хотелось бы разбить это на части, но быстро не получается, так как логика формирования
  // цены на компонент gadgetInfoLittleBlock - динамическая на странице catalog-extras

  // иные решения, по типу - вытащить значения по отдельности - еще хуже

  extrasStore.setGadgetName(currentSubscription.value?.device.name ?? '');
  extrasStore.setPrice(currentSubscription.value?.tarif.total ?? 0);

  if (currentSubscription.value?.tarif.monthTarif) {
    period.value = 'месяц';
  } else {
    period.value = 'период';
  }

  // todo - логика
  // тут с period надо поколдовать - говно с сервера приходит, на фронте обработка в итоге
  // также можно подумать об изменении логики компонента GadgetInfoLittleBlock

  extrasStore.setPricePeriod(period.value);

  extrasStore.setImgUrl(
    currentSubscription.value?.device?.images[0]?.url ?? '',
  );

  isSubscriptionInfoModalOpen.value = true;
};

const rentTabs = ref<Tab[]>([
  {
    labelInfo: { mainLabel: 'Все' },
    value: 1,
  },
  {
    labelInfo: {
      // mainLabel: 'В аренде',
      mainLabel: 'Текущие',
    },
    value: 2,
  },
  {
    labelInfo: { mainLabel: 'Завершенные' },
    value: 3,
  },
]);

const viewedSubscriptionsArr = computed(() => {
  if (deliveryType.value === 1) {
    return subscriptions.value;
  }
  if (deliveryType.value === 2) {
    // return subscriptions.value.filter((sub) => sub.status === 4);
    return subscriptions.value.filter((sub) => sub.status !== 1);
  }
  if (deliveryType.value === 3) {
    return subscriptions.value.filter((sub) => sub.status === 1);
  }
  // fallback
  return subscriptions.value;
});

const closeAll = () => {
  isSubscriptionInfoModalOpen.value = false;
  isSubscriptionPassportModalOpen.value = false;
  isSubscriptionStopModalOpen.value = false;
};

onMounted(async () => {
  try {
    isLoading.value = true;

    const data: ApiResponse<SubscriptionInfoResponse> =
      await subscriptionApi.getSubscriptionInfo();

    if (data.error === 'none') {
      const activeSubscriptions = data.subscriptions.filter(
        ({ status }) => status !== 1,
      );
      globalStore.setSubscriptionsCount(activeSubscriptions.length);

      subscriptions.value = data.subscriptions;

      if (subscriptions.value.length > 1) hasSubscriptions.value = true;
    }
  } catch (error: any) {
    console.log('Catch error:', error);

    // если это axios ошибка
    const apiError = error?.response?.data;

    if (apiError?.error) {
      console.log('API error from catch:', apiError.error);
    }
  }

  isLoading.value = false;
});

const stopSubscription = async () => {
  try {
    if (!currentSubscription.value?.id) {
      return;
    }

    const payload: SubscriptionSetStatusPayload = {
      subscriptionID: currentSubscription.value?.id ?? 0,
      status: 5,
    };

    await subscriptionApi.setStatusSubscription(payload);
  } catch (error: any) {
    console.log('Catch error:', error);

    // если это axios ошибка
    const apiError = error?.response?.data;

    if (apiError?.error) {
      console.log('API error from catch:', apiError.error);
    }
  }
};

const stopSubscriptionLogic = async (params: StopSubscriptionParams) => {
  closeAll();
  await stopSubscription();
  chosenOfficeStopSubParam.value = params.chosenOffice;
  deliveryTypeSubParam.value = params.deliveryType;
  isSubscriptionStopped.value = true;
};
</script>

<style scoped lang="scss">
$block: 'my-rent-page-block';

.#{$block} {
  &__rent-page-content {
    display: flex;
    flex-direction: column;
    gap: 16px;
    width: 100%;

    @include desktop {
      width: 536px;
    }

    @include over-desktop {
      width: 776px;
    }
  }

  &__switcher-wrapper {
    width: 100%;

    @include tablet {
      width: 440px;
    }
  }
}
</style>
