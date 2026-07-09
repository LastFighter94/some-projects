<template>
  <NuxtLink :to="stock.link" :class="b(true)">
    <div :class="b('head')">
      <AdBlock :picture="stock" @click.prevent />

      <!--  HomeAd -->
      <MediaImage
        :file="stock.img"
        :size="ProductImageSizes.L"
        :class="b('stocks-image')"
      />
    </div>
    <div :class="b('stock-description')">
      <!--      <p :class="b('duration')">date</p>-->
      <p :class="b('stocks-text')">{{ stock.title }}</p>
    </div>
  </NuxtLink>
</template>

<script setup lang="ts">
import { PropType } from 'vue';
// import { HomeAd } from '@/pages/home/components/ad';
import { useStyle } from '@/shared/lib/style';
import { PromotionItemData } from '@/entities/promotion';
import { MediaImage } from '@/features/media/image';
import { ProductImageSizes } from '@/features/product/card/shared/image';
import { AdBlock } from '@/features/banner/ad';

defineProps({
  stock: {
    type: Object as PropType<PromotionItemData>,
    default: () => {},
  },
});

const { b } = useStyle('home-stocks-card');
</script>

<style scoped lang="scss">
$block: 'home-stocks-card';

.#{$block} {
  display: flex;
  flex-direction: column;
  gap: 12px;
  text-decoration: none;
  color: color(mine-shaft);

  @include hover {
    color: color(primary);
  }

  .#{$block} {
    &__head {
      position: relative;
    }

    &__stocks-image {
      border-radius: 12px;
      width: 100%;

      @include over-desktop {
        width: 322px;
        height: 322px;
      }
    }

    &__stocks-text {
      font-size: 14px;
      font-style: normal;
      font-weight: 400;
      line-height: 20px;

      @include small-desktop {
        font-size: 16px;
        line-height: 24px;
      }
    }

    &__stock-description {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    &__duration {
      display: none;

      @include tablet {
        display: block;
        font-size: 16px;
        font-weight: 400;
        line-height: 24px;
        color: color(grey-dim);
      }
    }
  }
}
</style>
