<template>
  <div :class="b()">
    <div :class="b('mobile-head-section-wrapper')">
      <div :class="b('mobile-head-section')">
        <SvgIcon
          :name="'bigArrowRight'"
          :class="b('mobile-head-section-icon-left')"
        />
        <h3>{{ shopName }}</h3>
        <SvgIcon
          :name="'favouriteAdd'"
          :class="b('mobile-head-section-icon-right')"
        />
      </div>

      <p :class="b('shop-address')">ул. Симонова, д. 256, лит. А</p>
    </div>

    <div :class="b('shop-info-block')">
      <div :class="b('desktop-head-section')">
        <div>
          <h3 :class="b('shop-name')">{{ shopName }}</h3>
          <p :class="b('shop-address')">ул. Симонова, д. 256, лит. А</p>
        </div>
        <SvgIcon :class="b('icon')" :name="'favouriteAdd'" />
      </div>

      <UiTabs
        v-model:active-tab-index="selectedTab"
        usual-text
        :tabs="TABS"
        :border-radius="'12px'"
        :no-tab-min-scale="true"
        :sub-string-text="true"
      />
    </div>

    <div :class="b('shop-info-block')">
      <div :class="b('shop-products-count')">
        <span :class="b('primary-text')">Можно забрать с 25 июля</span>
        <span :class="b('secondary-text')">23 товара</span>
      </div>

      <div>
        <CartProductCard
          v-for="product in products"
          :key="product.id"
          :image-url="product.imageUrl"
          :country="product.country"
          :name="product.name"
          :count="product.count"
          :single-price="product.singlePrice"
        />
      </div>
    </div>

    <div :class="b('shop-info-block')">
      <UiNotification
        text="Недоступные для заказа товары останутся в корзине"
      />

      <CartProductCard
        :image-url="products[0].imageUrl"
        :country="products[0].country"
        :name="products[0].name"
        :count="products[0].count"
        :single-price="products[0].singlePrice"
        :is-display-without-price="true"
      />
    </div>

    <div :class="b('shop-about-block')">
      <div :class="b('shop-about-block-rates')">
        <span :class="b('primary-text')">О магазине</span>
        <div>
          <SvgIcon name="star20" :width="'16px'" :height="'16px'" />
          {{ averageRating }}
          <span :class="b('secondary-text')"
            >• <u>{{ feedbackNum }} отзывов</u></span
          >
        </div>
      </div>

      <OrderRegisterShopAddressBlock />

      <div :class="b('shop-about-block-contacts')">
        <span :class="b('primary-text')">+7 (495) 149-97-79</span>
        <span :class="b('secondary-text')">Ежедневно 9:00—18:00</span>
      </div>

      <div>
        <img
          src="@/assets/images/paymentType/card.png"
          alt="card"
          width="97px"
        />
        &nbsp;
        <img
          src="@/assets/images/paymentType/cash.png"
          alt="card"
          width="131px"
        />
      </div>
    </div>

    <div :class="b('shop-road-block')">
      <span :class="b('primary-text')">Как добраться</span>

      <span>
        Есть 5 направлений с которых можно доехать на личном транспорте:
      </span>

      <div :class="b('destinations')">
        <div v-for="i in 5" :key="i">
          <span :class="b('primary-text')">{{ i }}-ое направление:</span> Въезд
          со со стороны Проектируемого проезда № 4037, после ветеринарной
          клиники налево на территорию строительного двора. Если ехать в
          обратном направлении Проектируемого проезда, то, не доезжая
          ветеринарной клиники, повернуть направо на территорию строительного
          двора. Парковка находится как на территории строительного магазина,
          так и возле магазина, перед главным входом.
        </div>
      </div>
    </div>

    <OrderRegisterShopFeedBacksBlock />

    <UiButton
      :size="BtnSizes.Expends"
      type="button"
      :name="'Смотреть все отзывы'"
      :color="BtnColors.GhostLavender"
      @click="
        isDesktop
          ? (isModalFeedbacksDesktopOpened = true)
          : (isModalFeedbacksMobileOpened = true)
      "
    />

    <div :class="b('shop-info-block')">
      <span :class="b('secondary-text', { little: true })">
        Лицензия: 77РПА0017004 действует с 05.07.2024 до 04.07.2029 ООО
        «Прошянский коньячный завод», ИНН 5029113285, лицензия: 50РПА0020372 от
        16.04.2024 119435, МО, г. Пушкино, территория 33-й км автодороги М8
        Холмогоры, строение 16/6, помещение 2
      </span>
    </div>

    <div :class="b('button-take-all')">
      <UiButton
        :size="BtnSizes.Expends"
        type="button"
        :name="'Заберу здесь'"
        :color="BtnColors.AmethystPurple"
      />
    </div>
  </div>

  <ModalDialog
    v-model:show="isModalFeedbacksDesktopOpened"
    :max-height="'600px'"
    :max-width="'600px'"
  >
    <template #content>
      <div :class="b('shop-feedback-modal')">
        <OrderRegisterShopFeedBacksBlock :modal-desktop="true" />
      </div>
    </template>
  </ModalDialog>

  <div
    v-if="isModalFeedbacksMobileOpened"
    :class="b('mobile-feedbacks-wrapper')"
  >
    <div :class="b('mobile-head-section-wrapper')">
      <div :class="b('mobile-head-section')">
        <SvgIcon
          :name="'bigArrowRight'"
          :class="b('mobile-head-section-icon-left')"
        />
        <h3>Все отзывы</h3>
      </div>
      <OrderRegisterShopFeedBacksBlock :modal-mobile="true" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useStyle } from '@/shared/lib/style';
