<template>
  <div :class="b(true)">
    <div v-if="isGzTheme" :class="b('overview')">
      <div :class="b('favorite')">
        <FavoriteButton :url="url" :data-for-analytics="dataForAnalytics" />
        <p>В избранное</p>
      </div>
    </div>
    <div :class="b('detail')">
      <div :class="b('detail-desc')">
        <p :class="b('detail-desc-text')">{{ title }}</p>
      </div>
      <FavoriteButton
        v-if="isGzTheme"
        :url="url"
        :data-for-analytics="dataForAnalytics"
        :class="b('favorite-btn')"
      />
    </div>
    <div :class="b('chips')">
      <ProductChip v-for="chip in chips" :key="chip.code" :data="chip" />
    </div>
    <ProductDisplaySlider
      :slides="slides"
      :url="url"
      :data-for-analytics="dataForAnalytics"
      :product-id="productId"
      :ext-id="extId"
      :important-product-id="importantProductId"
      @selected-slide="onSelectedSlide"
    />
  </div>
</template>

<script setup lang="ts">
import { PropType } from 'vue';
import { useRuntimeConfig } from 'nuxt/app';
import {
  ProductDisplaySlider,
  ProductDisplaySliderEventNames,
  ProductDisplaySliderEvents,
} from '../display-slider';
import { useStyle } from '@/shared/lib/style';
import { FavoriteButton } from '@/features/product/favorite-button';
import { IconName, UiIcon } from '@/shared/ui/icon';
import { ProductChip } from '@/features/product/chip';
import 'swiper/css';
import 'swiper/css/pagination';
import { FileDto, LabelDto } from '@/entities/product';
import { GtmEventForCart } from '@/features/analytics/gtm';

const {
  public: { isGzTheme },
} = useRuntimeConfig();
defineProps({
  slides: {
    type: Array as PropType<FileDto[]>,
    default: () => [],
  },
  title: {
    type: String,
    default: '',
  },
  extId: {
    type: String,
    default: '',
  },
  url: {
    type: String,
    default: '',
  },
  chips: {
    type: Array as PropType<LabelDto[]>,
    default: () => [],
  },
  productArticle: {
    type: String,
    default: '',
  },
  dataForAnalytics: {
    type: Object as PropType<GtmEventForCart | null>,
    default: () => null,
  },
  productId: {
    type: String,
    default: '',
  },
  importantProductId: {
    type: String,
    default: '',
  },
});
const emit = defineEmits<ProductDisplaySliderEvents>();

function onSelectedSlide(index: number) {
  emit(ProductDisplaySliderEventNames.SELECTED_SLIDE, index);
}

const { b } = useStyle('product-display');
</script>

<style scoped lang="scss">
$block: product-display;

.#{$block} {
  &__overview {
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  &__favorite {
    display: flex;
    align-items: center;
    font-size: 14px;
    font-weight: 400;
    line-height: 20px;
    color: color(grey-nobel);
    @include small-tablet {
      display: none;
    }
  }

  &__overview-code {
    @include fontCapture;
    color: color(grey-nobel);
  }

  &__vendor-code {
    display: none;

    @include small-desktop {
      display: block;
      color: color(grey-nobel);
    }
  }

  &__detail {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: 12px;
    @include small-desktop {
      display: none;
    }
  }

  &__detail-icon {
    color: color(grey-nobel);
    cursor: pointer;
  }

  &__chips {
    display: flex;
    gap: 4px;
    margin-top: 16px;
    margin-bottom: 12px;
    flex-wrap: wrap;
  }

  &__image {
    width: 72px;
    height: 72px;
    cursor: pointer;
  }

  &__favorite-btn {
    display: none;

    @include small-tablet {
      display: block;
    }
  }
}

.#{$block}--theme--366 {
  padding: 4px 16px;
  width: 100%;

  @include small-tablet {
    border: none;
    padding: 0;
  }

  @include small-desktop {
    max-width: 220px;
  }

  @include desktop {
    max-width: 262px;
  }

  @include over-desktop {
    max-width: 342px;
  }

  .#{$block} {
    &__detail-desc-text {
      font-size: 20px;
      font-weight: 700;
      line-height: 28px;
      padding-right: 38px;
    }

    &__chips {
      display: flex;
      gap: 4px;
      margin: 8px 0;

      @include small-tablet {
        margin: 0 0 8px 0;
      }
    }
  }
}

.#{$block}--theme--gz {
  @include small-desktop {
    max-width: 220px;
  }

  @include desktop {
    max-width: 262px;
  }

  @include over-desktop {
    max-width: 342px;
  }

  .#{$block} {
    padding: 4px 16px;
    @include small-tablet {
      border: none;
      padding: 20px 16px 26px 16px;
    }

    &__detail {
      padding: 0 16px;
      @include tablet {
        padding: 0;
      }
    }

    &__overview {
      padding: 0 16px;
      @include tablet {
        padding: 0;
      }
    }

    &__chips {
      padding: 0 16px;
      margin-top: 12px;
      @include tablet {
        padding: 0;
      }
    }

    &__detail-desc-text {
      font-size: 18px;
      font-weight: 500;
      line-height: 24px;
    }
  }
}
</style>
