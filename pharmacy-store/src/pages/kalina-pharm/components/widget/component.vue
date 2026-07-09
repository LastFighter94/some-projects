<template>
  <div :class="b(true)">
    <div :class="b('banner-section last')">
      <img :class="b('banner-section-image')" :src="KalinapharmCenter" alt="" />
    </div>

    <div :class="b('container')">
      <h2 :class="b('bold-title')">ЗАБОТА СОГРЕВАЕТ</h2>

      <p :class="b('text')">
        Ваша мудрость – бесценна. Наша благодарность – осязаема. Специально для
        самых уважаемых покупателей золотого возраста мы выделили день особой
        заботы. 30 января возвращаем вам 10% от стоимости любых покупок бонусами
        на карту КАЛИНА ФАРМ. А за товары сезонного ассортимента вернём 15%
        бонусами. Полученные бонусы станут приятным подспорьем в декабре: вы
        сможете оплатить ими до половины стоимости любых покупок в наших
        аптеках.
      </p>

      <p :class="b('description')">
        *Акция «С уважением к старшим» действует 30.01.2026 г. Данная акция
        является персональным предложением только для участников программы
        лояльности старше 55 лет (возраст указан в анкете при регистрации карты
        ВМЕСТЕ) и действует при предъявлении бонусной карты ВМЕСТЕ в аптеках
        ЛекОптТорг. В день акции участник получает 15% бонусами за товары
        сезонной акции и 10% бонусами за прочие товары. Бонусы начисляются от
        стоимости товара, оплаченного наличными или банковской картой, а также
        за бронирование или заказы, оформленные в день проведения акции на сайте
        {{ currentShortSiteName }} и выкупленные в аптеке, в виде неактивных
        бонусов на бонусную карту. Дата активации бонусов на карте — 01.02.2026
        г. Бонусами можно оплатить до 50% от стоимости товара с 01 по 28 февраля
        2026 г. при покупках в аптеках ЛекОптТорг. Бонусы по акции не
        списываются за бронирование и заказы, оформленные на сайте
        {{ currentShortSiteName }}. Неиспользованные бонусы сгорают 01.03.2026
        г. Количество товара ограничено. Подробную информацию о перечне товаров
        сезонной акции, уточняйте у фармацевта в аптеке. При предъявлении карты
        ВМЕСТЕ условия иных бонусных/дисконтных программ не действуют.
        Организатор акции — ООО «ЛекОптТорг» (197341, г. Санкт-Петербург,
        Коломяжский пр., дом 27, литер А, ОГРН 1097847213287, ИНН: 7814443325).
        Более подробную информацию вы можете получить на сайте
        {{ currentShortSiteName }}. Организатор вправе в одностороннем порядке
        изменить условия акции. Реклама.
      </p>
    </div>

    <div :class="b('separator')" />

    <div :class="b('banner-section last')">
      <img :class="b('banner-section-image')" :src="KalinapharmHeader" alt="" />
    </div>

    <div :class="b('container')">
      <h2 :class="b('bold-title')">ЗИМА – ВРЕМЯ СИЛЫ!</h2>

      <p :class="b('text')">
        Чтобы энергия била через край, а дни были наполнены радостью, только
        один день – 27 января получите скидку 10% на любую покупку с картой
        Калина Фарм в аптеке.
      </p>

      <p :class="b('text')">
        <a
          href="https://hb.vkcloud-storage.ru/media366_public/sys-master/images/hfb/h4b/13170443780126/%D0%A3%D0%97%D0%94%2012.08.25_%D0%9A%D0%B0%D0%BB%D0%B8%D0%BD%D0%B0%20%D0%A4%D0%B0%D1%80%D0%BC.pdf"
          target="_blank"
          rel="noopener noreferrer"
          :class="b('link')"
        >
          Акция действует в следующих аптеках КАЛИНА ФАРМ
        </a>
      </p>

      <p :class="b('description')">
        *Скидка -10% по акции «ОДИН ДЕНЬ – ОДИН ШАНС!» действует на весь
        аптечный ассортимент только 27.01.2026 г. при оплате покупки с
        применением бонусной карты КАЛИНА ФАРМ в аптеке, участвующей в акции.
        <a
          href="https://hb.vkcloud-storage.ru/media366_public/sys-master/images/hfb/h4b/13170443780126/%D0%A3%D0%97%D0%94%2012.08.25_%D0%9A%D0%B0%D0%BB%D0%B8%D0%BD%D0%B0%20%D0%A4%D0%B0%D1%80%D0%BC.pdf"
          target="_blank"
          rel="noopener noreferrer"
          :class="b('link')"
        >
          Акция действует в следующих аптеках Калина Фарм.
        </a>
        На заказы и бронирования, оформленные на сайте
        {{ currentShortSiteName }}, скидка не распространяется. Скидки по акции
        не суммируются с другими скидками на товары, в том числе по социальной
        карте. При покупке акционного товара применяется максимальная скидка,
        действующая на этот товар. В день проведения акции бонусы за покупку
        могут быть только начислены. Списание бонусов в аптеках, участвующих в
        акции, в счет оплаты товаров в день проведения акции невозможно.
        Количество товара ограничено. Организатор акции ООО «Калина Фарм»
        (173002, Новгородская область, город Великий Новгород, Воскресенский
        бульвар, дом 8; ИНН 5321137817; ОГРН 1105321000102). Организатор вправе
        в одностороннем порядке изменить условия акции. Реклама.
      </p>
    </div>

    <div :class="b('separator')" />
  </div>
</template>
<script setup lang="ts">
import { useRuntimeConfig } from 'nuxt/app';
import { useStyle } from '@/shared/lib/style';
import KalinapharmHeader from '@/public/placeholder/global/kalina-pharm/header.png';
import KalinapharmCenter from '@/public/placeholder/global/kalina-pharm/center.png';

const {
  public: { isDefaultTheme },
} = useRuntimeConfig();

const currentSiteName = computed(() => {
  return isDefaultTheme ? 'www.366.ru' : 'www.gz.ru';
});

const currentShortSiteName = computed(() => {
  return isDefaultTheme ? '366.ru' : 'gz.ru';
});

const currentSiteLink = computed(() => {
  return isDefaultTheme ? 'https://366.ru/' : 'https://gorzdrav.org/';
});

const { b } = useStyle('kalina-pharm-widget');
</script>

<style scoped lang="scss">
$block: 'kalina-pharm-widget';

.#{$block} {
  font-family: 'Inter', sans-serif;

  &__container {
    &:last-child {
      margin-bottom: 50px;
    }
  }

  &__title {
    @include fontSemiBoldCapture;
    line-height: 100%;
    margin-bottom: 16px;
  }

  &__text,
  &__new-line {
    @include fontCapture;
    margin: 0 0 16px;
    line-height: 100%;
  }

  &__new-line {
    margin-bottom: 0;
  }

  &__banner-section {
    margin: 0 0 16px 0;

    &-image {
      width: 100%;
    }
  }

  &__bold-title {
    @include fontBoldRegular;
    margin-bottom: 16px;
  }

  &__link {
    color: color(mine-shaft);

    @include hover {
      color: color('secondary');
    }
  }

  &__description {
    @include fontSmall;
    line-height: 12px;
    margin: 0 0 16px 0;
  }

  &__separator {
    width: 100%;
    height: 1px;
    background: #9a9a9e;
    margin-bottom: 10px;
  }

  &__text-link {
    color: color('black-dark');

    @include hover {
      color: color('secondary');
    }
  }

  .last {
    margin-top: 46px;
  }
}
</style>
