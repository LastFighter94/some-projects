<template>
  <div :class="b()">
    <div :class="b('top')">
      <template v-if="!isProductSelected">
        <NuxtLink
          :class="b('link')"
          :to="{ name: routerName.ORDER_REGISTRATION }"
        >
          <UiButton
            :class="b('button')"
            name="Перейти к оформлению"
            :size="BtnSizes.VerySlim"
          />
        </NuxtLink>

        <div :class="b('row-wrapper')">
          <div :class="b('row')">
            <p :class="b('our-cart')">Ваша корзина</p>
            <p :class="b('count')">{{ totalsData.totalAmount || 0 }} товаров</p>
          </div>
          <div :class="b('row')">
            <p :class="b('products')">
              Товары ({{ totalsData.totalAmount || 0 }})
            </p>
            <p :class="b('price')">
              от {{ totalsData.totalPriceNoDiscount || 0 }} ₽
            </p>
          </div>
          <div
            v-if="totalsData.totalDiscount"
            :class="[b('row'), 'cart-summary__row-sale']"
          >
            <p :class="b('sales')">Скидка по акции</p>
            <p :class="b('discount-price')">
              -{{ totalsData.totalDiscount }} ₽
            </p>
          </div>
          <div
            v-if="showPromoInput"
            :class="[b('row'), 'cart-summary__row-write-promo']"
          >
            <div :class="b('row-write-promo-top')">
              <p :class="b('write-promo')">Ввести промокод</p>
              <SvgIcon
                name="arrowLeft"
                :class="b('arrow-icon', { rotated: show })"
                @click="show = !show"
              />
            </div>
            <SendPromoCode
              v-model="promoValue"
              :show="show"
              :error="error"
              @accept="onAccept"
            />
          </div>
          <div
            v-if="showAppliedPromo"
            :class="[b('row'), 'cart-summary__row-promo']"
          >
            <div :class="b('promo-block')">
              <p :class="b('promo')">Промокод</p>
              <UiFilter
                :label="appliedCode"
                padding-top="6px"
                padding-bottom="6px"
                padding-left="12px"
                padding-right="12px"
                variant="primary"
                clear
                @click="clearPromo"
              />
            </div>
            <p :class="b('promo-discount-price')">-400 ₽</p>
          </div>
        </div>

        <div :class="[b('row'), 'cart-summary__total-block']">
          <p :class="b('total')">Итого</p>
          <p :class="b('total-price')">от {{ totalsData.totalPrice || 0 }} ₽</p>
        </div>
      </template>

      <template v-else>
        <p :class="b('title')">Выберите товары, чтобы продолжить</p>
        <UiButton
          :class="b('select-all-button')"
          name="Выбрать все"
          :size="BtnSizes.Expends"
          @click="onSelectAll"
        />
      </template>
    </div>

    <div v-if="priceInfo" :class="b('bottom')">
      <img :class="b('bottom-image')" :src="CurrencyLogo" alt="currency logo" />
      <p :class="b('bottom-text')">
        Окончательная стоимость товаров зависит от выбранного пункта самовывоза
      </p>
      <SvgIcon
        name="exit"
        :class="b('bottom-icon')"
        @click="priceInfo = false"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { UiButton } from '~/shared/ui/ui-button/button';
import { BtnSizes } from '~/shared/ui/ui-button/button/model';
import { SvgIcon } from '~/shared/ui/svg';
import { SendPromoCode } from '~/pages/cart/components/send-promocode';
import CurrencyLogo from '~/assets/images/currency.png';
import { UiFilter } from '~/shared/ui/filter';
import { useStyle } from '~/shared/lib/style';
import { useCartStore } from '~/entities/cart/store';
import { routerName, currentPages } from '~/router/model.ts';

const props = withDefaults(
  defineProps<{
    sale?: boolean;
    saleWithPromo?: boolean;
    promo?: boolean;
  }>(),
  {
    sale: false,
    saleWithPromo: false,
    promo: false,
  },
);

const emit = defineEmits<{
  (event: 'update:promo', value: boolean): void;
  (event: 'select-all', value: boolean): void;
}>();

const promoValue = ref<string>('');
const appliedCode = ref('');
const show = ref(false);
const error = ref('');
const priceInfo = ref(true);
const isProductSelected = ref(false);
const showPromoInput = computed(() => props.saleWithPromo && !props.promo);
const showAppliedPromo = computed(() => !!props.promo);
const cartStore = useCartStore();

function onAccept() {
  cartStore.savePromoCoupon(promoValue.value ? promoValue.value : null);
  const inputValue = promoValue.value.trim();
  if (!inputValue) {
    error.value = 'Промокода не существует, либо он недействителен';
    return;
  }
  error.value = '';
  appliedCode.value = inputValue;
  emit('update:promo', true);
  show.value = false;
}

