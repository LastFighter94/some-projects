<template>
  <div :class="b()">
    <div :class="b('top')">
      <p :class="b('name')">{{ name }}</p>
      <component
        :is="SvgIcons.save"
        :class="b('icon-save')"
        @click="isDeleteModalOpened = true"
      />
    </div>
    <p :class="b('text')">{{ addresses }}</p>
  </div>

  <ModalDialog
    v-model:show="isDeleteModalOpened"
    :view="ModalDialogViews.SECONDARY"
    max-width="460px"
  >
    <template #content>
      <DeleteModal
        title="Удаление адреса"
        @cancel="isDeleteModalOpened = false"
        @delete="deleteAddress(index)"
      >
        <template #content>
          <p :class="b('sub-title')">{{ name }}</p>
          <p :class="b('row-text')">{{ addresses }}</p>
        </template>
      </DeleteModal>
    </template>
  </ModalDialog>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { SvgIcons } from '~/shared/ui/svg/model';
import { ModalDialog, ModalDialogViews } from '~/shared/ui/modal/dialog';
import { DeleteModal } from '~/features/delete-modal';
import { useStyle } from '~/shared/lib/style';
import { useFavoriteStore } from '~/entities/favorite/store';

defineProps<{
  name: string;
  addresses: string;
  index: number;
}>();

const favoriteStore = useFavoriteStore();
const isDeleteModalOpened = ref(false);

function deleteAddress(index: number) {
  favoriteStore.deleteAddress(index);
  isDeleteModalOpened.value = false;
}

const { b } = useStyle('my-addresses-card');
</script>

<style scoped lang="scss">
$block: 'my-addresses-card';

.#{$block} {
  padding: 20px;
  border-radius: 16px;
  background-color: color(light-grey);

  @include small-desktop {
    padding: 24px;
  }

  &__top {
    display: flex;
    justify-content: space-between;
  }

  &__name {
    color: color(dark-violet);
    font-size: 18px;
    font-weight: 600;
    line-height: 120%;

    @include small-desktop {
      font-size: 20px;
      line-height: 130%;
    }
  }

  &__icon-save {
    color: color(amethyst-purple);
    cursor: pointer;

    @include small-desktop {
      width: 24px;
      height: 24px;
    }
  }

  &__text {
    margin-top: 16px;
    color: color(dark-grey);
    font-size: 14px;
    font-weight: 500;
    line-height: 130%;
  }

  &__sub-title {
    color: color(dark-violet);
    font-size: 18px;
    font-weight: 600;
    line-height: 120%;

    @include small-desktop {
      font-size: 20px;
      line-height: 130%;
    }
  }

  &__row-text {
    margin-top: 16px;
    color: color(dark-grey);
    font-size: 14px;
    font-weight: 500;
    line-height: 130%;
    max-width: 295px;

    @include small-desktop {
      max-width: 364px;
      font-size: 16px;
      line-height: 140%;
      letter-spacing: 0.16px;
    }
  }
}
</style>
