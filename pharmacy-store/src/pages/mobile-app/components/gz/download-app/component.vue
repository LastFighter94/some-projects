<template>
  <div :class="b()">
    <div :class="b('download')">
      <div :class="b('socials')">
        <p :class="b('title-mobile')">
          Приложение Горздрав еще удобнее и выгоднее
        </p>
        <p :class="b('title-desktop')">Аптеки Горздрав в вашем телефоне</p>
        <div :class="b('social-apps-mobile')">
          <a
            v-for="(app, index) in socialApplications()"
            :key="index"
            :href="app.link"
            target="_blank"
            rel="noopener noreferrer"
          >
            <div
              :class="b('apps-image')"
              :style="{ backgroundImage: `url(${app.imageMobile})` }"
            />
          </a>
        </div>

        <div :class="b('social-apps-desktop')">
          <a
            v-for="(app, index) in socialApplications()"
            :key="index"
            :href="app.link"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              :src="app.imageDesktop"
              :class="b('apps-image-desktop')"
              alt=""
            />
          </a>
        </div>
      </div>

      <div :class="b('qr-block')">
        <div :class="b('qr-content')">
          <img :src="QrGZ" alt="" :class="b('qr-img')" />
          <p>Наведите камеру и скачайте бесплатное приложение Горздрав</p>
        </div>
      </div>

      <div :class="b('phone-img')" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '@/shared/lib/style';
import QrGZ from '@/public/footer/gz/gz-app-qr-footer.jpg';
import { socialApplications } from '@/pages/mobile-app/components/gz/download-app/model';

const { b } = useStyle('download-app');
</script>

<style scoped lang="scss">
$block: 'download-app';

.#{$block} {
  width: 100%;
  margin-bottom: 30px;

  @include tablet {
    margin-top: 63px;
  }

  &__download {
    position: relative;
    background-size: cover;
    background-position: center;
    height: 328px;
    border-radius: 0 0 20px 20px;
    display: flex;
    justify-content: center;
    align-items: center;
    background-image: url('/mobile-app/gz/mobile-app-background-mb-gz.svg');

    @include tablet {
      border-radius: 20px;
      background-image: url('/mobile-app/gz/mobile-app-background.svg');
      padding: 42px 79px;
      justify-content: unset;
      align-items: unset;
      height: 355px;
    }
  }

  &__title-mobile {
    @include fontBoldH4;
    color: color(white-light);
    margin-bottom: 33px;
    text-align: center;

    @include tablet {
      display: none;
    }
  }

  &__title-desktop {
    display: none;

    @include tablet {
      display: block;
      color: color(white-light);
      @include fontH1;
    }
  }

  &__social-apps-mobile {
    display: flex;
    flex-direction: column;
    gap: 10px;

    @include tablet {
      display: none;
    }
  }

  &__social-apps-desktop {
    display: none;

    @include tablet {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 10px;
    }
  }

  &__apps-image-desktop {
    width: 120px;
  }

  &__apps-image {
    width: 184px;
    height: 40px;
    background-size: cover;
    background-position: center;
    border-radius: 8px;

    @include tablet {
    }
  }

  &__socials {
    max-width: 240px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;

    @include tablet {
      justify-content: flex-start;
      max-width: 318px;
      align-items: flex-start;
      gap: 10px;
    }
  }

  &__qr-block {
    display: none;

    @include tablet {
      @include fontCapture(20px);
      display: block;
      width: 297px;
      height: 120px;
      background-color: color(white-light);
      border-radius: 12px;
      box-shadow: 0 14px 25px rgba(0, 0, 0, 0.16);
      position: absolute;
      left: 79px;
      bottom: -20px;
    }
  }

  &__qr-img {
    width: 79px;
    height: 79px;
  }

  &__qr-content {
    padding: 20px;
    display: flex;
    align-items: center;
    gap: 20px;
  }

  &__phone-img {
    display: none;

    @include tablet {
      display: block;
      position: absolute;
      top: 70px;
      right: 50px;
      width: 300px;
      height: 234px;
      background-size: cover;
      background-image: url('/mobile-app/gz/iphone.svg');
    }

    @include desktop {
      width: 580px;
      height: 450px;
      top: -13px;
    }
  }
}
</style>
