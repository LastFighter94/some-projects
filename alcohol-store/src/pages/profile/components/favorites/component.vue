<template>
  <div :class="b()">
    <div :class="b('head')">
      <h4 :class="b('head-title')">Избранное</h4>
      <NuxtLink :class="b('link')" to="/">
        <p :class="b('link-text')">Смотреть все</p>
        <SvgIcon
          width="16px"
          height="16px"
          name="arrowRight"
          :class="b('arrow-right')"
        />
      </NuxtLink>
    </div>
    <div :class="b('body')">
      <div v-if="haveFavorites" :class="b('favorites')">
        <AlcoholGallery
          name="На день рождения"
          :products="birthdayProducts"
          :max-visible-products-count="6"
        />

        <AlcoholGallery
          :class="b('holiday-products')"
          name="На праздник"
          :products="holidayProducts"
          :max-visible-products-count="6"
        />
      </div>
      <template v-else>
        <p :class="b('no-favorites-text')">
          Понравился товар? Нажмите
          <SvgIcon :class="b('heart')" name="heartOutlined" />и добавьте его
        </p>
        <p :class="b('no-favorites-text')">в избранное, чтобы не потерять</p>
      </template>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import { useStyle } from '~/shared/lib/style';
import { SvgIcon } from '~/shared/ui/svg';
import { AlcoholGallery } from '~/features/alcohol-gallery';
import image from '~/assets/images/champagne.png';

const haveFavorites = ref(true);

const birthdayProducts = [
  { id: 0, imageUrl: image },
  { id: 1, imageUrl: image },
  { id: 2, imageUrl: image },
];

const holidayProducts = [
  { id: 0, imageUrl: image },
  { id: 1, imageUrl: image },
  { id: 2, imageUrl: image },
  { id: 3, imageUrl: image },
  { id: 4, imageUrl: image },
  { id: 5, imageUrl: image },
  { id: 6, imageUrl: image },
  { id: 7, imageUrl: image },
  { id: 8, imageUrl: image },
  { id: 9, imageUrl: image },
];

const { b } = useStyle('profile-favorites');
</script>

<style scoped lang="scss">
$block: 'profile-favorites';

.#{$block} {
  padding: 24px;
  border-radius: 16px;
  background: color(light-grey);
  display: none;

  @include small-desktop {
    display: block;
  }

  &__head {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  &__head-title {
    color: color(text-pr);
    font-size: 20px;
    font-weight: 600;
    line-height: 130%;
  }

  &__link {
    display: flex;
    align-items: center;
    gap: 4px;
    text-decoration: none;
  }

  &__link-text {
    color: color(amethyst-purple);
    font-weight: 600;
    line-height: 140%;
  }

  &__body {
    margin-top: 20px;
  }

  &__holiday-products {
    margin-top: 16px;
  }

  &__no-favorites-text {
    display: flex;
    align-items: center;
    color: color(dark-grey);
    font-weight: 500;
    line-height: 140%;
    letter-spacing: 0.16px;
  }

  &__heart {
    cursor: pointer;
  }
}
</style>
