<template>
  <ModalDialog
    :show="show"
    :is-fullscreen="{ mobile: true }"
    :max-width="isGzTheme ? '550px' : '440px'"
    :offset="ModalDialogOffset.medium"
    :border-radius="isGzTheme ? '0px' : '20px'"
    @update:show="emit(ProductBuyOneClickEventNames.SHOW, $event)"
  >
    <template #content>
      <div v-if="isLoading" :class="b('loader-wrapper')">
        <UiSpinLoader :class="b('loader')" />
      </div>

      <div v-else :class="b(true)">
        <div :class="b('title')">{{ $t('buyOneClick.title') }}</div>

        <div v-if="isGzTheme" :class="b('disclaimer')">
          {{ $t('buyOneClick.disclaimer') }}
        </div>

        <div v-if="storehouseStockDate" :class="b('notification-text')">
          Обратите внимание на дату доставки заказа в аптеку!
        </div>

        <div :class="b('card')">
          <div :class="b('image-wrapper')">
            <ProductImage
              :class="b('image')"
              :poster="imagePoster"
              :size="ProductImageSizes.XS"
            />
          </div>
          <div :class="b('content')">
            <div :class="b('name')">
              {{ product?.title }}
            </div>
            <div :class="b('date')">
              <div v-if="storeStockDate" v-html="storeStockDate" />
              <div v-if="storehouseStockDate" v-html="storehouseStockDate" />
            </div>

            <div :class="b('counter-wrapper')">
              <FormCounter
                :text="`${count} шт`"
                :class="b('counter')"
                :block-remove-btn="1 >= count"
                :block-add-btn="count >= Number(stock)"
                @add="add"
                @remove="remove"
              />

              <div v-if="isGzTheme" :class="b('counter-price')">
                <UiPrice
                  :price="productPrice"
                  :price-class="b('product-price-line')"
                  :discount-price="
                    discountPrice !== productPrice ? discountPrice : 0
                  "
                >
                  <ProductChip
                    :type="ProductChipType.DISCOUNT"
                    :data="{ percent: discountPercent }"
                  />
                </UiPrice>
              </div>
            </div>

            <div v-if="!isGzTheme" :class="b('price')">
              <div :class="b('old-price')">
                <UiPrice
                  :price="productPrice"
                  :price-class="b('product-price-line')"
                  price-after-text="/шт."
                  :discount-price="
                    discountPrice !== productPrice ? discountPrice : 0
                  "
                >
                  <ProductChip
                    :type="ProductChipType.DISCOUNT"
                    :data="{ percent: discountPercent }"
                  />
                </UiPrice>
              </div>
              <div :class="b('new-price')">
                <UiPrice
                  :price="finalPrice"
                  :price-class="b('final-price-line')"
                />
              </div>
            </div>
          </div>
        </div>

        <FormButton
          v-if="!isGzTheme"
          block
          :size="ButtonSize.LARGE"
          :is-loading="isLoadingCreate"
          @click="onSubmit"
        >
          {{ isAuthorized ? $t('buyOneClick.button') : $t('buyOneClick.auth') }}
        </FormButton>

        <div v-if="isGzTheme" :class="b('final-price')">
          <UiPrice :price="finalPrice" :price-class="b('final-price-line')" />
        </div>

        <div :class="b('agreement')">
          <FormCheckbox
            v-if="isGzTheme"
            v-model:value="isChecked"
            :class="b('checkbox')"
          />

          <span>
            {{ $t('buyOneClick.agreementsText') }}
            <a href="/termsandconditions/" :class="b('link')" target="_blank">{{
              $t('buyOneClick.agreementsLink')
            }}</a>
          </span>
        </div>

        <div
          v-if="!isGzTheme && isShowNote"
          :class="b('note')"
          @click="closeNote"
        >
          <p :class="b('note-text')">
            Цена товара действительна только при оформлении заказа на сайте
          </p>
          <UiIcon :name="IconName.CLOSE" width="12" height="12" />
        </div>

        <FormButton
          v-if="isGzTheme"
          :class="b('submit')"
          :size="ButtonSize.LARGE"
          :is-loading="isLoadingCreate"
          :disabled="!isChecked"
          @click="onSubmit"
        >
          {{ isAuthorized ? $t('buyOneClick.button') : $t('buyOneClick.auth') }}
        </FormButton>

        <UiTextNotice
          v-if="isErrorCreate"
          text="Не удалось создать заказ, попробуйте позже"
          error
        />
      </div>
    </template>
  </ModalDialog>
