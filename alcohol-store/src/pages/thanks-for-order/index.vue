<template>
  <UiContainer>
    <div :class="b()">
      <UiAlert
        v-if="inventoryStock"
        :class="b('alert')"
        text="Часть товаров осталась в корзине"
        danger
      />
      <BackStep :name="'Вернуться к покупкам'" />
      <h1 :class="b('title')">Спасибо за заказ!</h1>
      <Order />
      <div :class="b('wrapper')">
        <div :class="b('left')">
          <div :class="b('info')">
            <DeliveryInfo v-if="delivery" />
            <PickupInfo
              v-else
              :details="{} as OrderPickupDetails"
              :class="b('pickup-info')"
            />

            <div :class="b('column')">
              <UserInfo
                :customer="{} as OrderCustomer"
                :class="b('user-info')"
              />
              <LegalEntityInfo v-if="legalEntityPage" />
            </div>
          </div>

          <div :class="b('mobile')">
            <ThanksForOrderSidebar />
          </div>

          <div :class="b('products-block')">
            <div :class="b('row')">
              <p :class="b('order-summary')">Состав заказа</p>
              <p :class="b('product-count')">{{ products.length }} товаров</p>
            </div>
            <CartProductCard
              v-for="product in products"
              :key="product.id"
              :image-url="product.imageUrl"
              :country="product.country"
              :name="product.name"
              :count="product.count"
              :single-price="product.singlePrice"
            />
            <div v-if="inventoryStock" :class="b('inventory-stock')">
              <UiNotification
                :class="b('notification')"
                text="Не забудьте товары, которые не вошли в текущий заказ "
              />
              <CartProductCard
                v-for="product in products.slice(0, 3)"
                :key="product.id"
                :image-url="product.imageUrl"
                :country="product.country"
                :name="product.name"
                :count="product.count"
                :single-price="product.singlePrice"
              />
              <div :class="b('inventory-stock-button-container')">
                <UiButton
                  :class="b('button')"
                  name="Вернуться в корзину"
                  :size="BtnSizes.ExpendsWithHeight"
                />
              </div>
            </div>
          </div>
        </div>
        <div :class="b('right')">
          <div :class="b('desktop')">
            <ThanksForOrderSidebar />
          </div>
        </div>
      </div>
      <ThanksForOrderPersonalAccount v-if="!legalEntityPage" />
      <ProductsBlock
        v-if="!legalEntityPage"
        :id="2"
        :class="b('bestsellers')"
        :name="'Хиты продаж'"
        :products="topProducts"
      />
      <ArticlesBlock
        v-if="!legalEntityPage"
        :id="1"
        :class="b('articles')"
        :button-text="'Смотреть все статьи'"
        :name="'Статьи'"
        :options="['Все', 'Коктейли', 'Советы', 'Обзоры', 'Гиды по напиткам']"
        :items="articles || []"
      />
    </div>
  </UiContainer>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useAsyncData } from 'nuxt/app';
import { UiContainer } from '~/shared/ui/blocks/container';
import { BackStep } from '~/features/back-step';
import { Order } from '~/pages/thanks-for-order/components/order';
import { PickupInfo } from '~/features/pickup-info';
import { UserInfo } from '~/features/user-info';
import { ThanksForOrderSidebar } from '~/pages/thanks-for-order/components/sidebar';
import { CartProductCard } from '~/features/cart-product-card';
import { ThanksForOrderPersonalAccount } from '~/pages/thanks-for-order/components/personal-account';
import { ProductsBlock } from '~/features//products-block';
import { ArticlesBlock } from '~/features/articles-block';
import { LegalEntityInfo } from '~/features/legal-entity-info';
import { DeliveryInfo } from '~/features/delivery-info';
import { UiNotification } from '~/shared/ui/ui-other/notification';
import { UiAlert } from '~/shared/ui/alert';
import { UiButton } from '~/shared/ui/ui-button/button';
import { BtnSizes } from '~/shared/ui/ui-button/button/model';
import { products, topProducts } from '~/pages/thanks-for-order/model';
import { useStyle } from '~/shared/lib/style';
import { type ArticleItemData } from '~/entities/article/model';
import { articleApi } from '~/entities/article';
import { MAX_NUM_ARTICLES_IN_SLIDER } from '~/shared/config';
import type {
  OrderCustomer,
  OrderPickupDetails,
} from '~/entities/orders/model/server-model.ts';

const legalEntityPage = ref(true);
const delivery = ref(false);
const inventoryStock = ref(false);
const articles = ref<ArticleItemData[]>([]);

async function initArticle() {
  const { data } = await useAsyncData('getArticleListForMainPage', () =>
    articleApi.getList({
      page: 1,
      size: MAX_NUM_ARTICLES_IN_SLIDER,
    }),
  );
  const serverData = data.value;

  if (serverData) {
    articles.value = serverData.list;
  }
}

await initArticle();

const { b } = useStyle('thanks-for-order');
</script>

<style scoped lang="scss">
$block: 'thanks-for-order';

.#{$block} {
  &__alert {
    position: absolute;
    left: 50%;
    transform: translateX(-50%);

    @include tablet {
      top: 330px;
      right: 300px;
    }
  }

  &__title {
    color: color(dark-violet);
    font-size: 28px;
    font-weight: 700;
    line-height: 120%;

    @include tablet {
      font-size: 40px;
      line-height: 130%;
    }
  }

  &__wrapper {
    @include tablet {
      display: flex;
      gap: 40px;
    }
  }

  &__left {
    @include tablet {
      max-width: 880px;
      width: 100%;
      height: 100%;
    }
  }

  &__products-block {
    margin-top: 40px;

    @include tablet {
      margin-top: 25px;
    }
  }

  &__info {
    @include tablet {
      display: flex;
      justify-content: space-between;
      padding-bottom: 28px;
      border-bottom: 1px solid color(grey-line);
    }
  }

  &__pickup-info {
    margin-top: 20px;

    @include tablet {
      margin-top: 28px;
    }
  }

  &__user-info {
    margin-top: 29px;

    @include tablet {
      margin-top: 28px;
    }
  }

  &__row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 4px;

    @include tablet {
      max-width: 560px;
    }
  }

  &__order-summary {
    color: color(dark-violet);
    font-size: 14px;
    font-weight: 600;
    line-height: 130%;

    @include tablet {
      font-size: 16px;
      line-height: 140%;
    }
  }

  &__product-count {
    color: color(dark-grey);
    font-size: 14px;
    font-weight: 500;
    line-height: 130%;

    @include tablet {
      font-size: 16px;
      font-weight: 500;
      line-height: 140%;
    }
  }

  &__inventory-stock {
    display: flex;
    flex-direction: column;
    gap: 10px;

    @include tablet {
      gap: 16px;
    }
  }

  &__inventory-stock-button-container {
    margin-top: 16px;

    @include tablet {
      margin-top: 20px;
      max-width: 211px;
    }
  }

  &__button {
    white-space: nowrap;
  }

  &__notification {
    width: 100% !important;
  }

  &__mobile {
    @include tablet {
      display: none;
    }
  }

  &__desktop {
    display: none;
    @include tablet {
      display: block;
    }
  }

  &__bestsellers,
  &__articles {
    margin-top: 40px;

    @include small-desktop {
      margin-top: 80px;
    }
  }
}
</style>
