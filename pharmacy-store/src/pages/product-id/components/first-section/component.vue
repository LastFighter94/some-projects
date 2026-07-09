<template>
  <ProductTitle
    v-if="isDefaultTheme"
    :url="url"
    :data-for-analytics="dataForAnalytics"
    :title="title"
    :important-product-id="importantProductId"
    :ext-id="extId"
    :product-id="id"
    :whitout-favorites="bundleView"
  />
  <div :class="b(true)">
    <ProductDisplay
      :slides="slides"
      :title="title"
      :chips="formmattedChips"
      :url="url"
      :data-for-analytics="dataForAnalytics"
      :product-article="productArticle"
      :important-product-id="importantProductId"
      :product-id="id"
      :ext-id="extId"
      @selected-slide="onSelectedSlide"
    />
    <div :class="b('wrapper')">
      <ProductTitle
        v-if="!isDefaultTheme"
        :title="title"
        :ext-id="extId"
        :url="url"
        :class="b('wrapper-title')"
        :whitout-favorites="bundleView"
      />
      <div :class="b('wrapper-row')">
        <div :class="b('block')">
          <ClientOnly>
            <AiSummary
              v-if="aiSummary"
              :id="id"
              :title="title"
              :ai-summary="aiSummary"
              :price="Number(selectedPrice?.price)"
              :discount-price="customerPrice?.priceNoDiscount"
              :discount-percent="discountPercent"
              :percent="discountPercent"
              :price-type="selectedPrice?.type"
              :data-for-analytics="dataForAnalytics"
              :has-in-stock="!isOutOfStock"
              :pickup-stores-count="stock?.storesQuantityPartner"
              :ship-to-stores-count="stock?.storesQuantity"
              :with-receipt="!!recipeChip"
              :item-type="
                bundle.length ? OrderItemType.BUNDLE : OrderItemType.PRODUCT
              "
              :class="b('ai-summary', { 'is-bundle': !!bundle.length }, true)"
            />
          </ClientOnly>

          <ProductBundleList
            v-if="bundle.length && !bundleView"
            :bundle="bundle"
            :product-article="productArticle"
            :class="b('bundle-desktop')"
          />

          <h3 v-if="isDefaultTheme" :class="b('block-title')">
            {{ $t('product.mainInformation') }}
          </h3>

          <div v-if="description" :class="b('description')">
            <div :class="b('description-title')">Описание</div>
            <div :class="b('description-content')" v-html="description" />
          </div>

          <!-- Блок - сообщить о поступлении на мобилке-->
          <div :class="b('pharmacies-info-mobile')">
            <ProductLabel
              v-if="hasInFavoriteStore"
              :class="b('label')"
              :text="getLabelText"
              :icon="IconName.HEART"
            />
            <ProductLabel
              v-if="availablePharmacy"
              :class="b('label')"
              :text="availablePharmacy"
              :icon="IconName.LOCATION"
            />
          </div>

          <ProductOutOfStock
            v-if="isOutOfStock"
            :class="b('mobile-out-of-stock')"
            :product-article="productArticle"
            :selected-price="selectedPrice"
            :render-seo-block="false"
          />
          <ProductPrice
            v-else
            :id="id"
            :class="b('price')"
            :price="selectedPrice"
            :type="type"
            :bonuses="bonuses"
            :data-for-analytics="dataForAnalytics"
            :render-seo-block="false"
          />

          <ProductBundleList
            v-if="bundle.length && !bundleView"
            :bundle="bundle"
            :product-article="productArticle"
            :class="b('bundle-mobile')"
          />

          <ProductOptions
            :promo="bundleView ? null : attributes?.all?.promo"
            :options="options"
            :recipe-chip="recipeChip"
          />
          <ProductMainInfo
            :data="attributes"
            :product-article="productArticle"
          />
          <ProductInfoTablet
            v-if="!isOutOfStock && !bundleView"
            :id="id"
            :recipe-chip="recipeChip"
            :delivery-available="deliveryAvailable"
            :stock="stock"
            @scroll-to-map="scrollToMap"
          />
        </div>
        <div :class="b('basket-wrapper')">
          <div
            v-if="!bundleView"
            :class="
              b('basket', {
                'out-of-stock': isOutOfStock,
              })
            "
          >
            <!-- Блок - сообщить о поступлении на пк-->
            <ProductOutOfStock
              v-if="isOutOfStock"
              :class="b('desktop-out-of-stock')"
              :product-article="productArticle"
              :selected-price="selectedPrice"
            />
            <template v-else>
              <ProductSpecialOffer
                v-if="isShowSpecialOffers"
                :id="id"
                :allowed-prices="allowedPrices"
                :stocks="stocks"
                :prices="prices"
                :selected-price="selectedPrice"
                :stock="stock"
                :type="type"
                @change-selected-price="handleChangePrice"
              />

              <div :class="b('pharmacies-info')">
                <ProductLabel
                  v-if="hasInFavoriteStore"
                  :class="b('label')"
                  :text="getLabelText"
                  :icon="IconName.HEART"
                />
                <ProductLabel
                  v-if="availablePharmacy"
                  :class="b('label')"
                  :text="availablePharmacy"
                  :icon="IconName.LOCATION"
                />
              </div>

              <div
                :id="adContainerMobileId"
                :class="b('ya-container-mobile')"
              />

              <ProductMainInfoMobile
                :data="attributes"
                :product-article="productArticle"
              />
              <ProductInfo
                :recipe-chip="recipeChip"
                :stock="stock"
                @scroll-to-map="scrollToMap"
              />
              <ProductPrice
                :id="id"
                :class="b('basket-price', { offers: allowedPrices.length > 1 })"
                :price="selectedPrice"
                :bonuses="bonuses"
                :type="type"
                :data-for-analytics="dataForAnalytics"
              />
            </template>
          </div>

          <div
            v-if="bundle.length && isDefaultTheme"
            :class="b('additional-description')"
          >
            Перед применением необходимо ознакомиться с инструкцией и
            проконсультироваться со специалистом
          </div>

          <div :id="adContainerId" :class="b('ya-container')" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, defineAsyncComponent, onMounted, PropType } from 'vue';