</template>

<script setup lang="ts">
import { onMounted, PropType, ref, computed } from 'vue';
import { useRuntimeConfig, useRoute } from 'nuxt/app';
import { UiIcon, IconName } from '@/shared/ui/icon';
import { useStyle } from '@/shared/lib/style';
import { ModalDialog, ModalDialogOffset } from '@/shared/ui/modal/dialog';
import { FormButton, ButtonSize } from '@/shared/ui/form/button';
import { FormCheckbox } from '@/shared/ui/form/checkbox';
import { FormCounter } from '@/shared/ui/form/counter';
import { UiSpinLoader } from '@/shared/ui/spin-loader';
import {
  productApi,
  ProductIdPageData,
  PharmacyInfoItem,
  PharmacyStorehouse,
  ProductExpirationDateType,
  CalculaceTotalPriceData,
} from '@/entities/product';
import { formatCurrency } from '@/shared/lib/formatter';
import {
  ProductBuyOneClickEventNames,
  ProductBuyOneClickEvents,
} from '../model.ts';
import { shippingTimeHandler } from '@/entities/checkout/helpers/shipping-time-handler.ts';
import { OrderItemType, PharmacyStock } from '@/entities/checkout';
import { UiTextNotice } from '@/shared/ui/text-notice';
import {
  ProductImage,
  ProductImageSizes,
} from '@/features/product/card/shared/image';
import { THEME } from '@/shared/lib/theme';
import { useUserStore } from '@/entities/user';
import { UiPrice } from '@/shared/ui/price';
import { ProductChip, ProductChipType } from '@/features/product/chip';
import { calcPercent } from '@/features/product/card';

const props = defineProps({
  show: {
    type: Boolean,
    default: false,
  },
  pharmacy: {
    type: Object as PropType<PharmacyInfoItem | null>,
    default: () => {},
  },
  storehouses: {
    type: Array as PropType<Array<PharmacyStorehouse>>,
    default: () => [],
  },
  isAuthorized: {
    type: Boolean,
    default: false,
  },
  isLoadingCreate: {
    type: Boolean,
    default: false,
  },
  isErrorCreate: {
    type: Boolean,
    default: false,
  },
});

const {
  public: { isGzTheme, theme },
} = useRuntimeConfig();

const route = useRoute();

const { t } = useI18n();
const { b } = useStyle('buy-one-click-dialog');

const emit = defineEmits<ProductBuyOneClickEvents>();

const userStore = useUserStore();
const isChecked = ref(true);
const isLoading = ref(true);

const product = ref<ProductIdPageData | null>(null);
const count = ref(1);
const isShowNote = ref(true);
const discountPrice = ref(0);
const productPrice = ref(0);

const imagePoster = computed(() => {
  return (product.value as ProductIdPageData).gallery[0] || null;
});

const discountPercent = computed(() => {
  return calcPercent(discountPrice.value, productPrice.value) * -1;
});

const storeStockToday = computed(() => {
  const stock: PharmacyStock = props.pharmacy?.stock || {};
  const type = props.pharmacy?.priceType || ProductExpirationDateType.CUSTOMER;
  return stock[type] ?? 0;
});

const stock = computed(() => {
  const type = props.pharmacy?.priceType || ProductExpirationDateType.CUSTOMER;
  const storehouseStock = props.storehouses.reduce((acc, item) => {
    if (item.stock) {
      const stock = (item.stock as PharmacyStock) || {};

      const price = stock[type] || 0;

      acc += price;
    }

    return acc;
  }, 0);

  return storeStockToday.value + storehouseStock;
});

