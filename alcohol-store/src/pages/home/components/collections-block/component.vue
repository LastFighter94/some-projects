<template>
  <div :class="b()">
    <MainTopSection :name="'Подборки'" />

    <div :class="b('container')">
      <div :class="b('image-block')">
        <div :class="b('image-block-bg')" />
        <p>Высокий рейтинг</p>
      </div>
      <div :class="b('image-block')">
        <div :class="b('image-block-bg')" />
        <p>До -30% на белое</p>
      </div>
      <div :class="b('image-block')">
        <div :class="b('image-block-bg')" />
        <p>Подарочные наборы</p>
      </div>
      <div :class="b('image-block')">
        <div :class="b('image-block-bg')" />
        <p>До -50% на красное</p>
      </div>
      <div :class="b('image-block')">
        <div :class="b('image-block-bg')" />
        <p>Летние скидки до -50%</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style.ts';
import { MainTopSection } from '~/pages/home/components/main-top-section';

const { b } = useStyle('collections-block');
</script>

<style scoped lang="scss">
$block: 'collections-block';

.#{$block} {
  display: flex;
  flex-direction: column;

  > h2 {
    font-family: Manrope, serif;
    color: color('text-pr');
    font-size: 24px;
    font-style: normal;
    font-weight: 700;
    line-height: 120%; /* 28.8px */

    @include tablet {
      font-size: 36px;
      font-style: normal;
      font-weight: 700;
      line-height: 130%; /* 46.8px */
    }
  }

  &__container {
    flex: 1;
    display: flex;
    gap: 20px;
    align-items: stretch;
    overflow: auto;
    margin-top: 20px;
    scrollbar-width: none; /* Firefox */
    -ms-overflow-style: none; /* IE/Edge */

    ::-webkit-scrollbar {
      display: none; /* Chrome, Safari */
    }
  }

  &__image-block {
    display: flex;
    flex-direction: column;
    flex: 1;
    box-sizing: border-box;
    justify-content: space-between;
    align-items: center;
    padding-bottom: 20px;
  }

  &__image-block:nth-child(1) > &__image-block-bg {
    background-image: url('@/assets/images/main/collections/collections1.png');
  }

  &__image-block:nth-child(2) > &__image-block-bg {
    background-image: url('@/assets/images/main/collections/collections2.png');
  }

  &__image-block:nth-child(3) > &__image-block-bg {
    background-image: url('@/assets/images/main/collections/collections3.png');
  }

  &__image-block:nth-child(4) > &__image-block-bg {
    background-image: url('@/assets/images/main/collections/collections4.png');
  }

  &__image-block:nth-child(5) > &__image-block-bg {
    background-image: url('@/assets/images/main/collections/collections5.png');
  }

  &__image-block-bg {
    height: 120px;
    width: 120px;
    background-color: color('light-grey');
    border-radius: 50%;
    background-position: center;
    background-repeat: no-repeat;
    background-size: cover;
    margin-bottom: 10px;

    @include small-tablet {
      aspect-ratio: auto;
      height: 150px;
      width: 150px;
    }

    @include tablet {
      height: 200px;
      width: 200px;
    }

    @include over-desktop {
      height: 235px;
      width: 235px;
    }
  }

  &__image-block p {
    margin: 0;
    overflow: hidden;
    color: color('text-pr');
    text-align: center;
    text-overflow: ellipsis;
    font-family: Manrope, serif;
    font-size: 20px;
    font-style: normal;
    font-weight: 600;
    line-height: 130%; /* 26px */
  }
}
</style>
