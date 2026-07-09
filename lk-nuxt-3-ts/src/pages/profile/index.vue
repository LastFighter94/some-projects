<template>
  <div :class="b()">
    <NoteSubInfo
      :class="b('client-delete-process-in-progress')"
      variant="alert-with-black-text"
      text="В настоящее время идет процесс удаления персональных данных клиента"
      with-red-border
    />

    <PageHeaderSection
      :name="'Профиль'"
      :margin-bottom-desktop-size="'0'"
      :margin-bottom-mobile-size="'0'"
    />

    <ProfileContentDesktop
      :active-card-id="activeCardId"
      @edit-personal-data="isEditPersonalDataModalOpen = true"
      @delete-personal-data="isDeletePersonalDataModalOpen = true"
      @make-main-card="(id: number) => activateCard(id)"
      @init-delete-card-confirm-modal="
        (id: number) => {
          isConfirmDeleteCardActionModalOpen = true;
          cardToDeleteId = id;
        }
      "
      @add-card="addCard"
      @logout-logic="logoutLogic"
    />

    <ProfileContentMobile
      :active-card-id="activeCardId"
      @edit-personal-data="isEditPersonalDataModalOpen = true"
      @delete-personal-data="isDeletePersonalDataModalOpen = true"
      @make-main-card="(id: number) => activateCard(id)"
      @init-delete-card-confirm-modal="
        (id: number) => {
          isConfirmDeleteCardActionModalOpen = true;
          cardToDeleteId = id;
        }
      "
      @add-card="addCard"
      @logout-logic="logoutLogic"
    />

    <UiModal
      v-model="isImpossibleActionModalOpen"
      is-first-overlay
      @close-all="isImpossibleActionModalOpen = false"
    >
      <template #content>
        <ImpossibleActionModal :card-action="isCardImpossibleAction" />
      </template>
      <template #buttons>
        <div :class="b('footer-buttons')">
          <UiButton
            :color="BtnColors.Primary"
            name="Понятно"
            @click="isImpossibleActionModalOpen = false"
          />
        </div>
      </template>
    </UiModal>

    <UiModal
      v-model="isDeletePersonalDataModalOpen"
      is-first-overlay
      @close-all="isDeletePersonalDataModalOpen = false"
    >
      <template #title>Удаление персональных данных</template>
      <template #subTitle>Удаление персональных данных необратимо.</template>
      <template #content>
        <DeletePersonalDataModal
          @close="isDeletePersonalDataModalOpen = false"
        />
      </template>
    </UiModal>

    <UiModal
      v-model="isEditPersonalDataModalOpen"
      is-first-overlay
      @close-all="isEditPersonalDataModalOpen = false"
    >
      <template #title>Личные данные</template>
      <template #content>
        <EditPersonalDataModal @close="isEditPersonalDataModalOpen = false" />
      </template>
    </UiModal>

    <UiModal
      v-model="isConfirmDeleteCardActionModalOpen"
      is-first-overlay
      @close-all="isConfirmDeleteCardActionModalOpen = false"
    >
      <template #title>Удаление данных платежной карты</template>
      <template #subTitle>Удаление данных платежной карты необратимо.</template>
      <template #buttons>
        <div :class="b('footer-buttons')">
          <UiButton
            :color="BtnColors.Outline"
            :name="rL.text.cancel"
            @click="isConfirmDeleteCardActionModalOpen = false"
          />
          <UiButton
            :color="BtnColors.Primary"
            :name="rL.text.confirmDeleteAction"
            @click="confirmCardDeleteAction"
          />
        </div>
      </template>
    </UiModal>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style.ts';
import { PageHeaderSection } from '~/features/page-header-section';
import { UiModal } from '~/shared/ui/modal';
import { ImpossibleActionModal } from '~/pages/profile/components/impossible-action-modal';
import { ProfileContentDesktop } from '~/pages/profile/components/content/desktop';
import { ProfileContentMobile } from '~/pages/profile/components/content/mobile';
import { DeletePersonalDataModal } from '~/pages/profile/components/delete-personal-data-modal';
import { EditPersonalDataModal } from '~/pages/profile/components/edit-personal-data-modal';
import { BtnColors } from '~/shared/ui/button/model.ts';
import { UiButton } from '~/shared/ui/button';
import { NoteSubInfo } from '~/features/note-sub-info';
import { rL } from '~/shared/locale/ru.ts';
import { paymentApi } from '~/entities/payment';
import {
  type Card,
  type PaymentCardActivatePayload,
  type PaymentCardBindPayload,
} from '~/entities/payment/model';
import { useGlobalStore } from '~/entities/stores/globStore/store.ts';

const isDeletePersonalDataModalOpen = ref(false);
const isImpossibleActionModalOpen = ref(false);
const isEditPersonalDataModalOpen = ref(false);
const isConfirmDeleteCardActionModalOpen = ref(false);
const isCardImpossibleAction = ref(false);

const { b } = useStyle('profile-block');

const cards = ref<Card[]>([]);
const cardToDeleteId = ref<number>(0);
const activeCardId = ref<number>(1);

const globalStore = useGlobalStore();

const confirmCardDeleteAction = async () => {
  isConfirmDeleteCardActionModalOpen.value = false;
  await deleteCard();
};

const logoutLogic = () => {
  globalStore.setUpdateLogoutState();
};

onMounted(async () => {
  try {
    const cardsData = await paymentApi.paymentGetCards();
    cards.value = cardsData.cards;

    // todo - раскомментировать + когда тест будет, остальной функционал проверить весь
    // activeCardId.value = cardsData.activeCardId;
  } catch (error: any) {
    console.log('Catch error:', error);

    // если это axios ошибка
    const apiError = error?.response?.data;

    if (apiError?.error) {
      console.log('API error from catch:', apiError.error);
    }
  }
});

// удаление карточки
const deleteCard = async () => {
  try {
    const cardsData = await paymentApi.paymentCardRemove({
      cardID: cardToDeleteId.value,
    });
    activeCardId.value = cardsData.activeCardId;
    cards.value = cardsData.cards;
  } catch (error: any) {
    console.log('Catch error:', error);

    // если это axios ошибка
    const apiError = error?.response?.data;

    if (apiError?.error) {
      console.log('API error from catch:', apiError.error);
    }
  }
};

const addCard = async () => {
  try {
    const payload: PaymentCardBindPayload = {
      type: 2,
      city: globalStore.getClient?.city ?? 0,
    };

    const data = await paymentApi.paymentCardBind(payload);
    await navigateTo(data.formUrl, { external: true });
  } catch (error: any) {
    console.log('Catch error:', error);

    // если это axios ошибка
    const apiError = error?.response?.data;

    if (apiError?.error) {
      console.log('API error from catch:', apiError.error);
    }
  }
};

const activateCard = async (id: number) => {
  activeCardId.value = id;

  try {
    const payload: PaymentCardActivatePayload = {
      type: 2,
      cardID: id,
      city: globalStore.getClient?.city ?? 0,
    };

    await paymentApi.paymentCardActivate(payload);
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
$block: 'profile-block';

.#{$block} {
  display: flex;
  flex-direction: column;
  gap: 16px;

  @include tablet {
    width: 536px;
  }

  @include desktop {
    width: 776px;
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
