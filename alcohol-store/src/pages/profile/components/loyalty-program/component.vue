<template>
  <div :class="b()">
    <h3 :class="b('title')">Программа лояльности</h3>
    <div v-if="haveDiscount" :class="b('discount-block')">
      <p :class="b('discount-text')">Ваша персональная скидка</p>
      <p :class="b('discount-percent')">3%</p>
    </div>
    <p v-else :class="b('have-not-discount')">
      Совершайте покупки, чтобы увеличивать свою скидку
    </p>
    <NuxtLink :class="b('link')" to="/">
      <p :class="b('link-text')">История начислений</p>
      <SvgIcon
        width="16px"
        height="16px"
        name="arrowRight"
        :class="b('arrow-right')"
      />
    </NuxtLink>
    <img :class="b('image')" :src="Image" alt="" />
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import { useStyle } from '~/shared/lib/style';
import { SvgIcon } from '~/shared/ui/svg';
import Image from '~/assets/images/profile/loyalty-program.png';

const haveDiscount = ref(false);

const { b } = useStyle('profile-loyalty-program');
</script>

<style scoped lang="scss">
$block: 'profile-loyalty-program';

.#{$block} {
  padding: 20px;
  border-radius: 16px;
  background-color: color(light-grey);
  position: relative;

  @include small-desktop {
    padding: 24px;
  }

  &__title {
    color: color(text-pr);
    font-size: 18px;
    font-weight: 600;
    line-height: 120%;

    @include small-desktop {
      font-size: 20px;
      line-height: 130%;
    }
  }

  &__discount-block {
    margin-top: 16px;

    @include small-desktop {
      margin-top: 20px;
    }
  }

  &__discount-text {
    color: color(dark-grey);
    font-size: 14px;
    font-weight: 500;
    line-height: 130%;
  }

  &__discount-percent {
    color: color(text-pr);
    font-size: 24px;
    line-height: 120%;
    margin-top: 4px;

    @include small-desktop {
      font-size: 36px;
      font-weight: 700;
      line-height: 130%;
    }
  }

  &__have-not-discount {
    color: color(dark-grey);
    margin-top: 16px;
    font-size: 14px;
    font-weight: 500;
    line-height: 130%;
    max-width: 253px;

    @include small-desktop {
      margin-top: 20px;
      font-size: 16px;
      font-weight: 500;
      line-height: 140%;
      letter-spacing: 0.16px;
    }
  }

  &__link {
    margin-top: 16px;
    display: flex;
    align-items: center;
    gap: 4px;
    text-decoration: none;
  }

  &__link-text {
    color: color(amethyst-purple);
    font-size: 14px;
    font-weight: 600;
    line-height: 130%;

    @include small-desktop {
      color: color(amethyst-purple);
      font-size: 16px;
      font-weight: 600;
      line-height: 140%;
    }
  }

  &__image {
    position: absolute;
    right: 0;
    bottom: 0;
    width: 100px;
    height: 137px;

    @include small-desktop {
      width: 158px;
      height: 170px;
    }
  }
}
</style>
