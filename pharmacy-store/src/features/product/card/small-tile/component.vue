<template>
  <div :class="b(true, { 'checkout-recommended': isCheckoutRecommended })">
    <Poster
      :chips="reactiveChips"
      :recipe="recipeChip"
      :poster="poster"
      :bonus="purchaseProps.bonus"
      :link="routeFromLink"
      :can-delete="canDelete"
      :data-for-analytics="dataForAnalytics"
      :hidden-chips="hiddenChips"
      :is-checkout-recommended="isCheckoutRecommended"
      @delete="emit('delete', $event)"
      @click-on-link="goDetailedPage"
    />
    <Body
      :is-checkout-recommended="isCheckoutRecommended"
      :link="routeFromLink"
      :title="title"
      :list="isDefaultTheme ? description : []"
      @click-on-link="goDetailedPage"
    />

    <div
      v-if="(!isDefaultTheme && !isCheckoutRecommended) || withSeparator"
      :class="b('line')"
    />
    <Footer
      :id="id"
      :is-quick-purchase-allowed="false"
      :discount-percent="price.discount.byPercent"
      :discounted-price="price.discount.byNum"
      :price="price.value"
      :price-type="price.type"
      :label="getLabel"
      :item-type="
        props.additionalProperties?.bundle
          ? OrderItemType.BUNDLE
          : OrderItemType.PRODUCT
      "
      :data-for-analytics="dataForAnalytics"
      :is-checkout-recommended="isCheckoutRecommended"
    />
  </div>
</template>

<script setup lang="ts">
import { useRuntimeConfig } from 'nuxt/app';
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import { useStyle } from '@/shared/lib/style.ts';
import { ProductCardData } from '../model.ts';
import Poster from './components/poster.vue';
import Body from './components/body.vue';
import Footer from './components/footer.vue';
import { gtmEvent } from '@/features/analytics/gtm';
import { OrderItemType } from '@/entities/checkout';
import { useProductForCard } from '../composables/use-product-for-card.ts';

const { t } = useI18n();

const {
  public: { isDefaultTheme },
} = useRuntimeConfig();

const props = defineProps<
  {
    hiddenChips?: boolean;
    isCheckoutRecommended: boolean;
    withSeparator?: boolean;
  } & ProductCardData
>();
const { reactiveChips, routeFromLink } = useProductForCard(props);

const getLabel = computed(() => {
  return isDefaultTheme ? '' : t('product.card.price');
});

const emit = defineEmits(['delete']);
const { b } = useStyle('product-card-tile');

function goDetailedPage() {
  gtmEvent.click(props);
}
</script>

<style scoped lang="scss">
$block: 'product-card-tile';

.#{$block} {
  position: relative;
  display: flex;
  flex-direction: column;
  height: 100%;

  &__line {
    height: 1px;
    background-color: color(grey-whisper);
  }

  &--checkout-recommended {
    background-color: color(white-light);
    border-radius: 4px;
    padding: 8px !important;
    min-height: 222px !important;

    @include tablet {
      padding: 16px !important;
      min-height: 245px !important;
    }
  }
}

.#{$block}--theme--366 {
  padding: 0 8px 24px;

  @include small-desktop {
    padding: 0 0 10px;
  }
}

.#{$block}--theme--gz {
  gap: 12px;
  padding: 36px 16px 24px;
}
</style>
