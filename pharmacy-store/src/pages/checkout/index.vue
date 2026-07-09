<template>
  <UiContainer :with-paddings="false">
    <div :class="b(true)">
      <div v-if="isShowCoverLoader" :class="b('cover-loader')">
        <UiSpinLoader :class="b('loading')" :size="80" />
      </div>

      <UiSpinLoader v-if="isCheckoutLoading" :class="b('loading')" :size="80" />
      <template v-else>
        <EmptyBasket v-if="checkoutStore.isEmptyBasket" />
        <div v-else :class="b('checkout-content')">
          <div :class="b('left')">
            <!-- товары -->
            <CheckoutProducts ref="checkoutProductsRef" />

            <!-- рекомендуемые товары -->
            <UtilityIntersectionObserver
              v-if="isGzTheme"
              @intersect="onIntersect"
            >
              <UiSkeleton
                v-if="
                  isLoadingRecommendedProduct && !recommendedProducts?.length
                "
                height="400px"
                :class="b('skeleton-medicines')"
              />
              <CheckoutRecommendedProduct
                v-else
                ref="recommendedProductRef"
                :recommended-products="recommendedProducts as ProductCardData[]"
              />
            </UtilityIntersectionObserver>

            <!-- выбор способа получения -->
            <CheckoutDelivery
              :is-pre-selection-forced-decline="isPreSelectionForcedDecline"
              @scroll-to-products="handleScrollToProducts"
              @pre-select-warning="openPreSelectChangeModal"
              @set-pre-selection-forced-decline="
                isPreSelectionForcedDecline = true
              "
            />

            <!-- выбор способа оплаты -->
            <CheckoutPayment v-if="checkAuth" />

            <!-- окно с информацией о том что нужно авторизоваться -->
            <LoginDeliver v-if="!authorized && deliveryType" />

            <!-- форма заполнения телефона и имени -->
            <!--            <CheckoutContacts v-if="authorized" />-->

            <!-- Получать электронные чеки -->
            <CheckoutEreceipt v-if="authorized" />

            <!-- кнопка оформить заказ -->
            <CheckoutOrder :class="b('desktop-btn')" />
          </div>
          <div>
            <!-- итоговая сумма и бонусы -->
            <CheckoutOrderSummary />
          </div>
        </div>
      </template>

      <UserSignIn
        v-if="signInModal"
        :show="signInModal"
        @update:show="closeSignInModal"
      />

      <CheckoutPreSelectModal
        v-if="isPreSelectModalVisible && havePreSelect"
        :show="isPreSelectModalVisible"
        :change-type="preSelectChangeType"
        @close-modal="isPreSelectModalVisible = false"
        @confirm-change="changeSwitchValue(changeType as DeliveryType)"
      />
    </div>
  </UiContainer>
</template>

<script setup lang="ts">
import { onMounted, ref, computed } from 'vue';
import { useSeoMeta } from 'nuxt/app';
import { Swiper as SwiperClass } from 'swiper/types';
import { UserSignIn } from '@/features/user/authorization-modal';
import { CheckoutOrder } from '@/pages/checkout/components/checkout-order';
import { LoginDeliver } from '@/pages/checkout/components/checkout-delivery/delivery-type-deliver/login-deliver';
import { CheckoutProducts } from '@/pages/checkout/components/checkout-products';
import { CheckoutDelivery } from '@/pages/checkout/components/checkout-delivery';
import { CheckoutPayment } from '@/pages/checkout/components/checkout-payment';
// import { CheckoutContacts } from '@/pages/checkout/components/checkout-contacts';
import { CheckoutOrderSummary } from '@/pages/checkout/components/checkout-order-summary';
import { EmptyBasket } from '@/pages/checkout/components/empty-basket';
import { UiContainer } from '@/shared/ui/blocks/container';
import { UiSpinLoader } from '@/shared/ui/spin-loader';
import { useStyle } from '@/shared/lib/style';
import { useCheckoutStore } from '@/entities/checkout/store';
import { useUserStore } from '@/entities/user';
import { CheckoutEreceipt } from '@/pages/checkout/components/checkout-ereceipt';
import { gtmEvent } from '@/features/analytics/gtm';
import { useBannerStore } from '@/entities/banner/store';
import { routerName } from '@/router';
import { useFavoriteStore } from '@/entities/favorite/store';
import { IframeMessage } from '@/entities/user/model';
import { CheckoutPreSelectModal } from '@/pages/checkout/components/checkout-pre-select-modal';
import {
  ChangeTypeKeys,
  changeTypesText,
} from '@/pages/checkout/components/checkout-pre-select-modal/model';
import { CheckoutRecommendedProduct } from '@/pages/checkout/components/checkout-recommended-product';
import { UtilityIntersectionObserver } from '@/shared/ui/utility/intersection-observer';
import { UiSkeleton } from '@/shared/ui/skeleton';
import { ProductCardData } from '@/features/product/card';
import {
  checkoutApi,
  RecommendedProductsRequest,
  DeliveryType,
} from '@/entities/checkout';
import { THEME } from '@/shared/lib/theme';
import { DeliveryTypeEnum } from '@/features/header/region-get-method-modal/model.ts';
import { IDeliveryPoint } from '@/entities/favorite/model';

