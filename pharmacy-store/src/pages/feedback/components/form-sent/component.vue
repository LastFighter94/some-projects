<template>
  <div :class="b(true)">
    <img :class="b('logo')" :src="logoImage" alt="" />
    <img :class="b('cat-image')" :src="catImage" alt="" />
    <h3 :class="b('title')">Сервис обновляется</h3>
    <p :class="b('text')">
      Мы хотим сделать каждое Ваше посещение удобным и быстрым. Прямо сейчас мы
      работаем над этим. Заходите к нам через несколько часов и сами все
      увидите!
    </p>
    <p :class="b('faq')">
      Есть срочные вопросы? Поможем! Напишите на
      <a :class="b('link')" href="mailto:feedback@gorzdrav.org">feedback@gorzdrav.org</a>
    </p>
  </div>
</template>

<script setup lang="ts">
import { useRuntimeConfig } from 'nuxt/app';
import { useStyle } from '@/shared/lib/style';
import LogoGz from '@/public/placeholder/gz/feedback-logo.png';
import Logo366 from '@/public/placeholder/366/feedback-logo.png';
import Cat366 from '@/public/placeholder/366/feedback-cat.png';
import CatGz from '@/public/placeholder/gz/feedback-cat.png';

const {
  public: { isDefaultTheme },
} = useRuntimeConfig();

const logoImage = isDefaultTheme ? Logo366 : LogoGz;
const catImage = isDefaultTheme ? Cat366 : CatGz;

const { b } = useStyle('feedback-form-sent');
</script>

<style lang="scss" scoped>
$block: 'feedback-form-sent';

.#{$block} {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  max-width: 1000px;
  margin: 0 auto;

  @include tablet {
    justify-content: start;
    align-items: start;
    padding: 50px 10px 0;
  }

  &__cat-image {
    margin: 20px 0 0;

    @include tablet {
      align-self: center;
      margin: 10px 0 0;
    }
  }

  &__title {
    @include fontBoldH3;
    margin-top: 30px;

    @include tablet {
      @include fontH1;
      margin-top: 20px;
    }
  }

  &__text {
    @include fontRegH4;
    color: #777;
    line-height: 22px;
    margin: 20px 0;
    text-align: center;

    @include tablet {
      @include fontRegularH3;
      text-align: start;
      line-height: 36px;
    }
  }

  &__faq {
    @include fontBold18;
    text-align: center;

    @include tablet {
      @include fontBoldH3;
      text-align: start;
      line-height: 36px;
    }
  }

  &__link {
    text-decoration: none;
  }
}

.#{$block}--theme--gz {
  .#{$block} {
    &__logo {
      width: 126px;
      height: 36px;

      @include tablet {
        margin: 10px 0 0;
        width: 320px;
        height: 84px;
      }
    }

    &__cat-image {
      width: 167px;
      height: 173px;
    }

    &__title {
      line-height: 36px;
      color: #00a583;
    }

    &__faq {
      color: #00a583;
    }

    &__link {
      color: #00a583;
    }
  }
}

.#{$block}--theme--366 {
  .#{$block} {
    &__logo {
      width: 68px;
      height: 68px;
      margin: 10px 0 0;

      @include tablet {
        width: 102px;
        height: 102px;
      }
    }

    &__cat-image {
      width: 106px;
      height: 88px;
      @include tablet {
        width: 160px;
        height: 133px;
      }
    }

    &__title {
      line-height: 36px;
      color: #07468b;

      @include tablet {
        line-height: 54px;
      }
    }

    &__faq {
      color: #07468b;
    }

    &__link {
      color: #07468b;
    }
  }
}
</style>
