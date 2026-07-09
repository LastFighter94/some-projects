<template>
  <ModalDialog
    v-model:show="favoriteProxy"
    :view="ModalDialogViews.SECONDARY"
    max-width="500px"
  >
    <template #content>
      <FavoriteModal />
    </template>
  </ModalDialog>

  <ModalDialog
    v-model:show="shareProxy"
    :view="ModalDialogViews.SECONDARY"
    max-width="500px"
  >
    <template #content>
      <SocialShareModal
        :social-images="socialImages"
        title="Поделиться списком"
      />
    </template>
  </ModalDialog>

  <ModalDialog
    v-model:show="deleteProxy"
    :view="ModalDialogViews.SECONDARY"
    max-width="460px"
  >
    <template #content>
      <DeleteModal title="Удалить список" @delete="onDelete" @cancel="onDelete">
        <template #content>
          <p :class="b('delete-modal-text')">
            Вы уверены, что хотите удалить список? Вернуть список будет
            невозможно
          </p>
        </template>
      </DeleteModal>
    </template>
  </ModalDialog>

  <ModalDialog
    v-model:show="editProxy"
    :view="ModalDialogViews.SECONDARY"
    max-width="460px"
  >
    <template #content>
      <AutocompleteModal
        title="Переименовать список"
        :offers="autocompleteModalOffers"
        :initial-value="currentTitle"
        @save="handleRenameSave"
      />
    </template>
  </ModalDialog>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { ModalDialog, ModalDialogViews } from '~/shared/ui/modal/dialog';
import { FavoriteModal } from '~/pages/favorites-id/components/favorite-modal';
import { SocialShareModal } from '~/features/social-share-modal';
import { DeleteModal } from '~/features/delete-modal';
import { AutocompleteModal } from '~/features/autocomplete-modal';
import { useStyle } from '~/shared/lib/style';

type Offer = { id: number; label: string };
type SocialImage = any;

const props = defineProps<{
  favoriteOpen: boolean;
  shareOpen: boolean;
  deleteOpen: boolean;
  editOpen: boolean;
  socialImages: SocialImage[];
  autocompleteModalOffers: Offer[];
  currentTitle?: string;
}>();

const emit = defineEmits<{
  (event: 'update:favoriteOpen', value: boolean): void;
  (event: 'update:shareOpen', value: boolean): void;
  (event: 'update:deleteOpen', value: boolean): void;
  (event: 'update:editOpen', value: boolean): void;
  (event: 'delete', value: boolean): void;
  (event: 'rename', value: string): void;
}>();

const favoriteProxy = computed({
  get: () => props.favoriteOpen,
  set: (value: boolean) => emit('update:favoriteOpen', value),
});
const shareProxy = computed({
  get: () => props.shareOpen,
  set: (value: boolean) => emit('update:shareOpen', value),
});
const deleteProxy = computed({
  get: () => props.deleteOpen,
  set: (value: boolean) => emit('update:deleteOpen', value),
});
const editProxy = computed({
  get: () => props.editOpen,
  set: (value: boolean) => emit('update:editOpen', value),
});

function onDelete() {
  emit('delete', false);
}

function handleRenameSave(newName: string) {
  if (!newName) return;
  emit('rename', newName);
  emit('update:editOpen', false);
}

const { b } = useStyle('favorites-id-modals');
</script>

<style scoped lang="scss">
$block: 'favorites-id-modals';

.#{$block} {
  &__delete-modal-text {
    color: color(dark-grey);
    font-size: 14px;
    font-weight: 500;
    line-height: 140%;

    @include small-desktop {
      font-size: 16px;
      letter-spacing: 0.16px;
    }
  }
}
</style>
