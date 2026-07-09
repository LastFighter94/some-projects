<template>
  <footer :class="b(true)">
    <div :class="b('grey-section')">
      <div :class="b('market-card')">
        <div :class="b('brand')">
          <img :src="Logo" alt="logo image" :class="b('logo')" />
          <p :class="b('about')">Маркетплейс алкогольных напитков</p>
        </div>
        <div :class="b('app-section')">
          <div :class="b('websites')">
            <img :class="b('website')" :src="Ok" alt="" />
            <img :class="b('website')" :src="Vk" alt="" />
          </div>
          <FooterMobileApplications :class="b('desktop-apps-display')" />
        </div>
      </div>
      <FooterAccordion
        v-for="footerDataItem in footerData"
        :key="footerDataItem.title"
        :footer-data-item="footerDataItem"
        :class="b('mobile-apps-display')"
      />
      <FooterNavigations />
      <FooterInfo />
      <FooterMobileApplications :class="b('mobile-apps-display')" />
    </div>
    <FooterLegal />
    <FooterLicenseInfo />
  </footer>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style';
import { FooterMobileApplications } from '~/features/footer/mobile-applications';
import { FooterAccordion } from '~/features/footer/accordion';
import { FooterLegal } from '~/features/footer/legal';
import { FooterInfo } from '~/features/footer/info';
import { FooterNavigations } from '~/features/footer/navigations';
import { FooterLicenseInfo } from '~/features/footer/license-info';
import { footerData } from '~/features/footer';
import Logo from '@/assets/images/footer-logo.png';
import Ok from '@/assets/images/ok.png';
import Vk from '@/assets/images/vk.png';

const { b } = useStyle('footer');
</script>

<style scoped lang="scss">
$block: 'footer';

.#{$block} {
  margin-top: 80px;

  &__grey-section {
    background-color: color(light-grey);
    padding: 32px 16px;
    border-radius: 24px 24px 0 0;

    @include small-desktop {
      padding: 40px 33px;
      display: flex;
      justify-content: space-between;
    }
  }

  &__brand {
    max-width: 167px;
    margin-bottom: 16px;

    @include small-desktop {
      max-width: inherit;
    }
  }

  &__logo {
    width: 152px;
    height: 40px;

    @include small-desktop {
      width: 237px;
      height: 61px;
    }
  }

  &__about {
    margin-top: 20px;
    font-size: 12px;
    font-weight: 600;
    line-height: 130%;
    color: color(amethyst-purple);

    @include small-desktop {
      font-size: 14px;
    }
  }

  &__websites {
    display: flex;
    gap: 8px;

    @include small-desktop {
      margin-bottom: 24px;
    }
  }

  &__website {
    width: 32px;
    height: 32px;
    cursor: pointer;
  }

  &__market-card {
    display: flex;
    justify-content: space-between;
    @include small-desktop {
      flex-direction: column;
    }
  }

  &__desktop-apps-display {
    display: none;

    @include small-desktop {
      display: block;
    }
  }

  &__mobile-apps-display {
    @include small-desktop {
      display: none;
    }
  }
}
</style>
