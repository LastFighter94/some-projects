<template>
  <div :class="b()">
    <h3 :class="b('title')">Оставьте отзыв</h3>
    <ProfileCardSlides :id="2">
      <template #content>
        <ProductCardSmall :image="CardImage">
          <template #content>
            <p :class="b('order-name')">Вино белое сухое</p>
            <p :class="b('info')">
              «Portobello Inzolia-Pinot Grigio», 2020, 0.75 л
            </p>

            <StarsFill
              :class="b('stars')"
              :rating="averageRating"
              :icon-size="'20'"
            />
          </template>
        </ProductCardSmall>
      </template>
    </ProfileCardSlides>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import { useStyle } from '~/shared/lib/style';
import { ProfileCardSlides } from '~/pages/profile/components/card-slider';
import { ProductCardSmall } from '~/features/product-card-small';
import { StarsFill } from '~/features/starsFill';
import CardImage from '~/assets/images/champagne.png';

const averageRating = ref(4.5);

const { b } = useStyle('profile-give-feedback');
</script>

<style scoped lang="scss">
$block: 'profile-give-feedback';

.#{$block} {
  margin: 28px;

  @include small-desktop {
    margin: 32px 32px 0 32px;
  }

  &__title {
    color: color(text-pr);
    font-size: 22px;
    font-weight: 700;
    line-height: 120%;
    margin-bottom: 24px;

    @include small-desktop {
      font-size: 24px;
      margin-bottom: 28px;
    }
  }

  &__order-name {
    color: color(dark-violet);
    font-size: 14px;
    font-weight: 600;
    line-height: 130%;
  }

  &__info {
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 1;
    align-self: stretch;
    overflow: hidden;
    color: color(dark-violet);
    text-overflow: ellipsis;
    font-size: 14px;
    font-weight: 600;
    line-height: 130%;
  }

  &__stars {
    margin-top: 35px;
  }
}
</style>
