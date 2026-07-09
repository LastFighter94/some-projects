<template>
  <div
    :data-original-price="price.discount.byNum || price.value"
    :class="b({ desktop: !!isDesktop, grid: isGrid }, true)"
  >
    <Poster
      :url="routeFromLink"
      :recipe="recipeChip"
      :poster="poster"
      :bonus="purchaseProps.bonus"
      :is-desktop="isDesktop"
      @click-on-link="goDetailedPage"
    />
    <Body
      :chips="reactiveChips"
      :url="routeFromLink"
      :title="title"
      :is-desktop="isDesktop"
      :without-footer="withOutFooter"
      @click-on-link="goDetailedPage"
    >
      <template v-if="description?.length" #list>
        <div :class="b('list', true)">
          <div
            v-for="item in description"
            :key="item.value"
            :class="b('item', true)"
          >
            <span :class="b('label', true)">{{ item.name }}:</span>
            <span :class="b('value', true)">
              <NuxtLink
                v-if="getLink(item)"
                :class="b('link')"
                :to="getLink(item)"
              >
                {{ item.value }}
              </NuxtLink>
              <span v-else>{{ item.value }}</span>
              <span :class="b('dot')">, </span>
            </span>
          </div>
          <div v-if="unionProduct && isDefaultTheme" :class="b('item', true)">
            <span :class="b('label', true)">
              {{ unionProduct.name }}
            </span>
          </div>
        </div>
      </template>
      <template #footer>
        <!--        <span-->
        <!--          v-if="themeGz && themeGz.deliveryType && deliveryAvailable"-->
        <!--          :class="b('footer-dark', true)"-->
        <!--        >-->
        <!--          {{ $t(themeGz.deliveryType) }}-->
        <!--        </span>-->
        <slot name="body-footer" />
      </template>
    </Body>

    <Footer
      :id="id"
      :is-quick-purchase-allowed="false"
      :discount-percent="price.discount.byPercent"
      :discounted-price="price.discount.byNum"
      :price="price.value"
      :price-type="price.type"
      :has-in-stock="price.hasInStock"
      :item-type="itemType"
      :url="url"
      :link="routeFromLink"
      :ext-id="extId"
      :label="isDefaultTheme ? '' : $t('product.card.price')"
      :is-desktop="isDesktop"
      :data-for-analytics="dataForAnalytics"
      :ai-summary="aiSummary"
      :pickup-stores-count="pickupStoresCount"
      :ship-to-stores-count="shipToStoresCount"
      :with-receipt="!!recipeChip"
      :is-grid="isGrid"
      :title="title"
    >
      <template v-if="themeGz && themeGz.cheapestPrice" #gz>
        <ModalTooltip :text="$t('product.card.tooltip')" width="185px">
          <BuyCheaper
            :amount="themeGz.cheapestPrice"
            :is-card="isDesktop"
            :link="routeFromLink"
          />
        </ModalTooltip>
      </template>
    </Footer>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useRuntimeConfig } from 'nuxt/app';
import { RouteLocationNamedRaw } from 'vue-router';
import { useStyle } from '@/shared/lib/style';
import {
  ProductCardData,
  ProductCardDataDescription,
  ProductCardThemeGzProps,
} from '../model';
import { BuyCheaper } from '@/features/product/buy-cheaper';
import Poster from '@/features/product/card/row/components/poster.vue';
import Body from '@/features/product/card/row/components/body.vue';
import Footer from '@/features/product/card/row/components/footer.vue';
import { THEME } from '@/shared/lib/theme';
import { ModalTooltip } from '@/shared/ui/modal/tooltip';
import { routerPath } from '@/router';
import { ProductAttributeId } from '@/entities/product';
import { gtmEvent } from '@/features/analytics/gtm';
import { OrderItemType } from '@/entities/checkout';
import { useProductForCard } from '@/features/product/card/composables/use-product-for-card.ts';

const {
  public: { isDefaultTheme },
} = useRuntimeConfig();
const { b } = useStyle('product-card');
const props = withDefaults(
  defineProps<ProductCardData & { isGrid: boolean }>(),
  {
    isGrid: false,
  },
);

