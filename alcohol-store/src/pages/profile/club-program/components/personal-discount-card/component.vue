<template>
  <div :class="b()">
    <div :class="b('info-block')">
      <p :class="b('description')">Ваша персональная скидка</p>
      <p :class="b('percent')">3%</p>
      <p :class="b('price')">
        Сумма выкупа <span :class="b('bold')">15 465 ₽</span>
      </p>
      <ButtonLink
        :class="b('button')"
        name="О программе лояльности"
        :icon-position="IconPositions.Right"
        icon="arrowRight"
      />
    </div>
    <div :class="b('image-block')">
      <img :class="b('image')" :src="ClubProgramImage" alt="image" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { IconPositions } from '~/shared/ui/ui-button/button-link/model';
import { ButtonLink } from '~/shared/ui/ui-button/button-link';
import ClubProgramImage from '~/assets/images/club-program.png';
import { useStyle } from '~/shared/lib/style';

const { b } = useStyle('personal-discount-card');
</script>

<style scoped lang="scss">
$block: 'personal-discount-card';

.#{$block} {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px;
  border-radius: 16px;
  background-color: color(light-grey);

  @include small-desktop {
    max-width: 465px;
    height: 193px;
    padding: 24px;
  }

  &__description {
    color: color(dark-violet);
    font-size: 16px;
    font-weight: 500;
    line-height: 140%;

    @include small-desktop {
      letter-spacing: 0.16px;
    }
  }

  &__percent {
    margin-top: 6px;
    color: color(dark-violet);
    font-size: 24px;
    font-weight: 700;
    line-height: 120%;

    @include small-desktop {
      margin-top: 4px;
      font-size: 36px;
      line-height: 130%;
    }
  }

  &__price {
    margin-top: 12px;
    color: color(dark-grey);
    font-size: 14px;
    font-weight: 500;
    line-height: 130%;
  }

  &__bold {
    color: color(dark-violet);
    font-size: 14px;
    font-weight: 600;
    line-height: 130%;
  }

  &__button {
    margin-top: 16px;
    @include small-desktop {
      margin-top: 20px;
    }
  }

  &__image {
    max-width: 89px;
    height: 123px;

    @include small-desktop {
      max-width: 158px;
      height: 170px;
    }
  }
}
</style>