const finalPrice = computed(() => {
  return (productPrice.value ?? 0) * count.value;
});

const storeStockDate = computed(() => {
  if (storeStockToday.value <= 0) {
    return '';
  }

  const todayCount =
    count.value >= storeStockToday.value ? storeStockToday.value : count.value;

  if (isGzTheme) {
    return `Сегодня доступно ${todayCount} ${t('buyOneClick.count')}.`;
  }

  return `${todayCount} ${t('buyOneClick.count')}. — сегодня`;
});

const storehouseStockDate = computed(() => {
  const lines: string[] = [];
  const priceType =
    props.pharmacy?.priceType || ProductExpirationDateType.CUSTOMER;
  const getNum = (val: string) => Number(val.replace(/\D/g, ''));
  const storehouses = [...props.storehouses].sort(
    (a, b) => getNum(a.shippingTime) - getNum(b.shippingTime),
  );

  if (storehouses.length && count.value > storeStockToday.value) {
    for (let index = 0; index < storehouses.length; index += 1) {
      const storehouse = storehouses[index];
      const storeStockObject: PharmacyStock =
        (storehouse.stock as PharmacyStock) || {};
      const lastStockObject: PharmacyStock =
        index > 0 ? (storehouses[index - 1].stock as PharmacyStock) || {} : {};
      const lastStock = lastStockObject[priceType] || 0;
      const storeStock = storeStockObject[priceType] || 0;

      const max = storeStock + storeStockToday.value + lastStock;
      const time = shippingTimeHandler(storehouse.shippingTime);
      const isEnoughStock = max >= count.value;
      const quantity = isEnoughStock
        ? count.value - storeStockToday.value - lastStock
        : storeStock;

      lines.push(`${quantity} ${t('buyOneClick.count')}. — ${time}`);

      if (isEnoughStock) {
        break;
      }
    }
  }

  return lines.join('<br />');
});

function add() {
  count.value += 1;

  // fetchTotalPrice();
}

function remove() {
  count.value -= 1;

  // fetchTotalPrice();
}

function closeNote() {
  isShowNote.value = false;
}

function onSubmit() {
  const selectedPrice =
    (product.value?.allowedPrices.length || 0) > 1
      ? product.value?.allowedPrices.find(
          (price) => price.price === props.pharmacy?.price,
        )
      : product.value?.selectedPrice;

  emit(ProductBuyOneClickEventNames.BUY, {
    quantity: count.value,
    priceType: selectedPrice?.type,
    productId: product.value?.id || '',
    type: product.value?.type || OrderItemType.PRODUCT,
  });
}

onMounted(async () => {
  try {
    isLoading.value = true;

    // TODO: можно в теории прокидывать пропсами сам продукт
    if (route.params.id.startsWith('bundle_')) {
      product.value = await productApi.getBundleById(
        route.params.id,
        theme as THEME,
      );
    } else {
      product.value = await productApi.getById(route.params.id, theme as THEME);
    }

    productPrice.value = props.pharmacy?.price || 0;

    // fetchTotalPrice();
  } catch (error) {
    // eslint-disable-next-line
    console.log(error);
  } finally {
    isLoading.value = false;
  }
});

async function fetchTotalPrice() {
  await userStore.waitInitializeUserData();

  if (!userStore.isAuthorized) {
    return;
  }

  if (!product.value) {
    return;
  }

  const price = product.value.selectedPrice?.price || 0;

  const data: CalculaceTotalPriceData = {
    cartId: 'no-cart-id',
    isPromoEnabled: false,
    isLoyaltyEnabled: false,
    isFlexPromoEnabled: true,
    customer: {
      id: userStore.data?.id as string,
      firstName: userStore.data?.firstName as string,
      lastName: userStore.data?.lastName as string,
      phone: userStore.data?.phone as string,
      email: (userStore.data?.email as string) || '',
      loyaltyCard: userStore.data?.barcode as string,
    },
    items: [
      {
        idRowCart: 'item-1',
        productId: product.value.id,
        extId: product.value.extId as string,
        name: product.value.title,
        quantity: count.value,
        price,
        originalPrice: price,
        priceNoDiscount: price,
      },
    ],
  };

  const res = await productApi.calculaceTotalPrice(data);

  if (res && res.items && res.items[0]) {
    const item = res.items[0];

    if (item.price) {
      discountPrice.value = item.priceNoDiscount || 0;
      productPrice.value = item.price || 0;
    }
  }
}
</script>

