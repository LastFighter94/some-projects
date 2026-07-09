<template>
  <div :class="b()">
    <div :class="b('top')">
      <p :class="b('title')">{{ title }}</p>
      <div :class="b('icons')">
        <SvgIcon :class="b('icon')" name="edit" />
        <SvgIcon
          :class="b('icon')"
          name="delete"
          @click="isDeleteModalOpened = true"
        />
      </div>
    </div>
    <div :class="b('center')">
      <p :class="b('row-text')">{{ inn }}</p>
      <p :class="b('row-text')">{{ kpp }}</p>
      <p :class="b('row-text')">{{ ogrn }}</p>
    </div>

    <div :class="b('bottom')">
      <p :class="b('row-text')">
        {{ address }}
      </p>
      <p :class="b('row-text')">
        {{ fullName }}
      </p>
    </div>
  </div>

  <ModalDialog
    v-model:show="isDeleteModalOpened"
    :view="ModalDialogViews.SECONDARY"
    max-width="460px"
  >
    <template #content>
      <DeleteModal
        title="Удаление организации"
        @cancel="isDeleteModalOpened = false"
        @delete="isDeleteModalOpened = false"
      >
        <template #content>
          <p :class="b('sub-title')">{{ title }}</p>
          <div :class="b('center')">
            <p :class="b('row-text')">{{ inn }}</p>
            <p :class="b('row-text')">{{ kpp }}</p>
            <p :class="b('row-text')">{{ ogrn }}</p>
          </div>

          <div :class="b('bottom')">
            <p :class="b('row-text')">
              {{ address }}
            </p>
            <p :class="b('row-text')">
              {{ fullName }}
            </p>
          </div>
        </template>
      </DeleteModal>
    </template>
  </ModalDialog>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { SvgIcon } from '~/shared/ui/svg';
import { useStyle } from '~/shared/lib/style';
import { ModalDialog, ModalDialogViews } from '~/shared/ui/modal/dialog';
import { DeleteModal } from '~/features/delete-modal';

defineProps<{
  title: string;
  inn: string;
  kpp: string;
  ogrn: string;
  address: string;
  fullName: string;
}>();

const isDeleteModalOpened = ref(false);

const { b } = useStyle('my-organizations-card');
</script>

<style scoped lang="scss">
$block: 'my-organizations-card';

.#{$block} {
  padding: 20px;
  border-radius: 16px;
  background: color(light-grey);

  @include small-desktop {
    padding: 24px;
    min-width: 810px;
  }

  &__top {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  &__icons {
    display: flex;
    align-items: center;
    gap: 20px;

    @include small-desktop {
      gap: 16px;
    }
  }

  &__icon {
    cursor: pointer;
    color: color(amethyst-purple);
  }

  &__title {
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
    color: color(dark-grey);
    font-size: 14px;
    font-weight: 500;
    line-height: 130%;

    @include small-desktop {
      font-size: 16px;
      line-height: 140%;
      letter-spacing: 0.16px;
    }
  }

  &__center {
    margin-top: 16px;
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  &__bottom {
    margin-top: 12px;
    display: flex;
    flex-direction: column;
    gap: 6px;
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
}
</style>
