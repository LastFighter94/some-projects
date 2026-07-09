<template>
  <div :class="b()">
    <div
      v-for="item in aboutUsBenefitsData"
      :key="item.id"
      :class="b('wrapper')"
    >
      <img :class="b('image')" :src="item.imageUrl" alt="image" />

      <div :class="b('info-block')">
        <p :class="b('title')">{{ item.title }}</p>
        <p :class="b('text')">{{ item.text }}</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { aboutUsBenefitsData } from '~/pages/about-us/components/benefits/model';
import { useStyle } from '~/shared/lib/style';

const { b } = useStyle('about-us-benefits');
</script>

<style scoped lang="scss">
$block: 'about-us-benefits';

.#{$block} {
  margin-top: 40px;
  background-color: color(light-grey);
  border-radius: 12px;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 14px;

  @include small-desktop {
    background-color: unset;
    padding: unset;
    flex-direction: row;
    gap: 12px;
  }

  &__wrapper {
    display: flex;
    gap: 12px;

    @include small-desktop {
      max-width: 331px;
      flex-direction: column;
      gap: 16px;
      padding: 24px;
      border-radius: 16px;
      background-color: color(light-grey);
    }
  }

  &__image {
    width: 32px;
    height: 32px;

    @include small-desktop {
      width: 50px;
      height: 50px;
    }
  }

  &__info-block {
    display: flex;
    flex-direction: column;
    gap: 4px;

    @include small-desktop {
      gap: 6px;
    }
  }

  &__title {
    color: color(dark-violet);
    font-size: 14px;
    font-weight: 600;
    line-height: 130%;

    @include small-desktop {
      font-size: 18px;
      line-height: 140%;
    }
  }

  &__text {
    color: color(dark-grey);
    font-size: 14px;
    font-weight: 500;
    line-height: 140%;

    @include small-desktop {
      font-size: 16px;
      font-weight: 500;
      letter-spacing: 0.16px;
    }
  }
}
</style>