import { useRuntimeConfig } from 'nuxt/app';
import { ProductTitle } from '../title';
import { ProductPrice } from '../price';
import { ProductOptions } from '../options';
import { ProductMainInfo } from '../main-info';
import { ProductSpecialOffer } from '../special-offer';
import { ProductDisplay } from '../display';
import { ProductInfo } from '../info';
import { ProductInfoTablet } from '../info-tablet';
import { useStyle } from '@/shared/lib/style';
import {
  BundleProductsDto,
  FileDto,
  LabelDto,
  ProductAttributeId,
  ProductExpirationDateType,
  ProductIdOptions,
  ProductIdPageAttribute,
  ProductPriceDto,
} from '@/entities/product';
import {
  ProductFirstSectionEventNames,
  ProductFirstSectionEvents,
  ProductOffer,
  Stocks,
} from '@/pages/product-id/model';
import { ProductDisplaySliderEventNames } from '@/pages/product-id/components/display-slider';
import { ProductOutOfStock } from '@/features/product/out-of-stock';
import { StoreQuantity } from '@/entities/stores';
import {
  GtmEventForCart,
  GtmTypesSectionNames,
} from '@/features/analytics/gtm';
import { IconName } from '@/shared/ui/icon';
import { ProductLabel } from '@/pages/product-id/components/label';
import declensionOfNum from '@/shared/lib/declension-of-num';
import {
  AVAILABLE_PHARMACY_LOCALE,
  hasInFavoriteStoreLabel,
} from '@/shared/config';
import { useShopStore } from '@/entities/stores/store';
import { ProductMainInfoMobile } from '@/pages/product-id/components/main-info-mobile';
import { ProductBundleList } from '@/pages/product-id/components/bundle-list';
import { OrderItemType } from '@/entities/checkout';
import { calcPercent } from '@/features/product/card';
import { sendYandexAdEvent } from '@/utils/sendYandexAdEvent';
import { useHasAnalugesData } from '@/pages/product-id/composables/use-related-products';

const AiSummary = defineAsyncComponent(
  () => import('@/features/product/ai-summary/component.vue'),
);

const {
  public: { isDefaultTheme, isGzTheme },
} = useRuntimeConfig();

const props = defineProps({
  id: {
    type: String,
    default: '',
  },
  type: {
    type: String as PropType<OrderItemType>,
    default: OrderItemType.PRODUCT,
  },
  title: {
    type: String,
    default: '',
  },
  url: {
    type: String,
    default: '',
  },
  slides: {
    type: Array as PropType<FileDto[]>,
    default: () => [],
  },
  options: {
    type: Array as PropType<ProductIdOptions[]>,
    default: () => [],
  },
  attributes: {
    type: Object as PropType<ProductIdPageAttribute | null>,
    default: () => null,
  },
  allowedPrices: {
    type: Array as PropType<ProductPriceDto[]>,
    default: () => [],
  },
  stocks: {
    type: Array as PropType<Stocks[]>,
    default: () => [],
  },
  selectedPrice: {
    type: Object as PropType<ProductPriceDto | null>,
    default: () => null,
  },
  stock: {
    type: Object as PropType<StoreQuantity | null>,
    default: () => null,
  },
  chips: {
    type: Array as PropType<LabelDto[]>,
    default: () => [],
  },
  recipeChip: {
    type: Object as PropType<LabelDto | null>,
    default: () => null,
  },
  productArticle: {
    type: String,
    default: '',
  },
  description: {
    type: String,
    default: '',
  },
  extId: {
    type: String,
    default: '',
  },
  bonuses: {
    type: Number,
    default: 0,
  },
  deliveryAvailable: {
    type: Boolean,
    default: false,
  },
  isOutOfStock: {
    type: Boolean,
    default: false,
  },
  importantProductId: {
    type: String,
    default: '',
  },
  prices: {
    type: Array as PropType<ProductOffer[]>,
    default: () => [],
  },
  bundle: {
    type: Array as PropType<BundleProductsDto[]>,
    default: () => [],
  },
  bundleView: {
    type: Boolean,
    default: false,
  },
  aiSummary: {
    type: String,
    default: '',
  },
});
const emit = defineEmits<ProductFirstSectionEvents>();

