<template>
  <div :class="b()">
    <UiContainer>
      <div :class="b('content')">
        <div :class="b('description-block')">
          <p :class="b('title')">Преимущества приложения</p>

          <div :class="b('description')">
            <p>Скачать приложение на телефон можно совершенно бесплатно!</p>
            <p>Горздрав в вашем мобильном – это:</p>

            <ul :class="b('list')">
              <li>Оформление заказа в пару кликов</li>
              <li>Удобный поиск и каталог</li>
              <li>Поиск по товарам со скидками</li>
              <li>Пуш-уведомления с выгодными акциями и предложениями</li>
              <li>Напоминания о приёме лекарств</li>
            </ul>
          </div>

          <div :class="b('hub-background')" />
        </div>

        <div :class="b('mobile-image-block')">
          <div :class="b('iphone-img')" />
        </div>
      </div>
    </UiContainer>
  </div>
</template>

<script setup lang="ts">
import { UiContainer } from '@/shared/ui/blocks/container';
import { useStyle } from '@/shared/lib/style';

const { b } = useStyle('app-advantages');
</script>

<style scoped lang="scss">
$block: 'app-advantages';

.#{$block} {
  position: relative;

  @include tablet {
    margin-top: 100px;
    margin-bottom: 80px;
  }

  @include desktop {
    margin-bottom: 0;
  }

  &__hub-background {
    position: absolute;
    left: -282px;
    top: 51px;

    @include tablet {
      left: -100px;
    }
  }

  &__content {
    padding: 0 16px;

    @include tablet {
      padding: 0;
      display: flex;
      justify-content: center;
      align-items: center;
    }

    @include small-desktop {
      gap: 50px;
    }
  }

  &__title {
    @include fontMedH3Little;
    margin-bottom: 20px;
  }

  &__description-block {
    position: relative;
    max-width: 436px;

    @include tablet {
    }

    @include desktop {
      max-width: none;
      margin-left: 135px;
    }
  }

  &__description {
    @include fontRegular;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  &__list {
    padding-left: 20px;

    & li {
      list-style-type: none;
      display: flex;
      align-items: center;
      gap: 7px;

      &::before {
        content: '';
        display: block;
        width: 3px;
        height: 3px;
        background: color(mine-shaft);
        border-radius: 50%;
      }
    }
  }

  &__iphone-img {
    width: 320px;
    height: 330px;
    background-image: url('/mobile-app/gz/Iphone-with-icons-mb.svg');
    background-repeat: no-repeat;
    background-size: cover;

    @include tablet {
      width: 300px;
      height: 390px;
      background-size: unset;
    }

    @include desktop {
      width: 500px;
      height: 520px;
      background-size: cover;
    }
  }

  &__mobile-image-block {
    display: flex;
    justify-content: center;
  }

  &__hub-background {
    position: absolute;
    top: 51px;
    left: -282px;
    width: 505px;
    height: 440px;
    background-image: url('/mobile-app/gz/hub-gz-background.svg');
    background-repeat: no-repeat;

    @include tablet {
      left: -237px;
      top: -89px;
    }
  }
}
</style>
