<template>
  <div :class="b()">
    <div :class="b('background-rounded')" />

    <div :class="b('content')">
      <div :class="b('description')">
        <p :class="b('title')">Установите мобильное приложение 36,6</p>

        <div :class="b('apps')">
          <a
            v-for="(app, index) in socialApplications"
            :key="index"
            :href="app.link"
            rel="noopener noreferrer"
            target="_blank"
          >
            <img :src="app.img" alt="" :class="b('app-image')" />
          </a>
        </div>

        <div :class="b('qr-block')">
          <img :src="Qr366" alt="" :class="b('qr-image')" />
          <p :class="b('qr-text')">
            Наведите камеру на QR-код, чтобы скачать приложение
          </p>
        </div>
      </div>

      <div :class="b('phone-img-block')">
        <div :class="b('phone-img')" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '@/shared/lib/style';
import Qr366 from '@/public/footer/366/366-app-qr-footer.jpg';
import { socialApplications } from '@/pages/mobile-app/components/366/install-app/model.ts';

const { b } = useStyle('install-app');
</script>

<style scoped lang="scss">
$block: 'install-app';

.#{$block} {
  min-height: 385px;

  &__background-rounded {
    position: absolute;
    z-index: -1;
    width: 1369.2px;
    height: 1377.98px;
    left: -632px;
    top: -1058px;
    background: #4762b2;
    border-radius: 740px;
    transform: rotate(35.17deg);

    @include tablet {
      left: -200px;
      top: -800px;
    }
  }

  &__content {
    display: flex;

    @include small-desktop {
      justify-content: flex-end;
    }
  }

  &__title {
    @include fontBoldH4;
    color: color(white-light);
    margin-bottom: 20px;

    @include tablet {
      @include fontH1;
    }
  }

  &__description {
    padding: 38px 26px;
    max-width: 256px;

    @include tablet {
      padding: 0;
      margin: 85px 0 0 100px;
      max-width: 423px;
      width: 100%;
    }

    @include desktop {
      width: 50% !important;
    }
  }

  &__apps {
    display: flex;
    flex-direction: column;
    gap: 10px;

    @include tablet {
      display: grid;
      grid-template-columns: repeat(2, 120px);
      margin-bottom: 40px;
    }
  }

  &__app-image {
    max-width: 134px;
    height: 40px;

    @include hover {
      opacity: 0.7;
    }
  }

  &__phone-img-block {
    @include tablet {
      width: 50%;
    }
  }

  &__phone-img {
    background-image: url('/mobile-app/366/iphone-mob-366.png');
    background-repeat: no-repeat;
    width: 251px;
    height: 250px;
    background-size: contain;
    position: absolute;
    top: 94px;
    left: 53%;

    @include small-tablet {
      left: 47%;
    }

    @include tablet {
      position: relative;
      width: 100%;
      height: 565px;
      background-position: center;
      top: 37px;
      left: 0;
    }
  }

  &__qr-block {
    display: none;

    @include tablet {
      display: flex;
      align-items: center;
      gap: 20px;
      padding: 10px 20px;
      max-width: 300px;
      width: 100%;
      height: 120px;
      background-color: color(white-light);
      box-shadow: 0 14px 25px rgba(0, 0, 0, 0.16);
      border-radius: 12px;
    }
  }

  &__qr-image {
    width: 100px;
    height: 100px;
  }

  &__qr-text {
    @include fontCapture(20px);
  }
}
</style>
