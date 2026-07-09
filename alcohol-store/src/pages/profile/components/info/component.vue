<template>
  <div :class="b()">
    <div :class="b('image-container')">
      <img
        :class="b('image')"
        :src="UserImage"
        alt=""
        @click="isModalOpened = true"
      />
      <img
        :class="b('image-background')"
        :src="UploadImage"
        alt=""
        @click="isDeleteModalOpened = true"
      />
    </div>

    <div :class="b('block')">
      <p :class="b('full-name')">
        {{ user?.firstName }}
        {{ user?.lastName }}
      </p>
      <div :class="b('discount')">
        <SvgIcon name="wine" :class="b('wine')" />
        <p :class="b('count')">Скидка 3%</p>
      </div>
    </div>
  </div>

  <div v-if="isModalOpened" :class="b('profile-photo-action')" class="mobile">
    <div :class="b('wrapper')">
      <p :class="b('head')">
        Редактирование фото профиля
        <SvgIcon
          :class="b('exit')"
          name="exit"
          @click="isModalOpened = false"
        />
      </p>
      <p :class="b('upload-photo')">
        <SvgIcon
          :class="b('plus')"
          name="svgPlus"
          width="16"
          height="16"
        />Загрузить изображение
      </p>
      <p
        :class="b('delete-photo')"
        @click="
          () => {
            isModalOpened = false;
            isDeleteModalOpened = true;
          }
        "
      >
        <SvgIcon
          :class="b('plus')"
          name="delete"
          width="16"
          height="16"
        />Удалить изображение
      </p>
    </div>
  </div>

  <ModalDialog
    v-model:show="isDeleteModalOpened"
    :view="ModalDialogViews.SECONDARY"
    max-width="460px"
  >
    <template #content>
      <DeleteProfileImageModal
        @delete="isDeleteModalOpened = false"
        @cancel="isDeleteModalOpened = false"
      />
    </template>
  </ModalDialog>
</template>

<script lang="ts" setup>
import { ref, computed } from 'vue';
import { useStyle } from '~/shared/lib/style';
import UserImage from '~/assets/images/user.png';
import { DeleteProfileImageModal } from '~/pages/profile/components/delete-profile-image-modal';
import { ModalDialog, ModalDialogViews } from '~/shared/ui/modal/dialog';
import { SvgIcon } from '~/shared/ui/svg';
import UploadImage from '~/assets/images/upload-profile-image.png';
import { useUserStore } from '~/entities/user/store';

const isModalOpened = ref(false);
const isDeleteModalOpened = ref(false);

const userStore = useUserStore();
const user = computed(() => {
  return userStore.data;
});

const { b } = useStyle('profile-info');
</script>

<style scoped lang="scss">
$block: 'profile-info';

.#{$block} {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-top: 24px;
  padding: 16px 20px;
  background-color: color(soft-violet);
  border-radius: 16px;

  @include small-desktop {
    padding: 20px 24px;
    margin: 0;
  }

  &__image-container {
    position: relative;
    min-width: 60px;
    height: 60px;
    border-radius: 50%;
    overflow: hidden;

    @include small-desktop {
      min-width: 78px;
      height: 78px;
    }

    @include hover {
      cursor: pointer;

      .#{$block}__image-background {
        display: block;
      }
    }
  }

  &__image {
    width: 60px;
    height: 60px;

    @include small-desktop {
      width: 78px;
      height: 78px;
    }
  }

  &__image-background {
    position: absolute;
    top: 0;
    left: 0;
    z-index: 2;
    width: 100%;
    display: none;
  }

  &__full-name {
    color: color(text-pr-secondary);
    font-size: 14px;
    font-weight: 600;
    line-height: 130%;

    @include small-desktop {
      font-size: 16px;
      line-height: 140%;
    }
  }

  &__discount {
    margin-top: 6px;
    display: flex;
    align-items: center;
    gap: 6px;
  }

  &__count {
    color: color(amethyst-purple);
    font-size: 14px;
    font-weight: 500;
    line-height: 130%;
  }

  &__profile-photo-action {
    width: 100%;
    height: 100%;
    position: fixed;
    inset: 0;
    z-index: 10001;
    background-color: color(dark-grey);
    display: flex;
    align-items: flex-end;

    @include small-desktop {
      display: none;
    }
  }

  &__wrapper {
    width: 100%;
    background-color: color(white);
    border-radius: 24px 24px 0 0;
  }

  &__head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 20px 20px 16px 20px;
    color: color(dark-violet);
    font-size: 18px;
    font-weight: 600;
    line-height: 120%;
  }

  &__upload-photo,
  &__delete-photo {
    padding: 8px 20px;
    display: flex;
    align-items: center;
    gap: 4px;
    color: color(amethyst-purple);
    font-size: 14px;
    font-weight: 600;
    line-height: 130%;
  }

  &__delete-photo {
    padding-bottom: 20px;
  }
}
</style>
