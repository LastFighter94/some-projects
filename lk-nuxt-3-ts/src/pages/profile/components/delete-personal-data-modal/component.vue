<template>
  <div :class="b()">
    <div :class="b('body')">
      <DeletePersonalDataModalContent
        @can-confirm="(val) => (canConfirm = val)"
      />
    </div>

    <div :class="b('footer')">
      <div :class="b('footer-buttons')">
        <UiButton
          :color="BtnColors.Outline"
          :name="rL.text.cancel"
          @click="emit('close')"
        />
        <UiButton
          :disabled="!canConfirm"
          :color="BtnColors.Primary"
          :name="rL.text.confirmDeleteAction"
          @click="deletePersonalDataLogic"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style';
import { DeletePersonalDataModalContent } from '~/pages/profile/components/delete-personal-data-modal/delete-personal-data-modal-content';
import { BtnColors } from '~/shared/ui/button/model.ts';
import { rL } from '~/shared/locale/ru.ts';
import { UiButton } from '~/shared/ui/button';
import { userApi } from '~/entities/user';
import { useGlobalStore } from '~/entities/stores/globStore/store.ts';

const emit = defineEmits(['close']);

const { b } = useStyle('modal-content-subscription-stop');

const canConfirm = ref<boolean>(false);

const globalStore = useGlobalStore();

const deletePersonalDataLogic = async () => {
  // todo - прописать isLoading + проверить отрабатывает вообще логика удаления пользователя
  // todo - вынести isLoading глобально в state manager, а сам loader в корень приложения в layout
  emit('close');

  try {
    const token = globalStore.getTokenValue.split(' ')[1];
    const agreement = window.btoa(token + (globalStore.getClient?.phone ?? ''));

    // eslint-disable-next-line camelcase
    const { delete_personal_data, delete_personal_data_date, forbidden } =
      await userApi.deleteUserInfo({ agreement });

    if (globalStore.getClient) {
      globalStore.setClient({
        ...globalStore.getClient,
        // eslint-disable-next-line camelcase
        delete_personal_data,
        // eslint-disable-next-line camelcase
        delete_personal_data_date,
        forbidden,
      });
    }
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
