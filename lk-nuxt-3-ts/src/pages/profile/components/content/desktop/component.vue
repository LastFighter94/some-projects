<template>
  <div :class="b()">
    <div :class="b('block', { userInfo: true })">
      <ProfileHeader @edit-personal-data="emit('edit-personal-data')" />
    </div>

    <ProfileActionBlocks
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
import { ProfileActionBlocks } from '~/pages/profile/components/action-blocks';

const emit = defineEmits<{
  (e: 'edit-personal-data'): void;
  (e: 'delete-personal-data'): void;
  (e: 'add-card'): void;
  (e: 'logout-logic'): void;
  (e: 'make-main-card', value: number): void;
  (e: 'init-delete-card-confirm-modal', value: number): void;
}>();

defineProps<{
  activeCardId: number;
}>();

const { b } = useStyle('profile-content-desktop');

const handleDeletePersonalData = () => {
  emit('delete-personal-data');
};

const initDeleteCardConfirmModal = (cardToDeleteId: number) => {
  emit('init-delete-card-confirm-modal', cardToDeleteId);
};
</script>

<style scoped lang="scss">
$block: 'profile-content-desktop';

.#{$block} {
  display: none;
  flex-direction: column;
  gap: 16px;

  @include tablet {
    display: flex;
  }

  &__block {
    padding: 24px;
    background-color: color('white');
    display: flex;
    flex-direction: column;
    gap: 16px;
    border-radius: 24px;

    &--userInfo {
      flex-direction: row;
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