const { reactiveChips, routeFromLink } = useProductForCard(props);

const withOutFooter = computed(() => {
  if (isDefaultTheme) {
    return !props.deliveryAvailable;
  }

  return !(
    themeGz.value &&
    themeGz.value.deliveryType &&
    props.deliveryAvailable
  );
});

const themeGz = computed<ProductCardThemeGzProps | null>(() => {
  const isThemeGz =
    props.themeProps &&
    THEME.GZ in props.themeProps &&
    props.themeProps[THEME.GZ];

  return isThemeGz && props.themeProps[THEME.GZ]
    ? props.themeProps[THEME.GZ]
    : null;
});

const itemType = computed(() => {
  return props.additionalProperties?.bundle
    ? OrderItemType.BUNDLE
    : OrderItemType.PRODUCT;
});

function getLink(item: ProductCardDataDescription) {
  if (!item.code || !item.url) return null;

  switch (item.code) {
    case ProductAttributeId.MANUFACTURER:
      return routerPath.manufacturerCatalog({ id: item.url });
    case ProductAttributeId.ACTIVE_SUBSTANCE:
      return routerPath.mnnCatalog({ id: item.url });
    default:
      return null;
  }
}

function goDetailedPage() {
  gtmEvent.click(props);
}

const url = computed(() => {
  return routeFromLink.value as RouteLocationNamedRaw;
});
</script>

<style scoped lang="scss">
@import 'desktop';

$block: 'product-card';

.#{$block} {
  position: relative;
  display: grid;

  &--desktop {
    @include small-desktop {
      @include desktop-parent($block);
    }
  }

  &--theme {
    &--366 {
      gap: 16px 24px;
      grid-template-columns: minmax(80px, 15%) 1fr minmax(0px, 1%);
      padding: 24px 16px;
    }

    &--gz {
      display: flex;
      flex-direction: column;
      padding: 38px 16px 20px;
      border-radius: 8px;
      gap: 12px;
      border: 1px solid color(grey-whisper);
      margin-bottom: 18px;
      background: color(white-light);

      @include tablet {
        border-bottom: 0;
        border: none;
      }
    }

    &--gz.#{$block}--grid {
      border-right: 1px solid color(grey-whisper);
      border-bottom: 1px solid color(grey-whisper);
      border-radius: 0;
      margin-bottom: 0;

      @include tablet {
        &:nth-child(4n) {
          border-right: 1px solid color(grey-whisper);
        }
        &:nth-child(3n) {
          border-right: 0;
        }
      }

      @include over-desktop {
        &:nth-child(3n) {
          border-right: 1px solid color(grey-whisper);
        }
        &:nth-child(4n) {
          border-right: 0;
        }
      }
    }
  }

  &__list {
    &--theme--366 {
      @include fontSmall;
      color: color(grey-dim);
    }

    &--theme--gz {
      display: flex;
      flex-flow: row wrap;
      column-gap: 6px;
    }
  }

  &__item {
    display: block;
    margin-top: 4px;

    &:last-child {
      width: 100%;

      .#{$block}__dot {
        visibility: hidden;
      }
    }
  }

  &__item--theme--366 {
    .#{$block}__dot {
      visibility: hidden;
    }
  }

  &__label--theme--gz {
    display: none;
  }

  &__label--theme--366 {
    margin-right: 4px;
  }

  &__value {
    color: color(grey-dim);
    word-break: break-word;
  }

  &__link {
    text-decoration: none;
    color: color(raiden-blue);

    @include hover {
      color: color(secondary);
    }
  }

  &__footer-dark {
    position: relative;

    &--theme--gz {
      padding-left: 8px;

      &::before {
        content: '';
        position: absolute;
        top: 0;
        bottom: 0;
        left: 0;
        margin: auto;
        width: 3px;
        height: 3px;
        border-radius: 50%;
      }
    }

    &::before {
      background-color: color(mine-shaft);
    }
  }
}
</style>
