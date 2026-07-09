<template>
  <div :class="b(true)">
    <div v-if="!isDefaultTheme" :class="b('content')">
      <p :class="b('text')">
        Мы хотим, чтобы посещение аптек ГОРЗДРАВ делало Вас счастливее. Поэтому
        каждый день находим множество поводов радовать покупателей – новинками и
        акциями, скидками, подарками и хорошим настроением от общения с нашей
        профессиональной командой как в аптеке у дома, так и в
        онлайн-пространстве. Ведь наша интернет-аптека заняла лидирующее место в
        Рейтинге омниканальности розничных ритейлеров-2024 в категории «Аптека».
      </p>
      <div :class="b('images')">
        <img :src="ImageOne" alt="" />
        <img :src="ImageTwo" alt="" />
        <img :src="ImageThree" alt="" />
      </div>
    </div>
    <div v-else :class="b('content')">
      <p :class="b('text')">
        Будьте в центре наших событий: Дни красоты, консультации врачей и
        косметологов, встречи с экспертами, диагностика состояния кожи и волос,
        акции для всей семьи.
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRuntimeConfig } from 'nuxt/app';
import ImageOne from '@/public/about-us/image-1.jpg';
import ImageTwo from '@/public/about-us/image-2.jpg';
import ImageThree from '@/public/about-us/image-3.jpg';
import { useStyle } from '@/shared/lib/style';

const {
  public: { isDefaultTheme },
} = useRuntimeConfig();

const { b } = useStyle('about-us-intro');
</script>

<style scoped lang="scss">
$block: 'about-us-intro';

.#{$block} {
  &__link {
    @include fontBoldCapture;
    text-decoration: none;
    color: color(primary);

    @include hover {
      color: color(secondary);
    }

    @include small-desktop {
      @include fontBoldRegular;
    }
  }

  &__text {
    @include fontCapture(19px);

    @include small-desktop {
      @include fontRegular;
    }
  }
}

.#{$block}--theme--366 {
  .#{$block} {
    &__text {
      @include fontRegular;
      line-height: 19px;
      padding-bottom: 10px;
    }
    &__title {
      @include fontMedH2(33.6px);
      margin: 15px 0 5px 0;

      @include small-desktop {
        margin: 20px 0 5px 0;
      }
    }

    &__content {
      margin-bottom: 15px;

      @include small-desktop {
        margin-bottom: 20px;
      }
    }
  }
}

.#{$block}--theme--gz {
  border-bottom: 1px solid color(grey-whisper);
  margin-bottom: 20px;
  .#{$block} {
    &__title {
      @include fontH4;
      margin-bottom: 5px;

      @include small-desktop {
        @include fontMedH3;
      }
    }

    &__text {
      @include fontRegH4;
      line-height: 24px;
    }

    &__images {
      margin-top: 20px;
      margin-bottom: 30px;
      display: grid;
      grid-template-columns: 1fr 1fr 1fr;
      gap: 10px;

      & img {
        max-width: 480px;
        width: 100%;
      }
    }
  }
}
</style>
