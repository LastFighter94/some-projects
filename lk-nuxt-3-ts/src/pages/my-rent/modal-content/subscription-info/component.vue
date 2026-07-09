<template>
  <div :class="b()">
    <UiTabsSwitcher
      v-model="subscriptionInfoType"
      :tabs="infoTabs"
      is-grey-bg
    />

    <div :class="b('body')">
      <template v-if="subscriptionInfoType === informationText">
        <GadgetInfoLittleBlock
          :is-rent="!!currentSubscription.tarif.requiredPeriod"
        />

        <UiButton
          v-if="currentSubscription.device?.isElectroBike"
          :color="BtnColors.Primary"
          :name="'Паспорт велосипеда'"
          :icon="'svgDocumentsMenuItem'"
          @click="emit('open-passport')"
        />

        <SubscriptionInfoModalContentSubInfo
          :main-rows="[
            {
              key: currentSubscription.device.name,
              value: getPriceString(currentSubscription.price, 'Р'),
            },
            {
              key: 'Страховка',
              value: getPriceString(currentSubscription.insurancePrice, 'Р'),
            },
            {
              key: 'Доставка',
              value: getPriceString(currentSubscription.deliveryPrice, 'Р'),
            },
          ]"
        />

        <SubscriptionInfoModalContentSubInfo
          :main-rows="[
            {
              key: 'Статус',
              value: '',
              isTag: {
                color: tagColorByStatus(currentSubscription.status),
                text: currentSubscription.statusText,
              },
            },
            {
              key: 'Дата оформления',
              value: getDateOptionOne(currentSubscription.registrationDate),
            },
            {
              key: 'Следующая оплата',
              value: currentSubscription.nextPaymentDate ?? '-',
            },
          ]"
          :row-after-hr="{
            key: 'Итого',
            value: getPriceString(extrasStore.getPrice, 'Р'),
          }"
        />

        <UiButton
          :color="BtnColors.Outline"
          :icon="'svgIotBig'"
          :name="'Проверить IoT-модуль'"
        />
      </template>

      <template v-else>
        <SubscriptionInfoModalContentActsInfo
          v-if="currentSubscription?.acts"
          :current-subscription="currentSubscription"
        />

        <template v-else>
          <span :class="b('acts-empty')"> Нет актов для отображения </span>
        </template>
      </template>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style';
import { UiTabsSwitcher } from '~/shared/ui/tabs-switcher';
import { type Tab } from '~/entities/commonTypes.ts';
import { GadgetInfoLittleBlock } from '~/features/gadget-info-little-block';
import { SubscriptionInfoModalContentSubInfo } from '~/features/sub-info';
import { SubscriptionInfoModalContentActsInfo } from '~/pages/my-rent/modal-content/subscription-info/components/acts-info';
import { BtnColors } from '~/shared/ui/button/model.ts';
import { UiButton } from '~/shared/ui/button';
import type { Subscription } from '~/entities/subscription/model';
import {
  getDateOptionOne,
  getPriceString,
  tagColorByStatus,
} from '~/shared/lib/glob-functions.ts';
import { useExtrasStore } from '~/entities/stores/extrasStore/store.ts';

const emit = defineEmits<{
  (e: 'open-passport'): void;
  (e: 'stop-subscription'): void;
}>();

defineProps<{
  currentSubscription: Subscription;
}>();

const extrasStore = useExtrasStore();

const informationText = 'Информация';
const actsText = 'Акты';

const subscriptionInfoType = ref(informationText);

const infoTabs = ref<Tab[]>([
  {
    labelInfo: { mainLabel: informationText },
    value: informationText,
  },
  {
    labelInfo: {
      mainLabel: actsText,
    },
    value: actsText,
  },
]);

const { b } = useStyle('modal-content-subscription-info');
</script>

<style scoped lang="scss">
$block: 'modal-content-subscription-info';

.#{$block} {
  display: flex;
  flex-direction: column;
  gap: 16px;
  height: 100%;

  &__body {
    flex: 1;
    overflow-y: auto;
    display: flex;
    flex-direction: column;
    gap: 16px;
  }
}
</style>
