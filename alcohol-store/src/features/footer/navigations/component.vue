<template>
  <div :class="b(true)">
    <div
      v-for="footerDataItem in footerData"
      :key="footerDataItem.title"
      :class="b('section')"
    >
      <div :class="b('header')">
        <p :class="b('label')">{{ footerDataItem.title }}</p>
      </div>
      <div :class="b('body')">
        <div
          v-for="item in footerDataItem.links"
          :key="item.text"
          :class="b('link')"
        >
          <NuxtLink :class="b('item')" :to="item.link">
            {{ item.text }}
          </NuxtLink>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style';
import { footerData } from '~/features/footer';

const { b } = useStyle('footer-navigations');
</script>

<style scoped lang="scss">
$block: 'footer-navigations';

.#{$block} {
  display: none;
  @include small-desktop {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    grid-template-rows: 1fr 1fr;
    gap: 0 73px;
  }

  &__section {
    &:nth-of-type(1) {
      grid-area: 1 / 1 / 3 / 2;
    }
    &:nth-of-type(2) {
      grid-area: 1 / 2 / 2 / 3;
    }
    &:nth-of-type(3) {
      grid-area: 2 / 2 / 3 / 3;
      margin-top: 10px;

      @include desktop {
        margin-top: 10px;
      }

      @include over-desktop {
        margin-top: -30px;
      }
    }
    &:nth-of-type(4) {
      grid-area: 1 / 3 / 2 / 4;
    }
    &:nth-of-type(5) {
      margin-top: 30px;

      grid-area: 2 / 3 / 3 / 4;
    }
  }

  &__label {
    color: color(amethyst-purple);
    font-size: 16px;
    font-weight: 600;
    line-height: 140%;
    margin-bottom: 16px;
  }

  &__item {
    color: color(dark-grey);
    font-size: 14px;
    font-weight: 500;
    line-height: 130%;
    text-decoration: none;
    transition: color 0.2s;

    &:hover {
      color: color(bluebell);
    }
  }

  &__body {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
}
</style>
