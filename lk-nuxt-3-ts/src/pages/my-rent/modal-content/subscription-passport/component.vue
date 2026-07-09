<template>
  <div :class="b()">
    <div :class="b('body')">
      <GadgetInfoLittleBlock
        :is-rent="!!props.currentSubscription.tarif.requiredPeriod"
      />

      <SubscriptionInfoModalContentSubInfo
        :title="'Идентификация устройства'"
        :main-rows="[
          {
            key: 'Тип',
            value: props.currentSubscription.device.model,
          },
          {
            key: 'Модель',
            value: props.currentSubscription.device.name,
          },
        ]"
      />

      <SubscriptionInfoModalContentSubInfo
        :title="'Технические характеристики'"
        :main-rows="mainRowsParameters"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style';
import { GadgetInfoLittleBlock } from '~/features/gadget-info-little-block';
import type { Subscription } from '~/entities/subscription/model';
import { SubscriptionInfoModalContentSubInfo } from '~/features/sub-info';

const props = defineProps<{
  currentSubscription: Subscription;
}>();

const { b } = useStyle('modal-content-subscription-passport');

const mainRowsParameters = computed(() => {
  return Object.entries(props.currentSubscription.device.parameters).map(
    ([key, value]) => ({
      key,
      value,
    }),
  );
});
</script>

<style scoped lang="scss">
$block: 'modal-content-subscription-passport';

.#{$block} {
  display: flex;
  flex-direction: column;
  height: 100%;

  &__body {
    flex: 1;
    overflow-y: auto;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
}
</style>
