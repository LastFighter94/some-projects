<template>
  <div :class="b()">
    <div :class="b('body')">
      <StopSubscriptionStepOneLogic v-if="step === 1" />

      <StopSubscriptionStepTwoLogic
        v-if="step === 2"
        @set-stop-reason="(e: number) => (stopReason = e)"
      />

      <StopSubscriptionStepThreeLogic v-if="step === 3" />

      <StopSubscriptionStepFourLogic v-if="step === 4" />

      <StopSubscriptionStepFiveLogic v-if="step === 5" />

      <StopSubscriptionStepSixLogic
        v-if="step === 6"
        :current-subscription="currentSubscription"
        @change-chosen-office="(val) => (chosenOffice = val)"
        @change-delivery-param="(val) => (deliveryType = val)"
      />
    </div>

    <div :class="b('footer')">
      <template v-if="step === 1">
        <div :class="b('footer-buttons')">
          <UiButton
            :color="BtnColors.Outline"
            :name="rL.text.cancel"
            @click="emit('close-subscription-stop-flow')"
          />

          <UiButton
            :color="BtnColors.Primary"
            :name="rL.text.continue"
            @click="step = 2"
          />
        </div>
      </template>

      <template v-if="step === 2">
        <div :class="b('footer-buttons')">
          <UiButton
            :color="BtnColors.Outline"
            :name="rL.text.cancel"
            @click="emit('close-subscription-stop-flow')"
          />

          <UiButton
            :color="BtnColors.Primary"
            :name="rL.text.continue"
            :disabled="stopReason === 0"
            @click="step = 3"
          />
        </div>
      </template>

      <template v-if="step === 3">
        <div :class="b('footer-buttons')">
          <UiButton
            :color="BtnColors.Outline"
            :name="rL.text.continue"
            @click="step = 4"
          />
        </div>
      </template>

      <template v-if="step === 4">
        <div :class="b('footer-buttons')">
          <UiButton
            :color="BtnColors.Outline"
            :name="rL.text.continue"
            @click="step = 5"
          />
        </div>
      </template>

      <template v-if="step === 5">
        <div :class="b('footer-buttons')">
          <UiButton
            :color="BtnColors.Outline"
            :name="rL.text.continue"
            @click="step = 6"
          />
        </div>
      </template>

      <template v-if="step === 6">
        <div :class="b('footer-buttons')">
          <UiButton
            :color="BtnColors.Secondary"
            :name="rL.text.acceptDeliveryPoint"
            :disabled="!isLastStepValid"
            @click="
              () => {
                emit('stop-subscription', {
                  chosenOffice,
                  deliveryType,
                });
                emit('close-subscription-stop-flow');
              }
            "
          />
        </div>
      </template>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style';
import { BtnColors } from '~/shared/ui/button/model.ts';
import { UiButton } from '~/shared/ui/button';
import { rL } from '~/shared/locale/ru.ts';
import { StopSubscriptionStepOneLogic } from '~/pages/my-rent/modal-content/subscription-stop/components/step-one';
import { StopSubscriptionStepTwoLogic } from '~/pages/my-rent/modal-content/subscription-stop/components/step-two';
import { StopSubscriptionStepThreeLogic } from '~/pages/my-rent/modal-content/subscription-stop/components/step-three';
import { StopSubscriptionStepFourLogic } from '~/pages/my-rent/modal-content/subscription-stop/components/step-four';
import { StopSubscriptionStepFiveLogic } from '~/pages/my-rent/modal-content/subscription-stop/components/step-five';
import { StopSubscriptionStepSixLogic } from '~/pages/my-rent/modal-content/subscription-stop/components/step-six';
import type { Subscription } from '~/entities/subscription/model';

const props = defineProps<{
  currentSubscription: Subscription;
}>();

export type StopSubscriptionParams = {
  chosenOffice: number;
  deliveryType: boolean;
};

const emit = defineEmits<{
  (e: 'close-subscription-stop-flow'): void;
  (e: 'stop-subscription', val: StopSubscriptionParams): void;
}>();

const stopReason = ref<number>(0);

const deliveryType = ref<boolean>(false);
const chosenOffice = ref<number>(0);

chosenOffice.value = props.currentSubscription.office ?? 0;

const isLastStepValid = computed(() => {
  return deliveryType.value || chosenOffice.value !== 0;
});

const step = ref<number>(1);

const { b } = useStyle('modal-content-subscription-stop');
</script>

<style scoped lang="scss">
$block: 'modal-content-subscription-stop';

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

  &__footer {
    padding-top: $modalFooterTopPadding;
    padding-bottom: $modalFooterBottomPadding;
  }

  &__footer-buttons {
    display: flex;
    justify-content: space-between;
    gap: 12px;

    > button {
      flex: 1;
    }
  }
}
</style>