const {
  public: { isGzTheme, theme },
} = useRuntimeConfig();

const checkoutStore = useCheckoutStore();
const userStore = useUserStore();
const favoriteStore = useFavoriteStore();
const recommendedProductRef = ref<{
  swiperComponentRef?: {
    swiperRef: SwiperClass | null;
  };
} | null>(null);
const recommendedBlockIsIntersected = ref(false);
const isLoadingRecommendedProduct = ref(false);
const recommendedProducts = ref<ProductCardData[] | null>([]);
const checkoutProductsRef = ref<{ scrollToHead: () => void } | null>(null);
const isPreSelectModalVisible = ref(false);
const isPreSelectionForcedDecline = ref(false);
const changeType = ref('');
const preSelectChangeType = ref<ChangeTypeKeys>('switchDelivery');

function handleScrollToProducts() {
  if (checkoutProductsRef.value) {
    checkoutProductsRef.value.scrollToHead();
  }
}

const havePreSelect = computed(() => {
  return checkoutStore.isPreSelection;
});

async function onIntersect() {
  if (recommendedBlockIsIntersected.value) {
    return;
  }

  recommendedBlockIsIntersected.value = true;
  isLoadingRecommendedProduct.value = true;

  const recommendedProductsPayload: RecommendedProductsRequest = {
    codes_1c: checkoutStore.externalIds,
    session_id: checkoutStore.state.sessionId,
  };

  recommendedProducts.value =
    (await checkoutApi.getRecommendedProducts(
      recommendedProductsPayload,
      theme as THEME,
    )) || [];

  isLoadingRecommendedProduct.value = false;

  await nextTick();

  const swiper = recommendedProductRef.value?.swiperComponentRef?.swiperRef;

  if (swiper) {
    const activeIndex = swiper.activeIndex || 0;
    const perViewRaw = swiper.params.slidesPerView;
    const perView =
      typeof perViewRaw === 'number'
        ? perViewRaw
        : parseInt(perViewRaw as string, 10) || 1;

    const lastVisibleIndex = activeIndex + perView - 1;

    if (recommendedProducts.value?.length) {
      gtmEvent.impressionList(
        recommendedProducts.value.slice(0, lastVisibleIndex + 1),
      );
    }
  }
}

const authorized = computed(() => {
  return userStore.isAuthorized;
});

const checkAuth = computed(() => {
  return authorized.value || (!authorized.value && deliveryType.value);
});

const deliveryType = computed(() => {
  return checkoutStore.deliveryType === 'pickup';
});

const signInModal = computed(() => {
  return checkoutStore.signInModal;
});

function closeSignInModal() {
  checkoutStore.changeSignInModal(false);
}

function openPreSelectChangeModal(type: string) {
  changeType.value = type;
  switch (type) {
    case 'delivery':
      preSelectChangeType.value = 'switchDelivery';
      break;
    case 'pickup':
      preSelectChangeType.value = 'switchPickup';
      break;
    default:
      break;
  }

  if (!isPreSelectionForcedDecline.value) {
    isPreSelectModalVisible.value = true;
  } else {
    changeSwitchValue(changeType.value as DeliveryType);
  }
}

