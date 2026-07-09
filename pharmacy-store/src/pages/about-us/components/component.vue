<template>
  <div :class="b(true)">
    <p :class="b('title')">{{ getTitle }}</p>
    <p v-if="isDefaultTheme" :class="b('subtitle')">
      АПТЕКИ 36,6 вы – в центре здоровья и красоты
    </p>
    <div :class="b('banner-section')">
      <picture>
        <source
          :srcset="getBannerAboutUsDesktop"
          :media="`(min-width: ${Media.desktop}px)`"
          :class="b('banner-section-image')"
        />
        <img
          :class="b('banner-section-image')"
          :src="getBannerAboutUsMobile"
          alt=""
        />
      </picture>
    </div>
    <AboutUsAdvantages />
    <AboutUsIntroduction />
    <AboutUsRequisites />
    <AboutUsResponsiblePerson />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useRuntimeConfig } from 'nuxt/app';
import { AboutUsResponsiblePerson } from '@/pages/about-us/components/responsible-person-card';
import { AboutUsRequisites } from '@/pages/about-us/components/requisites';
import { AboutUsAdvantages } from '@/pages/about-us/components/advantages';
import { AboutUsIntroduction } from '@/pages/about-us/components/introduction';
import { useStyle } from '@/shared/lib/style';
import { Media } from '@/shared/lib/media.ts';
import BannerAboutUsDesktop366 from '@/public/placeholder/366/about-us/about-us-desktop.jpg';
import BannerAboutUsDesktopGz from '@/public/placeholder/gz/about-us/about-us-desktop.jpg';
import BannerAboutUsMobile366 from '@/public/placeholder/366/about-us/about-us-mobile.jpg';
import BannerAboutUsMobileGz from '@/public/placeholder/gz/about-us/about-us-mobile.jpg';

const {
  public: { isDefaultTheme },
} = useRuntimeConfig();

const getBannerAboutUsDesktop = isDefaultTheme
  ? BannerAboutUsDesktop366
  : BannerAboutUsDesktopGz;
const getBannerAboutUsMobile = isDefaultTheme
  ? BannerAboutUsMobile366
  : BannerAboutUsMobileGz;

const getTitle = computed(() => {
  return isDefaultTheme
    ? 'О компании'
    : 'Аптеки ГОРЗДРАВ сделали здоровье доступным';
});

const { b } = useStyle('about-us');
</script>

<style scoped lang="scss">
$block: 'about-us';

.#{$block} {
  &__title {
    @include fontH1;
  }
  &__banner-section {
    &-image {
      width: 100%;
    }
  }
}

.#{$block}--theme--366 {
  padding: 0 15px;

  @include tablet {
    padding: 20px;
  }

  @include small-desktop {
    padding: 20px 30px;
  }
  .#{$block} {
    &__subtitle {
      @include fontH1Mobile366;
      padding-bottom: 5px;
    }

    &__title {
      line-height: 36px;
      margin-bottom: 28px;
    }
  }
}

.#{$block}--theme--gz {
  @include small-desktop {
    padding: 20px 24px;
    border: 1px solid color(grey-whisper);
  }

  .#{$block} {
    &__title {
      margin-bottom: 15px;
      line-height: 30px;

      @include tablet {
        @include fontMedH2(30px);
      }

      @include small-desktop {
        margin-bottom: 20px;
      }

      @include desktop {
        @include fontMed34;
      }
    }
  }
}
</style>