const adContainerId = isDefaultTheme
  ? 'adfox_175579952184936156'
  : 'adfox_175580157570236156';

const adContainerMobileId = isDefaultTheme
  ? 'adfox_175579952514046156'
  : 'adfox_175580157876696156';

const adsP1 = isDefaultTheme ? 'djurd' : 'djurp';
const adsMobileP1 = isDefaultTheme ? 'djurh' : 'djurn';

const dataForAnalytics = computed<GtmEventForCart>(() => ({
  productName: props.title,
  productExtId: props.extId,
  manufacturer:
    props.attributes?.all[ProductAttributeId.MANUFACTURER]?.value || '',
  discount:
    props.selectedPrice &&
    props.selectedPrice.type === ProductExpirationDateType.CUSTOMER &&
    props.selectedPrice.priceNoDiscount
      ? props.selectedPrice.priceNoDiscount - props.selectedPrice.price
      : 0,
  sectionName: GtmTypesSectionNames.PRODUCT,
  positionInSection: 1,
  defaultPrice: props.selectedPrice?.price,
}));

const shopStore = useShopStore();
const hasAnalugesData = useHasAnalugesData();

const hasInFavoriteStore = computed(() => {
  const storeCount = (shopStore.productsInFavoriteStore || {})[props.id];

  return storeCount > 0;
});

const formmattedChips = computed(() => {
  if (hasInFavoriteStore.value) {
    return [hasInFavoriteStoreLabel, ...props.chips];
  }

  return props.chips;
});

const isShowSpecialOffers = computed(() => {
  if (props.stocks.length === 1) {
    const stock = props.stocks[0];

    return stock.type !== ProductExpirationDateType.CUSTOMER;
  }

  return props.stocks.length > 1;
});

const availablePharmacy = computed(() => {
  const stores = props.stock?.storesQuantity || 0;
  const text = declensionOfNum(stores, AVAILABLE_PHARMACY_LOCALE);

  return stores ? `Есть в ${stores} ${text}` : '';
});

const getLabelText = computed(() => {
  return isGzTheme ? 'Есть в любимой аптеке' : 'В моей аптеке';
});

