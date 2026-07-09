<template>
  <UiContainer>
    <div :class="b(true)">
      <div :class="b('banner-section')">
        <picture>
          <source
            :srcset="CertificateDesktop"
            :media="`(min-width: ${Media.smallTablet}px)`"
            :class="b('banner-section-image')"
          />
          <img
            :class="b('banner-section-image')"
            :src="CertificateMobile"
            alt=""
          />
        </picture>
      </div>

      <div :class="b('every-week')">
        <div :class="b('every-week-container')">
          <p :class="b('every-week-title')">KАЖДУЮ НЕДЕЛЮ</p>
          <FormButton :class="b('every-week-button')">
            <a
              :class="b('every-week-link')"
              href="/posovetudermatologa/winners-3,5.jpg"
              rel="noopener noreferrer"
              target="_blank"
            >
              10 сертификатов номиналом
              <span :class="b('every-week-bold')">3 500 баллов</span>
            </a>
          </FormButton>
          <FormButton :class="b('every-week-button')">
            <a
              :class="b('every-week-link')"
              href="/posovetudermatologa/winners-50.jpg"
              rel="noopener noreferrer"
              target="_blank"
            >
              1 сертификат номиналом
              <span :class="b('every-week-bold')">50 000 баллов</span>
            </a>
          </FormButton>
        </div>
      </div>
    </div>
  </UiContainer>
</template>

<script setup lang="ts">
import { Media } from '@/shared/lib/media.ts';

import CertificateDesktop from '@/public/placeholder/gz/certificates/certificate-desktop.png';
import CertificateMobile from '@/public/placeholder/gz/certificates/certificate-mobile.png';
import { FormButton } from '@/shared/ui/form/button';

import { useStyle } from '@/shared/lib/style';
import { UiContainer } from '@/shared/ui/blocks/container';

const { b } = useStyle('certificate');
</script>

<style scoped lang="scss">
$block: 'certificate';

.#{$block} {
  &__banner-section {
    padding: 0 10px 25px 10px;
    width: 100%;

    @include tablet {
      margin: 0 auto;
    }

    &-image {
      width: 100%;
    }
  }

  &__every-week {
    padding: 0 10px 40px 10px;

    @include small-desktop {
      margin: 0 auto;
      padding: 40px 0 60px 0;
    }

    &-button {
      background-color: color(citrus-blaze);
      border-radius: 37px;
      width: 100%;
      margin: 5px 0;
      padding: 15px 8px;

      &:hover:not(:disabled) {
        background-color: color(citrus-blaze);
      }

      @include over-desktop {
        width: max-content;
      }
    }

    &-container {
      border-radius: 40px;
      background-color: color(frosted-linen);
      padding: 14px 14px 16px 14px;
      display: flex;
      flex-direction: column;
      justify-content: space-evenly;
      align-items: center;
      width: 100%;

      @include over-desktop {
        flex-direction: row;
        padding: 5px 0;
      }
    }

    &-title {
      font-size: 27px;
      font-weight: 450;
      line-height: 48px;
      text-align: center;
      color: color(black-dark);

      @include tablet {
        font-size: 25px;
      }
    }

    &-link {
      font-weight: 400;
      color: color(white-light);
      text-decoration: none;

      @include tablet {
        font-size: 27px;
        font-weight: 400;
        letter-spacing: -0.5px;
        padding: 0 22px;
      }
    }

    &-bold {
      font-weight: 600;
    }
  }
}
</style>
