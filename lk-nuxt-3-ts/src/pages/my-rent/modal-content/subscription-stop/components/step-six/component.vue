<template>
  <div :class="b('')">
    <!--    currentSubscription.deliveryType-->
    <DeviceGettingMethod
      :default-office="currentSubscription.office ?? 0"
      :delivery-price="currentSubscription.deliveryPrice"
      :has-delivery="true"
      :is-grey-bg="true"
      @change-chosen-office="
        (chosenOffice) => emit('changeChosenOffice', chosenOffice)
      "
      @change-delivery-param="
        (deliveryParam) => emit('changeDeliveryParam', deliveryParam)
      "
    >
      <template #title>
        <div :class="b('title')">Как вам удобно вернуть велосипед?</div>
      </template>

      <template #delivery-info>
        <UiNote
          :text="'После завершения отмены напишите в поддержку, чтобы согласовать адрес и время возврата'"
          :color="NoteColors.Orange"
        />
      </template>
    </DeviceGettingMethod>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style';
import type { Subscription } from '~/entities/subscription/model';
import { DeviceGettingMethod } from '~/features/device-getting-method';
import { NoteColors } from '~/shared/ui/note/model.ts';
import { UiNote } from '~/shared/ui/note';

defineProps<{
  currentSubscription: Subscription;
}>();

const emit = defineEmits<{
  (e: 'changeChosenOffice', value: number): void;
  (e: 'changeDeliveryParam', value: boolean): void;
}>();

const { b } = useStyle('stop-subscription-step-six-logic');
</script>

<style scoped lang="scss">
$block: 'stop-subscription-step-six-logic';

.#{$block} {
  &__title {
    color: color('base-color');
    font-size: 20px;
    font-style: normal;
    font-weight: 500;
    line-height: 120%; /* 24px */
    letter-spacing: -0.2px;
    font-family: 'HeadingNow', sans-serif;
  }
}
</style>
