<template>
  <div :class="b()" :style="position ? { order: position } : null">
    <div :class="b('header')">
      <div :class="b('title')">
        <span>{{ title }}</span>
      </div>
      <div v-if="showCount" :class="b('subtitle')">
        {{ total }}
      </div>
    </div>
    <ProductCardRow
      v-for="item in data"
      :key="item.title"
      :class="b('card')"
      v-bind="item"
      is-desktop
    >
      <template #body-footer>
        <AvailabilityPharmacy
          :product-id="item.id"
          :pickup-stores-count="item.pickupStoresCount"
          :ship-to-stores-count="item.shipToStoresCount"
          @open-map="$emit('openMap', item.id, $event)"
        />
      </template>
    </ProductCardRow>
    <NuxtLink v-if="moreLink && moreText" :to="moreLink" :class="b('more')">
      {{ moreText }}
      <UiIcon :name="iconName" :class="b('more-icon')" sizes-via-css />
    </NuxtLink>
  </div>
</template>

<script setup lang="ts">
import { computed, PropType } from 'vue';
import { RouteLocationRaw } from 'vue-router';
import { useRuntimeConfig } from 'nuxt/app';
import { ProductCardData, ProductCardRow } from '@/features/product/card';
import { useStyle } from '@/shared/lib/style.ts';
import { IconName, UiIcon } from '@/shared/ui/icon';
import declensionOfNum from '@/shared/lib/declension-of-num.ts';
import { TOTAL_PRODUCT_LOCALE } from '@/shared/config';
import AvailabilityPharmacy from '@/features/product/list/components/availability-pharmacy/component.vue';
import { ProductListMapEventType } from '@/features/product/list/model.ts';

const props = defineProps({
  title: {
    type: String,
    default: '',
  },
  position: {
    type: Number,
    default: 0,
  },
  data: {
    type: Array as PropType<ProductCardData[]>,
    default: () => [],
  },
  moreText: {
    type: String,
    default: '',
  },
  moreLink: {
    type: [Object, String, null] as PropType<RouteLocationRaw | null>,
    default: '',
  },
  showCount: {
    type: Boolean,
    default: false,
  },
});
defineEmits({
  openMap(productId: string, type: ProductListMapEventType) {
    return !!productId;
  },
});

const {
  public: { isDefaultTheme },
} = useRuntimeConfig();
const { b } = useStyle('product-row-section');
const iconName = computed<IconName>(() =>
  isDefaultTheme ? IconName.ARROW_RIGHT : IconName.ARROW_RIGHT_SMALL,
);
const total = computed<string>(() => {
  return `${props.data.length} ${declensionOfNum(props.data.length, TOTAL_PRODUCT_LOCALE)}`;
});
</script>

<style scoped lang="scss">
$block: 'product-row-section';

.#{$block} {
  position: relative;
  background-color: color(white-light);
  border-radius: 16px;

  @include small-desktop {
    padding: 40px 40px 34px;
  }

  &__header {
    padding: 0 16px 16px;

    @include small-desktop {
      padding: 0 0 32px;
      border-bottom: 1px solid color(grey-whisper);
    }
  }
  &__title {
    @include fontH2;
    word-break: break-word;
  }
  &__subtitle {
    color: color(grey-nobel);
  }
  &__card {
    padding: 24px 16px 0 24px !important;
    border-bottom: 1px solid color(grey-whisper);

    &:last-of-type {
      border-bottom: 0;
    }
  }
  &__more {
    @include fontBoldRegular;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0 16px;
    margin-top: 22px;
    color: color(primary);
    text-decoration: none;
    transition: 0.3s ease;

    @include hover {
      color: color(secondary);
    }
  }
  &__more-icon {
    min-width: 16px;
    width: 16px;
    height: 34px;
    margin-left: 8px;
  }
}
</style>
