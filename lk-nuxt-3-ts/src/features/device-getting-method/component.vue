<template>
  <div :class="b()">
    <slot name="title" />

    <UiTabsSwitcher
      v-if="hasDelivery"
      v-model="deliveryType"
      :tabs="tabs"
      :is-white-bg="isWhiteBg"
      :is-grey-bg="isGreyBg"
    />

    <UiSingleTab v-else :label="tabs[0].labelInfo" />

    <template v-if="deliveryType === DELIVERY_TYPE.PICKUP">
      <div :class="b('pickup-delivery-type')">
        <RadioBlockFeature
          v-for="office in pickupOffices"
          :key="office.id"
          v-model="activeOfficeId"
          :value="office.id"
          :is-white-bg="true"
        >
          <MetroInfo :office="office" />
        </RadioBlockFeature>
      </div>
    </template>

    <template v-else>
      <slot name="delivery-info">
        <!-- дефолтный контент -->
        <DeliveryDetailsInfo />

        <UiNote
          text="Мы доставим вам электровелосипед в пределах до 30 км от МКАД"
          :color="NoteColors.Grey"
        />
      </slot>
    </template>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style';
import { UiSingleTab } from '~/shared/ui/single-tab';
import { UiTabsSwitcher } from '~/shared/ui/tabs-switcher';
import { useGlobalStore } from '~/entities/stores/globStore/store';
import {
  DELIVERY_TYPE,
  type DeliveryType,
  type PickupOffice,
} from '~/entities/dictionary/model';
import { RadioBlockFeature } from '~/features/radio-block';
import { UiNote } from '~/shared/ui/note';
import { NoteColors } from '~/shared/ui/note/model';
import { MetroInfo } from '~/features/metro-info';
import type { Tab } from '~/entities/commonTypes';
import { DeliveryDetailsInfo } from '~/features/delivery-details-info';
import { getPriceString } from '~/shared/lib/glob-functions.ts';

const props = defineProps<{
  defaultOffice: number;
  deliveryPrice: number | null;
  hasDelivery: boolean;
  isWhiteBg?: boolean;
  isGreyBg?: boolean;
}>();

const emit = defineEmits<{
  (e: 'changeChosenOffice', value: number): void;
  (e: 'changeDeliveryParam', value: boolean): void;
}>();

const globalStore = useGlobalStore();

const pickupOffices = computed<PickupOffice[]>(
  () => globalStore.getCatalog?.org.pickup_offices ?? [],
);

const activeOfficeId = ref<number>(props.defaultOffice);

watch(activeOfficeId, (newVal) => {
  if (newVal == null) return;
  emit('changeChosenOffice', Number(newVal));
});

const deliveryType = ref<DeliveryType>(DELIVERY_TYPE.PICKUP);

watch(deliveryType, (value) => {
  emit('changeDeliveryParam', value === DELIVERY_TYPE.DELIVERY);
});

const tabs = computed<Tab[]>(() => {
  const base = [
    {
      labelInfo: { mainLabel: 'Пункт выдачи', subLabel: 'Бесплатно' },
      value: DELIVERY_TYPE.PICKUP,
    },
  ];

  if (!props.hasDelivery) return base;

  return [
    ...base,
    {
      labelInfo: {
        mainLabel: 'Доставка',
        subLabel: props.deliveryPrice
          ? `${getPriceString(props.deliveryPrice)}Р`
          : '',
      },
      value: DELIVERY_TYPE.DELIVERY,
    },
  ];
});

const { b } = useStyle('device-getting-method');
</script>

<style scoped lang="scss">
$block: 'device-getting-method';

.#{$block} {
  display: flex;
  flex-direction: column;
  gap: 16px;

  &__pickup-delivery-type {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
}
</style>