function clearPromo() {
  appliedCode.value = '';
  promoValue.value = '';
  error.value = '';
  emit('update:promo', false);
}

function onSelectAll() {
  emit('select-all', true);
}

const totalsData = computed(() => {
  return cartStore.state.totals;
});

const { b } = useStyle('cart-summary');
</script>

<style lang="scss" scoped>
$block: 'cart-summary';

.#{$block} {
  background-color: color(light-gray);
  width: 100%;

  @include small-desktop {
    max-width: 513px;
  }

  &__top {
    width: 100%;
    border-radius: 16px;
    padding: 16px;
    margin-top: 24px;
    background-color: color(white);
    height: max-content;

    @include tablet {
      margin-top: unset;
      padding: 32px;
    }
  }

  &__link {
    text-decoration: none;
  }

  &__button {
    width: 100%;
    height: 46px;

    @include small-desktop {
      height: 50px;
    }
  }

  &__row-wrapper {
    margin-top: 20px;
    display: flex;
    flex-direction: column;
    padding-bottom: 16px;
    border-bottom: 1px solid color(grey-line);

    @include tablet {
      margin-top: 28px;
      padding-bottom: 20px;
    }
  }

  &__row {
    display: flex;
    justify-content: space-between;

    &:nth-child(2) {
      margin: 12px 0 8px 0;
    }
  }

  &__our-cart,
  &__promo,
  &__write-promo {
    color: color(dark-violet);
    font-size: 16px;
    font-weight: 600;
    line-height: 140%;

    @include tablet {
      font-size: 18px;
    }
  }

  &__count {
    color: color(dark-grey);
    font-size: 16px;
    font-weight: 500;
    line-height: 140%;
  }

  &__products,
  &__sales {
    color: color(dark-violet);
    font-size: 16px;
    font-weight: 500;
    line-height: 140%;
  }

  &__price {
    color: color(dark-violet);
    font-size: 16px;
    font-weight: 600;
    line-height: 140%;
  }

  &__row-write-promo {
    flex-direction: column;
    align-items: center;
    margin-top: 6px;
  }

  &__row-write-promo-top {
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  &__hidden {
    width: 100%;
    display: flex;
    gap: 8px;
    margin-top: 12px;

    @include tablet {
      margin-top: 13px;
    }
  }

  &__accept-button {
    max-width: 134px !important;

    @include tablet {
      max-width: 145px !important;
    }
  }

  &__arrow-icon {
    transform: rotate(-90deg);
    cursor: pointer;
    transition: transform 0.3s;

    &--rotated {
      transform: rotate(90deg);
    }
  }

  &__discount-price,
  &__promo-discount-price {
    color: color(red-error);
    font-size: 16px;
    font-weight: 600;
    line-height: 140%;
  }

  &__row-promo {
    margin-top: 14px;
    align-items: center;

    @include tablet {
      margin-top: 16px;
    }
  }

  &__promo-block {
    display: flex;
    align-items: center;
    gap: 8px;

    @include tablet {
      gap: 6px;
    }
  }

  &__promo,
  &__write-promo {
    @include tablet {
      font-size: 16px;
    }
  }

  &__total-block {
    margin-top: 16px;

    @include tablet {
      margin-top: 20px;
    }
  }

  &__total,
  &__total-price {
    color: color(dark-violet);
    font-size: 22px;
    font-weight: 700;
    line-height: 120%;

    @include tablet {
      font-size: 24px;
    }
  }

  &__title {
    color: color(dark-violet);
    font-size: 16px;
    font-weight: 600;
    line-height: 120%;

    @include tablet {
      font-size: 20px;
      line-height: 130%;
    }
  }

  &__select-all-button {
    margin-top: 14px;

    @include tablet {
      margin-top: 20px;
    }
  }

  &__bottom {
    position: relative;
    display: flex;
    align-items: center;
    gap: 11px;
    padding: 20px;
    margin-top: 17px;
    border-radius: 16px;
    background-color: color(white);

    @include tablet {
      gap: 16px;
      max-width: 513px;
    }

    &-image {
      width: 34px;
      height: 34px;
    }

    &-text {
      max-width: 238px;
      color: color(dark-violet);
      font-size: 14px;
      font-weight: 500;
      line-height: 130%;

      @include tablet {
        max-width: unset;
        font-size: 16px;
        line-height: 140%;
      }
    }

    &-icon {
      position: absolute;
      top: 16px;
      right: 20px;
      cursor: pointer;
      color: color(dark-violet);
    }
  }
}

.slide-fade-enter-active,
.slide-fade-leave-active {
  transition: all 0.3s ease;
  overflow: hidden;
}

.slide-fade-enter-from,
.slide-fade-leave-to {
  max-height: 0;
  opacity: 0;
}

.slide-fade-enter-to,
.slide-fade-leave-from {
  max-height: 200px;
  opacity: 1;
}
</style>
