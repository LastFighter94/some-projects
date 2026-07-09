<template>
  <div :class="b()">
    <picture>
      <source
        :srcset="CardImageDesktop"
        media="(min-width: 1192px)"
        type="image/jpg"
      />
      <source
        :srcset="CardImageTablet"
        media="(min-width: 761px)"
        type="image/jpg"
      />
      <img :src="CardImageMobile" alt="" :class="b('image')" loading="lazy" />
    </picture>

    <div :class="b('content')">
      <FaqCertificatesLeftMenu />
      <FaqCertificatesQuestionsAnswers />
    </div>
  </div>
</template>

<script setup lang="ts">
import { FaqCertificatesLeftMenu } from '@/pages/faq-certificates/components/left-menu';
import { FaqCertificatesQuestionsAnswers } from '@/pages/faq-certificates/components/questions-and-answers';
import CardImageDesktop from '@/public/faq-certificates/cards-image-desktop.jpg';
import CardImageTablet from '@/public/faq-certificates/cards-image-tablet.jpg';
import CardImageMobile from '@/public/faq-certificates/cards-image-mobile.png';
import { useStyle } from '@/shared/lib/style';

const { b } = useStyle('faq-certificates');
</script>

<style scoped lang="scss">
$block: 'faq-certificates';

.#{$block} {
  &__image {
    width: 100%;
  }

  &__content {
    @include tablet {
      display: flex;
      border: 1px solid color(grey-whisper);
    }
  }
}
</style>
