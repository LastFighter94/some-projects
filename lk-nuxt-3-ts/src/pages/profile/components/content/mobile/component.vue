<template>
  <div :class="b()">
    <div v-if="isEditMobileStateOpen" :class="b('block', { withGap: true })">
      <span :class="b('title')">Личные данные</span>

      <EditPersonalDataContent />

      <NoteSubInfo
        v-if="isShowEditProfileInstructions"
        variant="grey-alert"
        text="Личные данные можно изменить через поддержку для вашей безопасности"
        :button-text="rL.text.typeToSupport"
        @emit-btn-action="writeToSupport"
      />

      <UiButton
        v-else
        :color="BtnColors.Secondary"
        :name="rL.text.save"
        @click="save"
      />
    </div>

    <template v-if="!isEditMobileStateOpen">
      <div :class="b('block', { userInfo: true })">
        <ProfileHeader
          @edit-personal-data="
            () => {
              isEditMobileStateOpen = true;
              // emit('edit-personal-data')
            }
          "
        />
      </div>

      <div :class="b('block', { menuItemsMainDesktop: true })">
        <LayoutMenuItemDesktop
          v-for="(menuItem, index) in menuItemsMainDesktop"
          :key="menuItem.title"
          :menu-item="menuItem"
          is-profile-views
          :display-hr="index !== menuItemsMainDesktop.length - 1"
          :svg-right-icon="true"
        />
      </div>

      <div :class="b('block', { menuItemsMainDesktop: true })">
        <LayoutMenuItemDesktop
          v-for="(menuItem, index) in menuItemsSubDesktop"
          :key="menuItem.title"
          :menu-item="menuItem"
          is-profile-views
          :display-hr="index !== menuItemsSubDesktop.length - 1"
          :svg-right-icon="true"
        />
      </div>
    </template>

    <ProfileActionBlocks
      v-if="isEditMobileStateOpen"
      :active-card-id="activeCardId"
      :cards="[1, 2, 3]"
      @add-card="emit('add-card')"
      @delete-card="initDeleteCardConfirmModal"
      @delete-personal-data="handleDeletePersonalData"
      @logout="emit('logout-logic')"
      @make-main-card="(id: number) => emit('make-main-card', id)"
    />
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style';
import { ProfileHeader } from '~/features/profile-header';
import {
  menuItemsMainDesktop,
  menuItemsSubDesktop,
} from '~/layouts/components/catalog/desktop/menu/model.ts';
import { LayoutMenuItemDesktop } from '~/layouts/components/catalog/desktop/menu/menu-item';
import { EditPersonalDataContent } from '~/features/edit-personal-data';
import { ProfileActionBlocks } from '~/pages/profile/components/action-blocks';
import { rL } from '~/shared/locale/ru.ts';
import { BtnColors } from '~/shared/ui/button/model.ts';
import { UiButton } from '~/shared/ui/button';
import { NoteSubInfo } from '~/features/note-sub-info';
import { fnTypeToSupport } from '~/shared/lib/glob-functions.ts';

const emit = defineEmits<{
  (e: 'edit-personal-data'): void;
  (e: 'delete-personal-data'): void;
  (e: 'init-delete-card-confirm-modal', value: number): void;
  (e: 'edit-personal-data'): void;
  (e: 'add-card'): void;
  (e: 'make-main-card', value: number): void;
  (e: 'logout-logic'): void;
}>();

const { b } = useStyle('profile-content-mobile');

defineProps<{
  activeCardId: number;
}>();

const isEditMobileStateOpen = ref<boolean>(false);

const handleDeletePersonalData = () => {
  emit('delete-personal-data');
};

const initDeleteCardConfirmModal = (cardToDeleteId: number) => {
  emit('init-delete-card-confirm-modal', cardToDeleteId);
};

const isShowEditProfileInstructions = ref<boolean>(false);
const save = () => {
  isShowEditProfileInstructions.value = true;
};

const writeToSupport = () => {
  fnTypeToSupport();
  isShowEditProfileInstructions.value = false;
};
</script>

<style scoped lang="scss">
$block: 'profile-content-mobile';

.#{$block} {
  display: flex;
  flex-direction: column;
  gap: 12px;

  @include tablet {
    display: none;
  }

  &__block {
    background-color: color('white');
    display: flex;
    flex-direction: column;
    border-radius: 24px;
    width: 100%;
    padding: 16px;

    &--withGap {
      gap: 16px;
    }

    &--userInfo {
      padding: 16px;
      flex-direction: row;
      justify-content: space-between;
      align-items: center;
    }

    &--menuItemsMainDesktop {
      padding: 4px 16px;
      flex-direction: column;
      justify-content: space-between;
      align-items: center;
    }
  }

  &__title {
    font-size: 20px;
    font-style: normal;
    font-weight: 600;
    line-height: 120%; /* 24px */
    letter-spacing: -0.2px;
  }
}
</style>
