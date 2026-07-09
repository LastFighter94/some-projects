<template>
  <div :class="b('subscription-stopped-wrapper')">
    <BigNotesUiLogic
      title="Подписка остановлена"
      description="Напишите в поддержку, чтобы оформить возврат курьером"
    >
      <template #media>
        <div :class="b('subscription-stopped-empty-square')" />
      </template>

      <template #action>
        <div :class="b('subscription-stopped-actions')">
          <div
            :class="
              b('subscription-stopped-actions', { 'action-variant-one': true })
            "
          >
            <RentItemMainInfo
              :subscription="props.currentSubscription"
              :is-rent="!!props.currentSubscription.tarif.requiredPeriod"
            />

            <NoteSubInfo
              v-if="currentSubscription?.status === 5"
              variant="alert"
              :text="`Необходимо вернуть девайс до ${getDateOptionOne(currentSubscription.registrationDate)}`"
            />
          </div>

          <div
            :class="
              b('subscription-stopped-actions', { 'action-variant-two': true })
            "
          >
            Возврат:

            <UiNote
              :text="'После завершения отмены напишите в поддержку, чтобы согласовать адрес и время возврата'"
              :color="NoteColors.Grey"
            />

            <template v-if="[2, 3, 6].includes(currentSubscription.status)">
              <DeliveryDetailsInfo
                v-if="currentSubscription?.firstPayment.delivery"
              />

              <NoteSubInfo
                v-else
                variant="deliveryPoint"
                :metro-name="office?.name ?? ''"
                :address="office?.address ?? ''"
                :schedule="office?.workingHours.replace('22', '20') ?? '-'"
              />
            </template>

            <NoteSubInfo
              variant="action"
              text="Оплатите подписку"
              button-text="Оплатить"
              icon="svgCard"
              @click="payBtnAction"
            />

            <UiButton
              :color="BtnColors.Primary"
              :name="rL.text.typeToSupport"
              @click="fnTypeToSupport"
            />
          </div>

          <UiButton
            :color="BtnColors.NoBorderAndNoColor"
            name="На главную"
            @click="goToCatalog"
          />
        </div>
      </template>
    </BigNotesUiLogic>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style';
import { BtnColors } from '~/shared/ui/button/model.ts';
import { UiButton } from '~/shared/ui/button';
import { BigNotesUiLogic } from '~/features/big-notes-ui-logic';
import { routerName } from '~/router/model.ts';
import type { Subscription } from '~/entities/subscription/model';
import { RentItemMainInfo } from '~/features/rent-item/components/main-info';
import { NoteSubInfo } from '~/features/note-sub-info';
import { NoteColors } from '~/shared/ui/note/model.ts';
import { UiNote } from '~/shared/ui/note';
import { DeliveryDetailsInfo } from '~/features/delivery-details-info';
import { rL } from '~/shared/locale/ru.ts';
import {
  createPayment,
  fnTypeToSupport,
  getDateOptionOne,
} from '~/shared/lib/glob-functions.ts';
import { useGetAddressInfo } from '~/shared/composition/useGetAddressInfo.ts';
import { useGlobalStore } from '~/entities/stores/globStore/store.ts';

const router = useRouter();

const props = defineProps<{
  currentSubscription: Subscription;
  chosenOffice: number;
  deliveryType: boolean;
}>();

const { addressInfo: office } = useGetAddressInfo(
  props.currentSubscription.office,
);

const goToCatalog = async () => {
  await router.push({
    name: routerName.CATALOG,
  });
};

const { b } = useStyle('subscription-stopped-rent-page-info');

const globalStore = useGlobalStore();

const payBtnAction = async () => {
  if (globalStore.getClient?.city) {
    await createPayment(
      props.currentSubscription.id,
      globalStore.getClient.city,
    );
  }
};
</script>

<style scoped lang="scss">
$block: 'subscription-stopped-rent-page-info';

.#{$block} {
  &__subscription-stopped-wrapper {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 100%;
  }

  &__subscription-stopped-empty-square {
    background-color: color('bg-neutral-muted');
    display: block;
    border-radius: 24px;
    height: 240px;
    width: 240px;

    @include tablet {
      height: 380px;
      width: 380px;
    }
  }

  &__subscription-stopped-actions {
    display: flex;
    flex-direction: column;
    gap: 16px;

    &--action-variant-one,
    &--action-variant-two {
      background-color: color('white');
      border-radius: 24px;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    &--action-variant-one {
      padding: 24px;
    }

    &--action-variant-two {
      padding: 16px;
    }
  }
}
</style>