<style scoped lang="scss">
$block: 'buy-one-click-dialog';

.#{$block} {
  &__card {
    display: flex;
  }

  &__image-wrapper {
    flex-basis: 80px;
    flex-shrink: 0;
  }

  &__image {
    width: 100%;
  }

  &__content {
    flex-grow: 1;
    padding: 0 0 0 16px;

    @include desktop {
      padding: 0 0 0 32px;
    }
  }

  &__name {
    font-size: 14px;
    padding: 0 0 8px;
  }

  &__date {
    padding-bottom: 12px;
    font-weight: 700;
    font-size: 14px;
    line-height: 20px;
    color: color('primary');
  }

  &__old-price {
    color: color('grey-dim');
    font-size: 12px;
    line-height: 1.2;
    padding: 0 0 4px;
  }

  &__new-price {
    font-size: 24px;
    font-weight: 700;
    line-height: 1.1;
  }

  &__link {
    color: color('primary');
    text-decoration: none;
  }

  &__loader-wrapper {
    height: 100%;
    min-height: 400px;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  &__notification-text {
    background-color: #94e3f7;
    padding: 8px 12px;
    border-radius: 4px;
    border: 1px solid #000;
  }
}

.#{$block}--theme--366 {
  padding-top: 10px;
  padding-bottom: 40px;

  .#{$block} {
    &__title {
      font-size: 20px;
      font-weight: 700;
      padding-bottom: 16px;
      border-bottom: 1px solid color('grey-whisper');
    }

    &__card {
      padding: 24px 16px 28px;
    }

    &__counter-wrapper {
      margin: 0 0 16px;
    }

    &__agreement {
      padding: 11px 16px 0;
      font-size: 12px;
      text-align: center;

      @include desktop {
        padding: 11px 0 0;
      }
    }

    &__note {
      @include hover;
      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
      background: #ffeb99;
      padding: 12px 22px 14px 16px;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    &__note-text {
      @include fontBoldSmall(15.6px);
      max-width: 320px;
    }

    &__notification-text {
      margin-top: 14px;
    }
  }
}

.#{$block}--theme--gz {
  .#{$block} {
    &__title {
      margin: 24px 0;
      font-size: 32px;
      font-weight: 500;
    }

    &__disclaimer {
      padding: 20px 24px 20px 56px;
      background-color: color('grey-concrete');
      color: color('raiden-blue');
      margin: 0 -16px;

      @include desktop {
        margin: 0 -40px;
      }
    }

    &__name {
      font-weight: 700;
      font-size: 16px;
      color: color('black');
    }

    &__counter-wrapper {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    &__counter-price {
      font-size: 16px;
      font-weight: 600;
    }

    &__card {
      border-bottom: 1px solid color('grey-whisper');
      padding: 20px 0;
    }

    &__agreement {
      display: flex;
      margin-bottom: 10px;
    }

    &__final-price {
      font-weight: 700;
      margin-top: 10px;
      font-size: 18px;
      text-align: right;
      display: flex;
      align-items: flex-end;
      flex-direction: column;

      @include desktop {
        font-size: 24px;
      }
    }

    &__checkbox {
      margin-right: 8px;
    }

    &__submit {
      display: flex;

      @include desktop {
        margin-left: auto;
      }
    }

    &__notification-text {
      margin-top: 16px;
    }
  }

  :deep(.form-button) {
    width: initial;
  }
}
</style>

<style lang="scss">
$block: 'buy-one-click-dialog';

.#{$block} {
  &__product-price-line .ui-price__price {
    font-size: 16px;
  }

  &__final-price-line .ui-price__price {
    font-size: 24px;
  }
}
</style>
