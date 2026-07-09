<template>
  <div :class="b('container')">
    <h2 :class="b('title')">Доставка заказов</h2>

    <table :class="b('table')">
      <tr>
        <th :class="b('header-cell')">Способ доставки</th>
        <th :class="b('header-cell')">Стоимость</th>
      </tr>
      <tr>
        <td :class="b('reg-cell')">
          Самовывоз из 400
          <NuxtLink :class="b('link')" :to="routerPath.aptekiMap()">
            Аптек
          </NuxtLink>
        </td>
        <td :class="b('free-cell')">БЕСПЛАТНО</td>
      </tr>
      <tr>
        <td :class="b('reg-cell')">Доставка до дома</td>
        <td :class="b('reg-cell')">от 200 руб.</td>
      </tr>
    </table>

    <h3 :class="b('subtitle')">Условия</h3>
    <ul :class="b('conditions-list')">
      <li :class="b('condition')">
        <UiIcon
          :class="b('check-icon')"
          :name="IconName.CHECKBOX_ARROW"
          width="11"
          height="11"
        />
        Доставка осуществляется в течение 1-2 часов
      </li>

      <li :class="b('condition')">
        <UiIcon
          :class="b('check-icon')"
          :name="IconName.CHECKBOX_ARROW"
          width="11"
          height="11"
        />
        Вы можете забрать заказ самостоятельно
      </li>

      <li :class="b('condition')">
        <UiIcon
          :class="b('check-icon')"
          :name="IconName.CHECKBOX_ARROW"
          width="11"
          height="11"
        />
        Вы можете оформить доставку по адресу в удобное для вас время
      </li>
    </ul>

    <NuxtLink :class="b('title-link')">
      Как оформить заказ с курьерской доставкой на сайте
      <UiIcon
        :class="b('arrow-icon')"
        :name="IconName.ARROW_366_DELIVERY"
        width="16"
        height="8"
      />
    </NuxtLink>

    <h1 :class="b('large-title')">
      Почему доставка 366.ru? Цены, удобство, ассортимент!
    </h1>

    <ul :class="b('advantages-list')">
      <li
        v-for="advantage in advantagesList366"
        :key="advantage.title"
        :class="b('advantage')"
      >
        <div :class="b('advantage-icon-container')">
          <UiIcon
            :class="b('advantages-icon')"
            :name="advantage.icon as IconName"
            width="58"
            height="58"
          />
        </div>
        <div :class="b('advantage-text')">
          <h4 :class="b('advantage-title')">{{ advantage.title }}</h4>
          <p
            v-if="advantage.description"
            :class="b('advantage-description')"
            v-html="advantage.description"
          />
        </div>
      </li>
    </ul>

    <h1 :class="b('large-title')">
      Отказаться от доставленного заказа и его оплаты возможно в следующих
      случаях:
    </h1>
    <ul :class="b('cases-failure-list')">
      <li :class="b('case-failure')">
        <span :class="b('case-failure-text')"
          >Доставленный товар не соответствует заказанному.</span
        >
        >
      </li>
      <li :class="b('case-failure')">
        <span :class="b('case-failure-text')"
          >Товар поврежден вследствие нарушения целостности упаковки.</span
        >
      </li>
      <li :class="b('case-failure')">
        <span :class="b('case-failure-text')"
          >При отказе по предоплаченным заказам деньги возвращаются на
          счет.</span
        >
      </li>
      <li :class="b('case-failure')">
        <span :class="b('case-failure-text')"
          >Отказаться можно только от заказа целиком.</span
        >
        >
      </li>
    </ul>

    <h1 :class="b('large-title')">Помощь</h1>
    <ul :class="b('conditions-list')">
      <li :class="b('help-case')">
        <UiIcon
          :class="b('help-check-icon')"
          :name="IconName.CHECKBOX_ARROW"
          width="11"
          height="11"
        />
        Возврат товара после оплаты производится только в случаях и в порядке,
        предусмотренных Законом РФ «О защите прав потребителей» № 2300-1 от
        07.02.1992, постановлением Правительства РФ от 31.12.2023 № 2463 "Об
        утверждении Правил продажи товаров по договору розничной купли-продажи,
        перечня товаров длительного пользования, на которые не распространяется
        требование потребителя о безвозмездном предоставлении ему товара,
        обладающего этими же основными потребительскими свойствами, на период
        ремонта или замены такого товара, и перечня непродовольственных товаров
        надлежащего качества, не подлежащих обмену, а также о внесении изменений
        в некоторые акты Правительства Российской Федерации"
      </li>

      <li :class="b('help-case')">
        <UiIcon
          :class="b('help-check-icon')"
          :name="IconName.CHECKBOX_ARROW"
          width="11"
          height="11"
        />
        Во избежание недоразумений проверяйте правильность комплектации заказа в
        присутствии курьера. Необходимо вскрыть упаковку, проверить
        комплектность, ассортимент заказа, внешний вид, упаковку, количество,
        срок годности товаров.
      </li>

      <li :class="b('help-case')">
        <UiIcon
          :class="b('help-check-icon')"
          :name="IconName.CHECKBOX_ARROW"
          width="11"
          height="11"
        />
        <p>
          Доставка заказов доступна только для безрецептурных лекарств,
          медицинской техники, товаров для дома и красоты, бытовой химии и
          сопутствующих товаров.<br />
          Доставка лекарственных препаратов отпускаемым по рецепту,
          осуществляется в рамках эксперимента в период с 1 марта 2023 года до 1
          марта 2026 года в городе Москва и Московской области в в соответствии
          с
          <NuxtLink to="#" :class="b('text-link')">
            Приказом Министерства здравоохранения РФ от 1 февраля 2023 г. N 36н
          </NuxtLink>
          .<br />
          <br />
          <NuxtLink to="#" :class="b('text-link')">
            Постановления Правительства Российской Федерации от 22 февраля 2023
            2023 года № 292 «Об утверждении Положения о порядке проведения
            эксперимента по осуществлению розничной торговли лекарственными
            препаратами для медицинского применения, отпускаемым и по рецепту на
            лекарственный препарат, дистанционным способом»
          </NuxtLink>
        </p>
      </li>

      <li :class="b('help-case')">
        <UiIcon
          :class="b('help-check-icon')"
          :name="IconName.CHECKBOX_ARROW"
          width="11"
          height="11"
        />
        Максимальный вес заказа не должен превышать 20 кг, габариты — не более
        120 см, радиус доставки — не более 15 км от адреса клиента.
      </li>

      <li :class="b('help-case')">
        <UiIcon
          :class="b('help-check-icon')"
          :name="IconName.CHECKBOX_ARROW"
          width="11"
          height="11"
        />
        Любые вопросы, связанные с оформлением и исполнением заказа, вы можете
        задать по телефону +7 (800) 700-3-660 или через
        <NuxtLink :to="routerPath.feedback()" :class="b('text-link')">
          форму обратной связи сайта
        </NuxtLink>
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '@/shared/lib/style';
import { routerPath } from '@/router';
import { IconName, UiIcon } from '@/shared/ui/icon';
import { advantagesList366 } from '@/pages/delivery/model';

