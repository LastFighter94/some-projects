<template>
  <div :class="b('container')">
    <div :class="b('first-block')">
      <div :class="b('table-container')">
        <h1 :class="b('title')">Доставка</h1>
        <p :class="b('slogan')">
          Оставайтесь дома! Заказывайте доставку! А мы бережно привезем все
          самое необходимое в удобное для вас время.
        </p>

        <table :class="b('table')">
          <tr>
            <th :class="b('header-cell')">Способ доставки</th>
            <th :class="b('header-cell')">Время исполнения</th>
            <th :class="b('header-cell')">Стоимость</th>
          </tr>
          <tr>
            <td :class="b('reg-cell')">
              Самовывоз из 1400
              <NuxtLink :class="b('link')" :to="routerPath.aptekiMap()">
                аптек
              </NuxtLink>
            </td>
            <td :class="b('reg-cell')">15 минут</td>
            <td :class="b('free-cell')">БЕСПЛАТНО</td>
          </tr>
          <tr>
            <td :class="b('reg-cell')">Доставка из аптеки</td>
            <td :class="b('reg-cell')">до 2 часов</td>
            <td :class="b('reg-cell')">от 240 руб.*</td>
          </tr>
        </table>

        <p :class="b('additional-info')">
          * Итоговая стоимость доставки рассчитывается в корзине при оформлении
          заказа
        </p>
        <p :class="b('additional-info')">
          ** Радиус доставки — не более 15 км от адреса клиента.
        </p>
      </div>

      <div :class="b('advantages-container')">
        <ul :class="b('advantages-list')">
          <li
            v-for="advantage in advantagesListGz"
            :key="advantage.title"
            :class="b('advantage')"
          >
            <img
              :class="b('advantages-icon')"
              :src="advantage.icon"
              width="66px"
              height="66px"
              alt="image"
            />
            <h4 :class="b('advantage-title')">{{ advantage.title }}</h4>
          </li>
        </ul>
      </div>
    </div>

    <h2 :class="b('subtitle')">Информация о доставке</h2>
    <ul :class="b('delivery-info-list')">
      <li
        v-for="info in deliveryInfo"
        :key="info.title"
        :class="b('info-item')"
      >
        <img
          :class="b('delivery-icon')"
          :src="info.icon"
          width="93px"
          height="93px"
          alt="image"
        />

        <div>
          <h4>{{ info.title }}</h4>
          <p v-if="info.description">{{ info.description }}</p>
        </div>
      </li>
    </ul>

    <div :class="b('payment-box')">
      <div :class="b('payment-icon-container')">
        <UiIcon
          :class="b('payment-icon')"
          :name="IconName.WALLET_DOLLAR"
          width="90"
          height="90"
        />
      </div>

      <div>
        <h4 :class="b('payment-title')">
          Способы оплаты заказа с курьерской доставкой:
        </h4>
        <p :class="b('payment-text')">
          Оплатить покупку вы можете онлайн с помощью банковской карты.
        </p>
      </div>
    </div>

    <DeliveryAccordions />
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '@/shared/lib/style';
import { routerPath } from '@/router';
import { IconName, UiIcon } from '@/shared/ui/icon';
import { advantagesListGz, deliveryInfo } from '@/pages/delivery/model';
import { DeliveryAccordions } from '@/pages/delivery/components/accordions';

const { b } = useStyle('delivery-gz');
</script>

<style scoped lang="scss">
$block: delivery-gz;

.#{$block} {
  &__container {
    padding: 15px 30px;

    @include tablet {
      padding: 20px 0;
    }
  }

  &__title {
    @include fontMedH1Little;
    line-height: 41px;
    margin-bottom: 10px;
  }

  &__slogan {
    @include fontBoldRegular;
    line-height: 24px;
    margin-bottom: 34px;
  }

  &__table-container {
    width: 100%;
  }

  &__table {
    border-collapse: collapse;
    width: 100%;
    margin: 10px 0 30px 0;
    border: 1px solid color(beige-gray);
  }

  &__header-cell {
    padding: 20px 20px;

    @include tablet {
      padding: 37px 20px;
    }
  }

  &__reg-cell,
  &__header-cell,
  &__free-cell {
    text-align: left;
    vertical-align: middle;
    border-left: 1px solid color(beige-gray);
  }

  &__reg-cell,
  &__free-cell {
    padding: 15px 20px;

    @include tablet {
      padding: 30px 20px;
    }
  }

  &__reg-cell {
    @include fontRegular;
  }

  &__free-cell {
    @include fontBoldRegular;
    color: color(primary);
  }

  &__header-cell {
    @include fontRegular;
    background: color(primary);
    color: color(white-light);

    @include tablet {
      @include fontRegH4;
    }
  }

  &__first-block {
    display: flex;
    gap: 30px;
    flex-wrap: wrap;

    @include tablet {
      flex-wrap: nowrap;
      gap: 55px;
    }
  }

  &__link {
    color: color(primary);
    text-decoration: none;

    @include hover {
      color: color(secondary);
    }
  }

  &__advantages-container {
    padding: 20px;
    border: 2px solid color(shamrock);
    width: 100%;
    box-sizing: border-box;

    @include tablet {
      max-width: 420px;
    }
  }

  &__advantages-list {
    list-style-type: none;
    padding: 0;
  }

  &__advantage {
    padding: 20px 0;
    border-bottom: 1px solid color(blue-gray-fon);
    display: flex;
    align-items: center;
    gap: 20px;

    &:last-child {
      border-bottom: none;
    }
  }

  &__advantages-icon {
    flex-shrink: 0;
    color: color(primary);
  }

  &__additional-info {
    @include fontRegular;
    color: color(grey-nobel);
    margin-top: 30px;
  }

  &__subtitle {
    @include fontBoldH3;
    line-height: 24px;
    margin: 40px 0 20px 0;
  }

  &__delivery-info-list {
    list-style-type: none;
    padding: 0;
    display: flex;
    gap: 30px;
    justify-content: center;
    flex-wrap: wrap;
  }

  &__info-item {
    display: flex;
    width: 100%;
    gap: 30px;
    align-items: center;

    @media only screen and (min-width: 1400px) {
      width: 30%;
    }

    @include small-desktop {
      align-items: flex-start;
    }

    @include desktop {
      max-width: 494px;
    }
  }

  &__payment-box {
    min-height: 197px;
    background: #009577;
    width: 100%;
    padding: 30px;
    display: flex;
    align-items: center;
    justify-content: flex-start;
    margin: 40px 0;
    color: color(white-light);
    gap: 30px;
  }

  &__payment-icon-container {
    width: 106px;
    height: 106px;
    border-radius: 50%;
    background: color(white-light);
    color: color(primary);
    display: flex;
    justify-content: center;
    align-items: center;
    flex-shrink: 0;
  }

  &__payment-title {
    @include fontBoldH3;
    line-height: 24px;
    margin-bottom: 10px;
  }

  &__payment-text {
    @include fontRegular;
    line-height: 24px;
  }
}
</style>
