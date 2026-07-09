<template>
  <div :class="b()">
    <div :class="b('top')">
      <div :class="b('brand')">
        <img :src="Logo" alt="logo image" :class="b('logo')" />
        <p :class="b('about')">Маркетплейс алкогольных напитков</p>
      </div>
      <div :class="b('description')">
        <p :class="b('email')">info@winestreet.ru</p>
        <p :class="b('phone-number')">+7 495 149-97-79</p>
        <p :class="b('schedule')">Ежедневно, 09:00–22:00 мск</p>
      </div>
    </div>

    <FooterLegal />
    <FooterLicenseInfo />
  </div>
</template>

<script setup lang="ts">
import { FooterLegal } from '~/features/footer/legal';
import { FooterLicenseInfo } from '~/features/footer/license-info';
import Logo from '@/assets/images/footer-logo.png';

import { useStyle } from '~/shared/lib/style';

const { b } = useStyle('footer-checkout');
</script>

<style scoped lang="scss">
$block: 'footer-checkout';

.#{$block} {
  &__top {
    border-radius: 32px 32px 0 0;
    background-color: color(light-grey);
    padding: 32px 16px;

    @include tablet {
      display: flex;
      justify-content: space-between;
      padding: 40px 40px 32px 40px;
    }
  }

  &__brand {
    display: flex;
    justify-content: space-between;
    gap: 15px;

    @include tablet {
      flex-direction: column;
      justify-content: unset;
    }
  }

  &__logo {
    max-width: 152px;
    object-fit: contain;
    @include tablet {
      min-width: 237px;
    }
  }

  &__about {
    font-size: 12px;
    font-weight: 600;
    line-height: 130%;
    color: color(amethyst-purple);

    @include tablet {
      font-size: 14px;
    }
  }

  &__description {
    margin-top: 28px;

    @include tablet {
      margin: 0;
    }
  }

  &__email {
    font-size: 18px;
    font-weight: 700;
    line-height: 120%;
    color: color(amethyst-purple);

    @include tablet {
      font-size: 20px;
      line-height: 130%;
    }
  }

  &__phone-number {
    margin-top: 12px;
    font-size: 18px;
    font-weight: 700;
    line-height: 120%;
    color: color(amethyst-purple);

    @include tablet {
      font-size: 20px;
      line-height: 130%;
    }
  }

  &__schedule {
    margin-top: 8px;
    font-size: 14px;
    font-weight: 500;
    line-height: 140%;
    color: color(dark-grey);

    @include tablet {
      line-height: 130%;
    }
  }
}
</style>
