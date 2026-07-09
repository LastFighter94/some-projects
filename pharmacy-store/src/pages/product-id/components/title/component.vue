<template>
  <div :class="b(true)">
    <h1 :class="b('text')" itemprop="name">
      {{ getPageTitle }}
    </h1>
    <div v-if="!whitoutFavorites" :class="b('icons')">
      <ImportantProductButton
        :ext-id="extId"
        :important-product-id="importantProductId"
      />
      <FavoriteButton :url="url" :data-for-analytics="dataForAnalytics" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { PropType } from 'vue';
import { useRuntimeConfig } from 'nuxt/app';
import { FavoriteButton } from '@/features/product/favorite-button';
import { ImportantProductButton } from '@/features/product/important-product-button';
import { useStyle } from '@/shared/lib/style';
import { GtmEventForCart } from '@/features/analytics/gtm';
import { useCityStore } from '@/entities/city';

const props = defineProps({
  title: {
    type: String,
    default: '',
  },
  url: {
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
  extId: {
    type: String,
    default: '',
  },
  importantProductId: {
    type: String,
    default: '',
  },
  whitoutFavorites: {
    type: Boolean,
    default: false,
  },
});

const cityStore = useCityStore();

const {
  public: { isDefaultTheme },
} = useRuntimeConfig();

const getPageTitle = computed(() => {
  return `${props.title} ${!cityStore.isDefaultRegion && isDefaultTheme ? `в ${cityStore.activeCityOrRegionDecName}` : ''}`;
});

const { b } = useStyle('product-title');
</script>

<style scoped lang="scss">
$block: product-title;

.#{$block} {
  justify-content: space-between;
  align-items: center;
  display: none;
  @include small-desktop {
    display: flex;
  }

  &__text {
    font-size: 34px;
    font-weight: 600;
    line-height: 44px;
    color: color(black-dark);
  }

  &__icons {
    display: flex;
    align-items: center;
  }

  &__icons-link {
    display: flex;
    align-items: center;
    gap: 4px;
  }

  &__icons-link-text {
    color: color(grey-dim);
    font-size: 14px;
    font-weight: 400;
    line-height: 20px;
  }

  &__icons-star {
    color: color(grey-dark-silver);
    cursor: pointer;
  }

  &__icons-link-icon {
    cursor: pointer;
    color: color(grey-nobel);
  }
}

.#{$block}--theme--gz {
  .#{$block} {
    &__text {
      @include fontMedH1Little;
      line-height: 44px;
      color: color(black-dark);
    }

    &__icons {
      column-gap: 12px;
    }
  }
}

.#{$block}--theme--366 {
  @include tablet {
    margin-bottom: 24px;
  }

  @include small-desktop {
    margin-bottom: 48px;
  }

  @include desktop {
    margin-bottom: 20px;
  }

  @include over-desktop {
    margin-bottom: 48px;
  }
  .#{$block} {
    &__text {
      color: color(mine-shaft);
      font-size: 36px;
      font-weight: 700;
      line-height: 48px;
    }

    &__icons {
      column-gap: 16px;
    }
  }
}
</style>
