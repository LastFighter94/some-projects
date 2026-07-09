<template>
  <div :class="b()">
    <div
      v-for="(product, index) in products"
      :key="index"
      :class="b(`box box${index + 1}`)"
    >
      <ProductCardGrid :product="product" :index="index" />
    </div>

    <div v-if="hasBoxes" :class="b(`box box-custom`)">
      <div class="box-custom-content">
        <h3>Скидки до –50% на летнее вино</h3>
        <span> Легкие цветочные и фруктовые мотивы по специальным ценам </span>
      </div>
    </div>
    <div v-if="hasBoxes" :class="b(`box box-custom-two`)">
      <div class="box-custom-content">
        <h3>Скидки до –50% на летнее вино</h3>
        <span> Легкие цветочные и фруктовые мотивы по специальным ценам </span>
      </div>
    </div>
    <div v-if="hasBoxes" :class="b(`box box-custom-three`)">
      <h4>Приготовьте коктейли</h4>
      <div :class="b('cocktails-block')">
        <div>
          <img :src="coctailsOne" alt="coctailsOne" />
          <p>Золотой палец</p>
          <span>></span>
        </div>
        <div>
          <img :src="coctailsTwo" alt="coctailsTwo" />
          <p>By-By</p>
          <span>></span>
        </div>
        <div>
          <img :src="coctailsOne" alt="coctailsOne" />
          <p>Клубничный тини</p>
          <span>></span>
        </div>
        <div>
          <img :src="coctailsTwo" alt="coctailsTwo" />
          <p>Леденец</p>
          <span>></span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style';
import { ProductCardGrid } from '~/features//product-card-grid';
import coctailsOne from '@/assets/images/categories/coctails-block-img-one.png';
import coctailsTwo from '@/assets/images/categories/coctails-block-img-two.png';
import type { ProductFromList } from '~/entities/product/model/server-model.ts';

const { b } = useStyle('products-category-grid');

withDefaults(
  defineProps<{
    products?: ProductFromList[];
    hasBoxes?: boolean;
  }>(),
  {
    hasBoxes: false,
    products: undefined,
  },
);
</script>

<style scoped lang="scss">
$block: 'products-category-grid';

.#{$block} {
  font-family: Manrope, serif;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  grid-gap: 10px;

  @include over-desktop {
    grid-template-columns: repeat(3, 1fr);
  }

  &__box {
    display: grid;
  }

  &__cocktails-block {
    display: flex;
    flex-direction: column;
    width: 100%;
    gap: 6px;

    @include over-desktop {
      flex-direction: row;
      gap: 12px;
    }

    > div {
      border-radius: 12px;
      background-color: color('white');
      width: 100%;
      height: 50px;
      display: flex;
      gap: 16px;
      align-items: center;
      font-size: 14px;
      font-style: normal;
      font-weight: 600;
      line-height: 130%; /* 18.2px */

      > img {
        height: 100%;
      }

      @include over-desktop {
        height: 70px;
        font-size: 16px;
        justify-content: space-around;
      }

      > p {
        width: 100%;
      }

      > span {
        display: flex;
        width: 100%;
        justify-content: end;
        padding-right: 10px;
        font-size: 20px;

        @include over-desktop {
          display: none;
        }
      }
    }
  }
}

@for $i from 1 through 100 {
  .box#{$i} {
    order: $i;
  }
}

// // //
// custom boxes - to display in special order after rendered products
// // //

.box-custom,
.box-custom-two {
  background-color: color('ghost-lavender');
  grid-column: 1 / span 2;
  background-repeat: no-repeat;
  display: flex;
  flex-direction: row;
  justify-content: end;
  padding: 12px;
  border-radius: 16px;
  background-size: 35%;

  @include over-desktop {
    margin: 20px;
    padding: 32px;
    grid-column: auto;
    flex-direction: column;
    background-size: auto;
  }
}

.box-custom {
  background-position: left 0;

  @include over-desktop {
    background-position:
      right 0,
      bottom right;
  }
}

.box-custom-two {
  background-position:
    right 0,
    bottom left;
  justify-content: start;

  @include over-desktop {
    background-position:
      right 0,
      bottom right;
    justify-content: end;
  }
}

.box-custom-content {
  display: flex;
  flex-direction: column;
  gap: 16px;
  max-width: 200px;

  @include over-desktop {
    max-width: 250px;
  }

  > h3 {
    font-size: 16px;
    font-style: normal;
    font-weight: 600;
    line-height: 120%; /* 28.8px */
    color: color('text-pr');

    @include over-desktop {
      font-size: 24px;
      font-weight: 700;
    }
  }

  > span {
    font-size: 14px;
    font-style: normal;
    font-weight: 500;
    line-height: 140%; /* 19.6px */
    letter-spacing: 0.16px;
    color: color('dark-grey');

    @include over-desktop {
      font-size: 16px;
    }
  }
}

.box-custom {
  order: 8;
  background-image: url('@/assets/images/categories/image-one-mobile.svg');

  @include over-desktop {
    background-image:
      url('@/assets/images/categories/image-one.png'),
      url('@/assets/images/categories/group.svg');
  }
}

.box-custom-two {
  order: 20;
  background-image:
    url('@/assets/images/categories/image-two-mobile.svg'),
    url('@/assets/images/categories/group-mobile.svg');

  @include over-desktop {
    background-image:
      url('@/assets/images/categories/image-two.png'),
      url('@/assets/images/categories/group.svg');
  }
}

.box-custom-three {
  border-radius: 16px;
  display: flex;
  flex-direction: column;
  order: 28;
  grid-column: 1 / span 2;
  background-color: color('ghost-lavender');
  gap: 14px;
  padding: 20px;

  @include over-desktop {
    padding: 20px 24px;
    align-items: flex-start;
    gap: 20px;
    margin: 20px;
    grid-column: 1 / span 3;
  }

  > h4 {
    color: color('text-pr');
    font-size: 16px;
    font-style: normal;
    font-weight: 600;
    line-height: 120%; /* 19.2px */

    @include over-desktop {
      font-size: 20px;
      line-height: 130%; /* 26px */
    }
  }
}
</style>