import { SvgIcon } from '~/shared/ui/svg';
import { UiTabs } from '~/shared/ui/ui-form/tabs';
import img from '~/assets/images/product/img.png';
import { CartProductCard } from '~/features/cart-product-card';
import { UiNotification } from '~/shared/ui/ui-other/notification';
import { BtnColors, BtnSizes } from '~/shared/ui/ui-button/button/model.ts';
import { UiButton } from '~/shared/ui/ui-button/button';
import { ModalDialog } from '~/shared/ui/modal/dialog';
import { OrderRegisterShopFeedBacksBlock } from '~/pages/order-registration/map-section/components/feedbacks-block';
import { OrderRegisterShopAddressBlock } from '~/pages/order-registration/map-section/components/adress-block';

const { b } = useStyle('order-register-shop-info');

const { isDesktop } = useDevice();

const feedbackNum = 5;
const averageRating = 4.5;

const isModalFeedbacksDesktopOpened = ref(false);
const isModalFeedbacksMobileOpened = ref(false);

type TabIndex = 0 | 1;
const TABS = [
  {
    string: 'Дешевле за 13 520 ₽',
    subString: 'С 25 июля',
    mobString: 'Дешевле за 13 520 ₽',
    mobSubString: 'С 25 июля',
  },
  {
    string: 'Быстрее за 14 520',
    subString: 'Сегодня и позже',
    mobString: 'Быстрее за 14 520',
    mobSubString: 'Сегодня и позже',
  },
] as const;

// 'Дешевле за 13 520 ₽ С 25 июля',
// 'Быстрее за 14 520 ₽ Сегодня и позже',

// '<span>Дешевле за 13 520 ₽</span> <p>С 25 июля</p>',
// '<span>Быстрее за 14 520 ₽</span> <p>Сегодня и позже</p>',

const shopName = 'Красное&Белое';

const selectedTab = ref<TabIndex>(0);

const products = [
  {
    id: 0,
    imageUrl: img,
    country: 'Шотландия, Спейсайд, Купажированный, Премиум',
    name: 'Вино белое сухое «Portobello Inzolia-Pinot Grigio», 2020, 0.75 л',
    count: 2,
    singlePrice: 1450,
  },
  {
    id: 1,
    imageUrl: img,
    country: 'Шотландия, Спейсайд, Купажированный, Премиум',
    name: 'Вино белое сухое «Portobello Inzolia-Pinot Grigio», 2020, 0.75 л',
    count: 4,
    singlePrice: 1600,
  },
  {
    id: 2,
    imageUrl: img,
    country: 'Шотландия, Спейсайд, Купажированный, Премиум',
    name: 'Вино белое сухое «Portobello Inzolia-Pinot Grigio», 2020, 0.75 л',
    count: 3,
    singlePrice: 2000,
  },
  {
    id: 3,
    imageUrl: img,
    country: 'Шотландия, Спейсайд, Купажированный, Премиум',
    name: 'Вино белое сухое «Portobello Inzolia-Pinot Grigio», 2020, 0.75 л',
    count: 1,
    singlePrice: 2220,
  },
  {
    id: 4,
    imageUrl: img,
    country: 'Шотландия, Спейсайд, Купажированный, Премиум',
    name: 'Вино белое сухое «Portobello Inzolia-Pinot Grigio», 2020, 0.75 л',
    count: 5,
    singlePrice: 1100,
  },
];
</script>

