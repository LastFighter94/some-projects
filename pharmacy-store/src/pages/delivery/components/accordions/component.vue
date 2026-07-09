<template>
  <div :class="b(true)">
    <UiAccordion :is-default-open="false" :class="b('accordion')">
      <template #header>
        <h2 :class="b('acc-title')">Претензии по товару, обмен и возврат</h2>
      </template>
      <div :class="b('acc-content')">
        <p :class="b('acc-text')">
          Необходимо проверять соответствие доставленного товара заказанному,
          целостность упаковки и внешний вид товара в присутствии курьера.
        </p>
        <p :class="b('acc-text')">
          В соответствии с ФЗ РФ от 07.02.1992 N 2300-1 (ред. от 18.07.2011) «О
          защите прав потребителей» и Постановлением Правительства РФ от от 31
          декабря 2020 г. N 2463) «Об утверждении правил продажи товаров по
          договору розничной купли-продажи, перечня товаров длительного
          пользования, на которые не распространяется требование потребителя о
          безвозмездном предоставлении ему товара, обладающими этими же
          основными потребительскими свойствами, на период ремонта или замены
          такого товара, и перечня непродовольственных товаров надлежащего
          качества, не подлежащих обмену, а так же о внесении изменений в
          некоторые акты Правительства Российской Федерации», лекарственные
          препараты; предметы личной гигиены, средства гигиены полости рта;
          инструменты, приборы и аппаратура медицинские, предметы санитарии и
          гигиены из металла, резины, текстиля и других материалов; предметы по
          уходу за детьми; линзы очковые; парфюмерно-косметические товары.
        </p>

        <div :class="b('important-container')">
          <span :class="b('primary-colored-text')">Важно!</span> Не подлежат
          возврату и обмену товары надлежащего качества, приобретенные в
          аптеках, относящиеся к Перечню непродовольственных товаров надлежащего
          качества, не подлежащих возврату или обмену согласно Постановлению
          Правительства РФ от 31 декабря 2020 г. N 2463.
        </div>

        <p :class="b('acc-text')">
          Покупателям рекомендуется ознакомиться с характеристиками товара,
          информацией о показаниях и противопоказаниях, побочных эффектах до
          момента покупки. Описание интересующего вас товара присутствует на
          нашем сайте: www.gz.ru
        </p>
      </div>
    </UiAccordion>

    <UiAccordion :is-default-open="false" :class="b('accordion')">
      <template #header>
        <h2 :class="b('acc-title')">Общие правила</h2>
      </template>
      <div :class="b('acc-content')">
        <p :class="b('acc-text')">
          В соответствии с Правилами продажи товаров дистанционным способом<br />
          (утв. постановлением Правительства РФ от 16 мая 2020 г. N 697),
          продавец обязан:
        </p>

        <ul :class="b('common-rules-list')">
          <li
            v-for="(rule, index) in commonRules"
            :key="rule"
            :class="b('common-rule')"
          >
            <div :class="b('common-rule-index')">{{ index + 1 }}</div>
            <p :class="b('common-rule-text')" v-html="rule" />
          </li>
        </ul>
      </div>

      <div :class="b('acc-content')">
        <UiIcon
          :class="b('exclamation-icon')"
          :name="IconName.EXCLAMATION_MARK_DELIVERY"
          width="67"
          height="67"
          type="solid"
          is-filled
        />
        <p :class="b('acc-text')">
          В соответствии с п. 5 Правил не допускается продажа дистанционным
          способом алкогольной продукции, а также товаров, свободная реализация
          которых запрещена или ограничена законодательством Российской
          Федерации.
        </p>
        <p :class="b('acc-text')">
          Указом Президента РФ от 22.02.1992 N 179 утвержден Перечень продукции
          и отходов производства, свободная реализация которых запрещена, в
          который включены «Лекарственные средства, за исключением лекарственных
          трав».
        </p>
        <p :class="b('acc-text')">
          Вместе с тем согласно п. 5 Правил продажи отдельных видов товаров
          (утв. постановлением Правительства РФ от 31 декабря 2020 г. N 2463)
          при осуществлении розничной торговли в месте нахождения покупателя вне
          торговых объектов путем непосредственного ознакомления покупателя с
          товаром: на дому, по месту работы и учебы, на транспорте, на улице и в
          иных местах (далее именуется - разносная торговля) не допускается
          продажа продовольственных товаров (включая БАД, которые являются
          специализированной пищевой продукцией), лекарственных препаратов,
          медицинских изделий.
        </p>
      </div>
    </UiAccordion>

    <NuxtLink :to="routerPath.expressDelivery()" :class="b('acc-title-link')">
      Как оформить заказ с доставкой?
    </NuxtLink>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '@/shared/lib/style';
import { UiAccordion } from '@/shared/ui/accordion';
import { commonRules } from '@/pages/delivery/model';
import { IconName, UiIcon } from '@/shared/ui/icon';
import { routerPath } from '@/router';

const { b } = useStyle('delivery-accordions');
</script>

<style scoped lang="scss">
$block: delivery-accordions;

.#{$block} {
  padding-left: 27.5px;

  &__accordion {
    width: 100%;
    max-width: none;

    :deep(.ui-accordion__header) {
      color: color(primary);
      justify-content: flex-start;
      gap: 20px;
      width: fit-content;
      padding-left: 0;
    }

    :deep(.ui-accordion__body) {
      padding: 0;
    }
  }

  &__acc-title,
  &__acc-title-link {
    @include fontMedH3;
    text-decoration: underline;
    color: color(primary);

    @include hover {
      text-decoration: none;
    }
  }

  &__acc-title-link {
    display: block;
    margin: 10px 0 30px 0;
    width: fit-content;
  }

  &__acc-content {
    padding: 20px;
    border: 1px solid color(grey-concrete);
    margin-bottom: 20px;
  }

  &__acc-text {
    margin-bottom: 10px;
  }

  &__important-container {
    background: color(grey-concrete);
    padding: 10px;
    width: 100%;
    margin-bottom: 10px;
  }

  &__primary-colored-text {
    color: color(primary);
  }

  &__common-rules-list {
    list-style-type: none;
    padding: 0;
    width: 100%;
  }

  &__common-rule {
    width: 100%;
    padding: 10px 0;
    border-bottom: 1px solid color(grey-concrete);
    display: flex;
    gap: 30px;
    margin-bottom: 10px;
  }

  &__common-rule-index {
    @include fontReg13;
    background: color(primary);
    border-radius: 50%;
    display: flex;
    justify-content: center;
    align-items: center;
    color: color(white-light);
    width: 30px;
    height: 30px;
    flex-shrink: 0;
  }

  &__exclamation-icon {
    color: color(primary);
    float: left;
    margin-right: 10px;
  }
}
</style>

<style lang="scss">
.delivery-accordions__sub-text {
  margin-left: 40px;
}
</style>
