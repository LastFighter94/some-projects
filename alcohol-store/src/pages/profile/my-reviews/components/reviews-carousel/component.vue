<template>
  <div :class="b()">
    <ProfileCardSlides :id="2">
      <template #content>
        <ProductCardSmall :image="CardImage">
          <template #content>
            <div :class="b('wrapper')">
              <div :class="b('top')">
                <p :class="b('order-name')">Вино белое сухое</p>
                <p :class="b('info')">
                  «Portobello Inzolia-Pinot Grigio», 2020, 0.75 л
                </p>
              </div>
              <div :class="b('bottom')">
                <StarsFill :rating="averageRating" :icon-size="'20'" />
              </div>
            </div>
          </template>
        </ProductCardSmall>
      </template>
    </ProfileCardSlides>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { ProfileCardSlides } from '~/pages/profile/components/card-slider';
import { ProductCardSmall } from '~/features/product-card-small';
import { StarsFill } from '~/features/starsFill';
import CardImage from '~/assets/images/champagne.png';
import { useStyle } from '~/shared/lib/style';

const averageRating = ref(4.5);

const { b } = useStyle('reviews-carousel');
</script>

<style scoped lang="scss">
$block: 'reviews-carousel';

.#{$block} {
  &__wrapper {
    height: 100%;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }

  &__order-name,
  &__info {
    overflow: hidden;
    color: color(dark-violet);
    font-size: 14px;
    font-weight: 600;
    line-height: 130%;

    @include small-desktop {
    }
  }

  &__info {
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 1;
    align-self: stretch;
  }
}
</style>