const { b } = useStyle('delivery-366');
</script>

<style scoped lang="scss">
$block: delivery-366;

.#{$block} {
  &__container {
    padding: 15px 30px;

    @include tablet {
      padding: 20px 0;
    }
  }

  &__title {
    @include fontH2;
    line-height: 36px;
    margin-bottom: 34px;
  }

  &__table {
    border-collapse: collapse;
    width: 100%;
    max-width: 644px;
    min-width: 265px;
    margin: 10px 0 30px 0;
  }

  &__reg-cell,
  &__header-cell,
  &__free-cell {
    padding: 3% 3%;
    border: 1px solid color(grey-light-silver);
    text-align: center;
    vertical-align: middle;
  }

  &__reg-cell,
  &__free-cell {
    @include fontBolderCapture;
    line-height: 36px;

    @include tablet {
      @include fontBolderRegular;
      line-height: 36px;
    }
  }

  &__free-cell {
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

  &__subtitle {
    @include fontMedH3;
    line-height: 31px;
    margin-bottom: 16px;
  }

  &__link,
  &__title-link,
  &__text-link {
    color: color(primary);
    text-decoration: underline;
    width: fit-content;

    @include hover {
      color: color(secondary);
    }
  }

  &__title-link {
    @include fontRegularH3;
    line-height: 24px;
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 80px;
  }

  &__conditions-list {
    list-style-type: none;
    padding: 0;
    margin-bottom: 38px;
  }

  &__condition {
    display: flex;
    gap: 12px;
    align-items: center;
    margin-bottom: 12px;
  }

  &__check-icon,
  &__help-check-icon {
    flex-shrink: 0;
    color: color(primary);
  }

  &__large-title {
    @include fontMedH2;
    line-height: 34px;
    margin-bottom: 20px;
  }

  &__advantages-list {
    list-style-type: none;
    padding: 0;
    margin-bottom: 27px;
    display: flex;
    justify-content: space-between;
    flex-wrap: wrap;

    @include tablet {
      flex-wrap: nowrap;
    }
  }

  &__condition {
    margin-bottom: 15px;
  }

  &__advantage-icon-container {
    height: 68px;
    width: 68px;
    display: flex;
    justify-content: center;
    align-items: center;
    background: color(grey-wild-sand);
    border-radius: 50%;
    flex-shrink: 0;
  }

  &__advantages-icon {
    color: color(teal-green);
  }

  &__advantage-text {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  &__advantage-title {
    @include fontBoldRegular;
    line-height: 18px;
    margin-top: 10px;
  }

  &__advantage-description {
    @include fontCapture;
    line-height: 18px;
    margin-bottom: 10px;
  }

  &__advantage {
    display: flex;
    align-items: center;
    gap: 20px;
    min-width: 218px;
    margin-bottom: 15px;

    @include tablet {
      width: 32%;
    }
  }

  &__cases-failure-list {
    padding-left: 20px;
    color: color(primary);
    margin-bottom: 20px;
  }

  &__case-failure {
    margin-bottom: 5px;
  }

  &__case-failure-text {
    color: color(black-dark);
  }

  &__help-case {
    display: flex;
    gap: 12px;
    margin-bottom: 12px;
  }

  &__help-check-icon {
    margin-top: 6px;
  }

  &__text-link {
    color: color(primary);
    display: inline;
  }
}
</style>
