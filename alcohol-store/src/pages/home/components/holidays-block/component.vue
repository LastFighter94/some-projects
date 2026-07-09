<template>
  <div :class="b('container')">
    <div :class="b('left-side')">
      <img :src="holidaysOne" alt="holiday-img" />

      <div>
        Поможем рассчитать и подобрать алкоголь для мероприятия

        <p>
          Калькулятор алкоголя позволяет рассчитать ориентировочный объем
          алкоголя
        </p>
        <NuxtLink :class="b('link')" :to="{ name: routerName.CALCULATOR }">
          <UiButton :size="BtnSizes.Expends" name="Калькулятор алкоголя" />
        </NuxtLink>
      </div>
    </div>
    <div :class="b('right-side')">
      <NuxtLink
        v-for="item in holidaysBlockData"
        :key="item.id"
        :to="{ name: item.link }"
        :class="[b('image-block'), b('link')]"
      >
        <img :src="item.imageUrl" alt="holiday-img" />
        <p>{{ item.text }}</p>
      </NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style.ts';
import { BtnSizes } from '~/shared/ui/ui-button/button/model.ts';
import { UiButton } from '~/shared/ui/ui-button/button';
import holidaysOne from '@/assets/images/main/holidays-image1.png';
import { holidaysBlockData } from '~/pages/home/components/holidays-block/model';
import { routerName } from '~/router';

const { b } = useStyle('holidays-block');
</script>

<style scoped lang="scss">
$block: 'holidays-block';

/* Блок banner-slider */
.#{$block} {
  &__container {
    display: flex;
    align-items: stretch;
    gap: 20px;
    width: 100%;
    margin: 20px 0 0 0;
    flex-direction: column;

    @include small-desktop {
      margin: 80px 0 0 0;
    }

    @include tablet {
      flex-direction: row;
    }
  }

  &__left-side {
    box-sizing: border-box;
    border-radius: 16px;
    position: relative;
    padding: 32px 24px;
    flex-direction: column;
    justify-content: flex-end;
    align-self: stretch;
    background-color: color('soft-violet');

    @include tablet {
      width: 300px;
    }

    @include over-desktop {
      width: 350px;
    }

    > img {
      position: absolute;
      right: 0;
      height: 60px;
      top: 0;
      border-top-right-radius: 16px;

      @include over-desktop {
        height: 100px;
      }
    }

    > div {
      padding-top: 20px;
      color: color('text-pr');
      font-size: 18px;
      font-style: normal;
      font-weight: 600;
      line-height: 130%; /* 26px */

      @include small-desktop {
        padding-top: 30px;
        font-size: 14px;
      }

      @include over-desktop {
        padding-top: 80px;
        font-size: 20px;
      }

      > p {
        font-size: 14px;
        color: color('dark-grey');
        font-weight: 500;
        line-height: 140%; /* 22.4px */
        letter-spacing: 0.16px;
        margin-top: 10px;
        margin-bottom: 20px;

        @include small-desktop {
          font-size: 12px;
        }

        @include over-desktop {
          font-size: 16px;
        }
      }
    }
  }

  &__right-side {
    flex: 1;
    display: flex;
    gap: 20px;
    align-items: stretch;
    overflow: auto;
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
    cursor: pointer;
  }

  &__image-block img {
    aspect-ratio: 3 / 3;
    object-fit: cover;
    border-radius: 16px;
    width: 152px;
    margin-bottom: 10px;

    @include small-tablet {
      width: 220px;
      height: 220px;
      aspect-ratio: auto;
    }

    @include tablet {
      height: 250px;
      width: 250px;
    }

    @include over-desktop {
      height: 300px;
      width: 300px;
    }
  }

  &__image-block p {
    margin: 0;
    color: color('text-pr');
    /* Desktop/H4 */
    font-family: Manrope, serif;
    font-size: 16px;
    font-style: normal;
    font-weight: 600;
    line-height: 130%; /* 26px */

    @include small-desktop {
      font-size: 20px;
    }
  }

  &__link {
    text-decoration: none;
  }
}
</style>
