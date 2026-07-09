<template>
  <div :class="b(true)">
    <div :class="b('banner-section')">
      <img :src="CenterImg" alt="" :class="b('banner-section-image')" />
    </div>

    <div :class="b('container')">
      <h2 :class="b('bold-title')">
        УСПЕТЬ ДО НОВОГО ГОДА! СКИДКА 10% НА ВСЁ!
      </h2>

      <p :class="b('text')">
        Праздники наступят очень скоро! Хотим, чтобы Вы успели подготовиться к
        ним без спешки. Выбирайте подарки для здоровья и красоты себе и близким
        с ГЛАВНОЙ СКИДКОЙ ГОДА -10% НА ВСЕ ТОВАРЫ В АПТЕКЕ только 24 декабря с
        картой ВМЕСТЕ.
      </p>

      <p :class="b('text')">
        <a
          href="https://hb.vkcloud-storage.ru/media366_public/sys-master/images/hfb/h4b/13170443780126/%D0%A3%D0%97%D0%94%2012.08.25_%D0%9A%D0%B0%D0%BB%D0%B8%D0%BD%D0%B0%20%D0%A4%D0%B0%D1%80%D0%BC.pdf"
          target="_blank"
          rel="noopener noreferrer"
          :class="b('link')"
        >
          Акция действует в следующих аптеках ЛекОптТорг
        </a>
      </p>

      <p :class="b('description')">
        *Скидка -10% по акции «ОДИН ДЕНЬ – ОДИН ШАНС!» действует на весь
        аптечный ассортимент только 24.12.2025 г. при оплате покупки с
        применением бонусной карты ВМЕСТЕ в аптеке, участвующей в акции. Акция
        действует только в аптеках ЛекОптТорг, список которых размещен на сайте
        <a
          :href="`${currentSiteLink}lekopttorg/`"
          target="_blank"
          rel="noopener noreferrer"
          :class="b('link')"
        >
          {{ currentSiteLink }}lekopttorg/ </a
        >. На заказы и бронирования, оформленные на сайте
        <a
          :href="currentSiteLink"
          target="_blank"
          rel="noopener noreferrer"
          :class="b('link')"
        >
          {{ currentSiteName }}
        </a>
        и в мобильном приложении, скидка не распространяется. Скидки по акции не
        суммируются с другими скидками на товары, в том числе по социальной
        карте. При покупке акционного товара применяется максимальная скидка,
        действующая на этот товар. В день проведения акции бонусы за покупку
        могут быть только начислены. Списание бонусов в аптеках, участвующих в
        акции, в счет оплаты товаров в день проведения акции невозможно.
        Количество товара ограничено. Организатор — ООО «ЛекОптТорг» (197341, г.
        Санкт-Петербург, Коломяжский пр., дом 27, литер А, ОГРН 1097847213287,
        ИНН: 7814443325). Более подробную информацию вы можете получить на сайте
        <a
          :href="currentSiteLink"
          target="_blank"
          rel="noopener noreferrer"
          :class="b('link')"
        >
          {{ currentSiteName }} </a
        >. Организатор вправе в одностороннем порядке изменить условия акции.
        Реклама.
      </p>
    </div>

    <div :class="b('separator')" />
  </div>
</template>
<script setup lang="ts">
import { useRuntimeConfig } from 'nuxt/app';
import { useStyle } from '@/shared/lib/style';
import HeaderImg from '@/public/lekopttorg/header.png';
import CenterImg from '@/public/lekopttorg/center.png';
import { routerPath } from '@/router';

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

const { b } = useStyle('lekopttorg-widget');
</script>

<style scoped lang="scss">
$block: lekopttorg-widget;

.#{$block} {
  font-family: 'Inter', sans-serif;
  margin-bottom: 50px;

  &__title {
    @include fontSemiBoldCapture;
    line-height: 100%;
    margin-bottom: 16px;
  }

  &__text {
    @include fontCapture;
    margin: 0 0 16px;
    line-height: 100%;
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

  &__link {
    color: color('black-dark');

    @include hover {
      color: color('secondary');
    }
  }

  &__list {
    padding-left: 16px;
  }

  &__list-item {
    padding-left: 30px;
  }
}
</style>