const { b } = useStyle('product-first-section');
const handleChangePrice = (newSelectedPrice: ProductPriceDto) => {
  emit(ProductFirstSectionEventNames.CHANGE_SELECTED_PRICE, newSelectedPrice);
};
function onSelectedSlide(index: number) {
  emit(ProductDisplaySliderEventNames.SELECTED_SLIDE, index);
}
function scrollToMap() {
  const element = document.querySelector('.product-map-main-section');
  element?.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

const customerPrice = computed(() =>
  props.selectedPrice &&
  props.selectedPrice.type === ProductExpirationDateType.CUSTOMER
    ? props.selectedPrice
    : null,
);

const discountPercent = computed(() => {
  if (!customerPrice.value) {
    return '';
  }

  const percent = calcPercent(
    customerPrice.value.priceNoDiscount as number,
    customerPrice.value.price,
  );

  return `-${percent}%`;
});

onMounted(() => {
  sendYandexAdEvent({
    adsP1,
    containerId: adContainerId,
    puid1: !hasAnalugesData.value && 'true',
  });

  sendYandexAdEvent({
    adsP1: adsMobileP1,
    containerId: adContainerMobileId,
    puid1: !hasAnalugesData.value && 'true',
  });
});
</script>

<style scoped lang="scss">
$block: product-first-section;
.#{$block} {
  position: relative;

  @include small-desktop {
    display: flex;
    gap: 10px;
  }

  @include desktop {
    gap: 54px;
  }

  &__block {
    position: unset;
    width: 100%;

    @include small-desktop {
      position: relative;
    }
  }

  &__description {
    border-bottom: 1px solid color(grey-whisper);
    padding-bottom: 16px;
    margin: 10px;

    @include small-desktop {
      margin: 0;
    }
  }

  &__description-title {
    font-weight: 700;
    font-size: 16px;
    margin-bottom: 16px;
  }

  &__wrapper {
    @include small-desktop {
      display: flex;
      flex-direction: column;
      width: 100%;
      gap: 10px;
    }
  }

  &__wrapper-title {
    display: none;
    @include small-desktop {
      display: flex;
    }
  }

  &__wrapper-row {
    display: flex;
    flex-direction: column;
    gap: 20px;

    @include small-desktop {
      display: flex;
      flex-direction: row;
      justify-content: space-between;
      gap: 40px;
    }

    @include over-desktop {
      column-gap: 56px;
    }
  }

  &__block-title {
    display: none;

    @include small-desktop {
      display: flex;
      justify-content: space-between;
      align-items: center;
      color: color(mine-shaf);
      font-size: 20px;
      font-weight: 700;
      line-height: 28px;
    }
  }

  &__basket {
    width: 100%;
  }

  &__basket-price {
    display: none;

    @include small-desktop {
      display: block;
    }
  }

  &__price {
    @include small-desktop {
      display: none;
    }
  }

  &__mobile-out-of-stock {
    display: block;

    @include small-desktop {
      display: none;
    }
  }

  &__desktop-out-of-stock {
    display: none;

    @include small-desktop {
      display: block;
    }
  }

  &__pharmacies-info {
    display: none;

    @include small-desktop {
      display: block;
    }
  }

  &__pharmacies-info-mobile {
    padding: 10px 10px 0 10px;
    display: block;

    @include small-desktop {
      display: none;
    }
  }

  &__code {
    font-size: 14px;
  }

  &__code-value {
    font-weight: 500;
  }

  &__first-line {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 16px;
    margin-bottom: 0;

    @include small-desktop {
      padding: 0;
      margin-bottom: 16px;
    }
  }

  &__bundle-mobile {
    @include tablet {
      display: none;
    }
  }

  &__bundle-desktop {
    display: none;

    @include tablet {
      display: block;
    }
  }

  &__ya-container {
    margin-top: 24px;
    display: none;

    @include tablet {
      display: block;
    }

    &:empty {
      display: none;
    }
  }

  &__ya-container-mobile {
    margin: 12px 0;

    @include tablet {
      display: none;
    }

    &:empty {
      display: none;
    }
  }
}

.#{$block}--theme--366 {
  .#{$block} {
    &__basket {
      box-shadow: 0 5px 15px 0 rgba(0, 0, 0, 0.08);
      height: max-content;
      width: 100%;

      &--out-of-stock {
        padding: 20px;
      }

      @include small-tablet {
        border-radius: 16px;
      }

      @include tablet {
        padding-bottom: 10px;
      }

      @include small-desktop {
        max-width: 312px;
      }

      @include over-desktop {
        max-width: 342px;
      }
    }

    &__block {
      width: 100%;
      @include small-desktop {
        max-width: 346px;
      }

      @include desktop {
        max-width: 452px;
      }

      @include over-desktop {
        max-width: 585px;
      }
    }

    &__pharmacies-info {
      padding: 10px 10px 0 10px;

      @include over-desktop {
        padding: 10px 20px 0 20px;
      }
    }

    &__ai-summary {
      position: absolute;
      top: 20px;
      right: 8px;

      @include tablet {
        top: 2px;
      }

      @include small-tablet {
        top: 4px;
        right: 0;
      }

      &--is-bundle {
        @include small-tablet {
          top: 0;
          right: 0;
        }
      }
    }

    &__additional-description {
      display: none;

      @include tablet {
        display: block;
        margin-top: 22px;
        font-size: 14px;
        font-weight: 400;
        color: color(grey-dim);
        max-width: 342px;
      }
    }
  }
}

.#{$block}--theme--gz {
  .#{$block} {
    &__basket {
      height: max-content;

      @include small-tablet {
        padding: 24px 28px;
        border: 2px solid color(grey-concrete);
      }

      @include small-desktop {
        max-width: 385px;
      }
    }

    &__basket-price {
      &--offers {
        padding-top: 8px;

        @include small-tablet {
          border-top: 1px solid color(grey-whisper);
        }
      }
    }

    &__block {
      width: 100%;
      @include small-desktop {
        max-width: 346px;
      }

      @include desktop {
        max-width: 452px;
      }

      @include over-desktop {
        max-width: 585px;
      }
    }

    &__ai-summary {
      position: absolute;
      top: 0;
      right: 16px;

      @include small-tablet {
        top: 62px;
        right: 14px;
      }

      @include tablet {
        top: 56px;
        right: 0;
      }

      @include small-desktop {
        top: 0;
        right: 0;
      }

      &--is-bundle {
        @include small-desktop {
          top: -5px;
          right: 0;
        }
      }
    }
  }
}
</style>