<style scoped lang="scss">
$block: 'order-register-shop-info';

.#{$block} {
  font-family: Manrope, serif;
  max-width: 440px;
  display: flex;
  flex-direction: column;
  gap: 28px;
  position: relative;

  @include tablet {
    max-height: 500px;
    overflow: auto;
  }

  &__shop-info-block {
    display: flex;
    flex-direction: column;
    gap: 16px;
  }

  &__shop-feedback-modal {
    display: flex;
    flex-direction: column;
    max-height: 500px;
    gap: 16px;
  }

  &__shop-about-block {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  &__shop-about-block-rates {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  &__shop-about-block-contacts {
    display: flex;
    flex-direction: column;
  }

  &__shop-road-block {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  @include tablet {
    margin-top: 28px;
  }

  &__desktop-head-section {
    justify-content: space-between;
    align-items: start;
    display: none;

    @include tablet {
      display: flex;
    }

    > div {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
  }

  &__shop-name {
    color: color('text-pr');
    font-size: 20px;
    font-style: normal;
    font-weight: 600;
    line-height: 130%; /* 26px */
  }

  &__shop-address {
    color: color('dark-grey');
    font-size: 16px;
    font-style: normal;
    font-weight: 500;
    line-height: 140%; /* 22.4px */
    letter-spacing: 0.16px;
  }

  &__shop-products-count {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  &__primary-text {
    color: color('text-pr');
    font-size: 16px;
    font-style: normal;
    font-weight: 600;
    line-height: 140%; /* 22.4px */

    &--big {
      font-size: 24px;
      font-style: normal;
      font-weight: 700;
      line-height: 120%; /* 28.8px */
    }
  }

  &__secondary-text,
  &__shop-road-block {
    color: color('dark-grey');
    font-size: 16px;
    font-style: normal;
    font-weight: 500;
    line-height: 140%; /* 22.4px */
    letter-spacing: 0.16px;

    &--little {
      font-size: 14px;
      font-style: normal;
      font-weight: 500;
      line-height: 130%; /* 18.2px */
    }
  }

  &__destinations {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  &__button-take-all {
    position: sticky;
    bottom: 0;
    margin-top: auto;
    display: none;

    @include tablet {
      display: flex;
      background-color: color('white');
      padding-top: 15px;
      border-top: 1px solid color('low-grey');
    }
  }

  &__mobile-head-section-wrapper {
    display: flex;
    flex-direction: column;

    @include tablet {
      display: none;
    }
  }

  &__mobile-head-section {
    display: flex;
    padding: 16px;
    justify-content: center;
    align-items: center;
    gap: 8px;
    align-self: stretch;
    position: relative;

    > h3 {
      display: flex;
      gap: 8px;
      align-items: self-start;
      font-size: 18px;
      font-style: normal;
      font-weight: 600;
      line-height: 120%; /* 21.6px */
    }
  }

  &__mobile-head-section-icon-left {
    rotate: 180deg;
    position: absolute;
    left: 0;
    color: black;
  }

  &__mobile-head-section-icon-right {
    position: absolute;
    right: 0;
    color: black;
  }

  &__mobile-feedbacks-wrapper {
    position: fixed;
    top: 0;
    left: 0;
    height: 100%;
    width: 100%;
    z-index: 4000000;
    padding: 0 16px;
    background-color: color('white');
    overflow-y: auto;
    overflow-x: hidden;
  }
}
</style>
