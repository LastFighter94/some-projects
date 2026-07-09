<template>
  <div :class="b()">
    <img :class="b('image')" :src="MainImage" alt="image" />
    <div :class="b('info-block')">
      <div :class="b('heading')">
        <p :class="b('title')">Наша команда</p>
        <p :class="b('text')">
          Эксперты, которые заботятся о том, чтобы каждый ваш выбор стал
          настоящим удовольствием. Мы объединяем знания, опыт и страсть, чтобы
          предложить лучший ассортимент алкогольных напитков и высокий уровень
          сервиса.
        </p>
      </div>
      <div :class="b('stats')">
        <div :class="b('stats-top')">
          <div :class="b('stat')">
            <p :class="b('text-purple')">2 000 сотрудников</p>
            <p :class="b('text-grey')">Которые любят свое дело</p>
          </div>
          <div :class="b('stat')">
            <p :class="b('text-purple')">12 подразделений</p>
            <p :class="b('text-grey')">Задействованы в компании</p>
          </div>
        </div>
        <div :class="b('stats-bottom')">
          Присоединиться к команде
          <SvgIcon :class="b('arrow-icon')" name="arrowUpRight" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import MainImage from '~/assets/images/about-us/our-team-person.png';
import { SvgIcon } from '~/shared/ui/svg';
import { useStyle } from '~/shared/lib/style';

const { b } = useStyle('about-us-our-team');
</script>

<style scoped lang="scss">
$block: 'about-us-our-team';

.#{$block} {
  width: 100%;
  margin-top: 40px;
  display: flex;
  flex-direction: column;
  gap: 24px;

  @include small-desktop {
    margin-top: 80px;
    flex-direction: row;
    justify-content: space-between;
    gap: unset;
  }

  &__image {
    width: 100%;
    height: auto;
    border-radius: 16px;
    object-fit: cover;

    @include small-desktop {
      max-width: 668px;
      height: 340px;
    }
  }

  &__info-block {
    @include small-desktop {
      max-width: 654px;
      height: 340px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }
  }

  &__title {
    color: color(dark-violet);
    font-size: 24px;
    font-weight: 700;
    line-height: 120%;

    @include small-desktop {
      font-size: 36px;
      line-height: 130%;
    }
  }

  &__text {
    margin-top: 16px;
    color: color(dark-grey);
    font-size: 14px;
    font-weight: 500;
    line-height: 140%;

    @include small-desktop {
      font-size: 16px;
      letter-spacing: 0.16px;
    }
  }

  &__stats {
    margin-top: 16px;

    @include small-desktop {
      margin-top: unset;
    }
    &-top {
      display: flex;
      flex-direction: column;
      gap: 8px;

      @include small-desktop {
        flex-direction: row;
        justify-content: space-between;
        gap: 12px;
      }
    }
  }

  &__stat {
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 16px;
    background-color: color(light-grey);
    border-radius: 12px;
    width: 100%;

    @include small-desktop {
      padding: 20px 24px;
      border-radius: 16px;
      max-width: 316px;
      gap: 8px;
    }
  }

  &__text-purple {
    color: color(amethyst-purple);
    font-size: 18px;
    font-weight: 600;
    line-height: 120%;

    @include small-desktop {
      line-height: 140%;
    }
  }

  &__text-grey {
    color: color(dark-grey);
    font-size: 14px;
    font-weight: 500;
    line-height: 140%;

    @include small-desktop {
      font-size: 16px;
      letter-spacing: 0.16px;
    }
  }

  &__stats-bottom {
    margin-top: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 13px 16px;
    background-color: color(light-grey);
    border-radius: 70px;
    color: color(amethyst-purple);
    font-size: 14px;
    font-weight: 600;
    line-height: 130%;
    cursor: pointer;

    @include small-desktop {
      font-size: 16px;
      line-height: 140%;
    }
  }

  &__arrow-icon {
    margin-left: 8px;
  }
}
</style>
