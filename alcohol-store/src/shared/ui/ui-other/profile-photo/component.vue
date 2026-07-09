<template>
  <div :class="b(true)">
    <div
      :class="
        b('photo-div', { photoNotUploaded: !photoUploaded, photoUploaded })
      "
      @mouseenter="isHover = true"
      @mouseleave="isHover = false"
    >
      <!--      :style="photoUploaded && `background-image: url(${bgUrl})`"-->
      <template v-if="!photoUploaded">
        <span v-if="!isHover">
          {{ nameFirstChars }}
        </span>

        <SvgIcon
          v-else
          name="camera"
          :width="isDesktop ? '32px' : '20px'"
          :height="isDesktop ? '32px' : '20px'"
        />
      </template>

      <template v-else-if="photoUploaded && isHover">
        <div :class="b('overlay')">
          <SvgIcon
            name="delete"
            :width="isDesktop ? '32px' : '20px'"
            :height="isDesktop ? '32px' : '20px'"
          />
        </div>
      </template>

      <!--      <template v-else-if="photoUploaded">-->
      <!--        <div v-if="isHover" :class="b('overlay')">-->
      <!--          <SvgIcon name="delete" :width="'32px'" :height="'32px'" />-->
      <!--        </div>-->
      <!--        <img :src="profileImg" alt="profile" />-->
      <!--      </template>-->
    </div>

    <div :class="b('profile-info')">
      Константинова Екатерина
      <div :class="b('profile-discount')">
        <SvgIcon
          :width="isDesktop ? '10px' : '8px'"
          :height="isDesktop ? '15px' : '12px'"
          name="wine"
        />
        Скидка 3%
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style.ts';
import { SvgIcon } from '~/shared/ui/svg';
// import profileImg from '@/assets/images/profilImg.png';

const { isDesktop } = useDevice();

const nameFirstChars = 'КЕ';
const photoUploaded = true;

// const bgUrl = '@/assets/images/profilImg.png';

const isHover = ref<boolean>(false);

const { b } = useStyle('ui-profile-photo');
</script>

<style lang="scss">
$block: 'ui-profile-photo';

.#{$block} {
  display: flex;
  align-items: flex-start;
  gap: 16px;
  border-radius: 16px;
  background: color('soft-violet');
  width: 343px;
  padding: 16px 20px;
  align-self: stretch;

  @include tablet {
    width: 280px;
    padding: 20px 24px;
  }

  &__photo-div {
    position: relative; // добавляем относительное позиционирование
    display: flex;
    padding: 12px;
    justify-content: center;
    align-items: center;
    gap: 10px;
    width: 60px;
    height: 60px;
    border-radius: 100px;
    background: color('lite-violet');
    color: ('amethyst-purple');
    font-family: Manrope, serif;
    font-size: 24px;
    font-style: normal;
    font-weight: 700;
    line-height: 120%; /* 28.8px */

    @include tablet {
      width: 78px;
      height: 78px;
    }

    &--photoNotUploaded {
      @include hover {
        background-color: color('amethyst-purple', 0.6);
        border-radius: 100px;
      }
    }

    &--photoUploaded {
      background-image: url('@/assets/images/profilImg.png');
      background-size: cover;
      background-position: center;

      @include hover {
        background-color: color('amethyst-purple', 0.6);
        border-radius: 100px;
      }
    }
  }

  &__overlay {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    display: flex;
    justify-content: center;
    align-items: center;
    background-color: color('amethyst-purple', 0.6);
    border-radius: 100px;
    cursor: pointer;
    color: color('white');
  }

  &__profile-info,
  &__profile-discount-text {
    font-family: Manrope, serif;
    font-size: 14px;
    font-style: normal;
    line-height: 130%; /* 18.2px */

    @include tablet {
      font-size: 16px;
    }
  }

  &__profile-info {
    display: flex;
    flex-direction: column;
    height: -webkit-fill-available;
    gap: 6px;
    justify-content: space-between;
    flex: 1 0 0;
    font-weight: 600;
    color: color('text-pr');

    // для того чтобы текст из Фамилии и Имени получал доп строку
    max-width: 130px;

    @include tablet {
      gap: 12px;
    }
  }

  &__profile-discount {
    color: color('amethyst-purple');
    font-weight: 500;
    display: flex;
    align-items: center;
    gap: 6px;
  }
}
</style>