function changeSwitchValue(type: DeliveryType) {
  checkoutStore.clearTimeSlots();
  if (type === 'delivery') {
    checkoutStore.setNewAddress('', '', '', '', '', 0, 0);
  }

  checkoutStore.deliveryType = type;
  checkoutStore.isPreSelection = false;
  isPreSelectionForcedDecline.value = true;
  isPreSelectModalVisible.value = false;
}

definePageMeta({
  layout: 'checkout',
});

const isLoading = ref(true);

const isCheckoutLoading = computed(() => {
  return isLoading.value || userStore.isLoadingUserData;
});

const isShowCoverLoader = computed(() => {
  return checkoutStore.state.isLoading;
});

onMounted(async () => {
  await checkoutStore.clearLocalVariables();
  await userStore.waitInitializeUserData();
  await checkoutStore.fetchInitialState();
  await favoriteStore.waitInitializeStore();

  // 1 - если выбрана любимая аптека в шапке - сохраним ее
  if (
    favoriteStore.selectedGetMethod === DeliveryTypeEnum.PICKUP &&
    favoriteStore.favoritePharmacy
  ) {
    checkoutStore.changeIsPreSelection(true);
    await checkoutStore.selectPharmacy(favoriteStore.favoritePharmacy.storeId);

    // 2 - если выбран адрес доставки - сохраним его
  } else if (
    favoriteStore.selectedGetMethod === DeliveryTypeEnum.DELIVERY &&
    favoriteStore.savedAddresses.some(
      (address: IDeliveryPoint) => address.active,
    )
  ) {
    checkoutStore.changeIsPreSelection(true);

    const address = favoriteStore.savedAddresses.find(
      (address: IDeliveryPoint) => address.active,
    );

    if (address) {
      await checkoutStore.setNewAddress(
        address?.address || '',
        address?.entrance || '',
        address?.floor || '',
        address?.apartment || '',
        '',
        address?.latitude || '',
        address?.longitude || '',
      );
    }
  }

  gtmEvent.viewCart(
    checkoutStore.state.shippingGroups,
    checkoutStore.state.couponCode,
  );

  await setBanner();

  isLoading.value = false;

  // window.addEventListener('message', function(event) {
  //   // console.log(`Получено ${event.data} из ${event.origin}`);
  //
  //   if (window.parent) {
  //     window.parent.postMessage('test message from iframe', '*');
  //   }
  // });
});

async function setBanner() {
  const bannerStore = useBannerStore();
  bannerStore.setRouteName(routerName.CHECKOUT);
  await bannerStore.getBannerList(routerName.CHECKOUT);
}

const { b } = useStyle('checkout');

useSeoMeta({
  title: 'Оформление заказа',
});
</script>

<style scoped lang="scss">
$block: 'checkout';

.#{$block} {
  &__loading {
    margin: 60px auto;

    @include small-desktop {
      margin: 120px auto;
    }
  }

  &__checkout-content {
    @include tablet {
      padding: 0 40px 90px;
    }

    @include desktop {
      display: flex;
      justify-content: center;
      gap: 32px;
      padding: 0 0 140px;
    }
  }

  &__left {
    padding: 0 16px;
    display: flex;
    flex-direction: column;
    gap: 20px;

    @include tablet {
      padding: 0;
      gap: 48px;
    }

    @include desktop {
      max-width: 780px;
      width: 100%;
    }
  }

  &__cover-loader {
    position: fixed;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
    background-color: rgba(255, 255, 255, 0.5);
    display: flex;
    align-items: center;
    z-index: 300;
  }

  &__desktop-btn {
    display: none;

    @include small-desktop {
      display: flex;
    }
  }
}

.#{$block}--theme--gz {
  .#{$block} {
    &__title {
      @include fontMedCapture;
      margin-bottom: 8px;
    }

    &__skeleton-medicines {
      margin-top: 20px;

      @include small-desktop {
        margin-top: 44px;
      }
    }
  }
}

.#{$block}--theme--366 {
  .#{$block} {
  }
}
</style>
