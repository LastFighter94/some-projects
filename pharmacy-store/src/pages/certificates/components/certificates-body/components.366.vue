<template>
  <div :class="b()">
    <h1 :class="b('title')">ПОДАРОК, КОТОРЫЙ СКАЖЕТ О ЛЮБВИ!</h1>
    <h3 :class="b('description')">
      Дарите близким, чтобы они могли выбрать себе желанные подарки для здоровья
      и красоты в аптеках 36,6, на сайте
      <nuxt-link to="/" :class="b('link')">366.ru</nuxt-link>
    </h3>
    <h3 :class="b('description')">
      С помощью сертификата можно оплатить товары любых категорий: лекарства,
      витамины и БАД, продукты для здорового питания, лечебную косметику,
      медтехнику, детские товары и многое другое.
    </h3>
    <div :class="b('cards')">
      <CertificatesCard
        v-for="cardData in certificatesCardData366"
        :key="cardData.id"
        :data="cardData"
      />
    </div>
    <p :class="b('text')">
      Если сумма покупки окажется больше номинала, можно доплатить разницу на
      кассе.
    </p>
    <p :class="b('text')">
      Воспользоваться подарочным сертификатом можно в любой аптеке 36,6, в том
      числе оплатить онлайн-заказ.
    </p>
    <p :class="b('text')">
      Если у вас остались вопросы или вы хотите уточнить правила использования
      подарочного сертификата, позвоните нам по телефону +7 (495) 797-63-36 или
      <nuxt-link to="/feedback" :class="b('link')">напишите</nuxt-link>
    </p>
    <a
      href="https://hb.bizmrg.com/media366_public/sys-master/images/ha8/hb7/12545676771358/Договор%2036%2C6.pdf"
      :class="[b('link'), b('last-link')]"
    >Полные правила использования подарочного сертификата.</a>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '@/shared/lib/style';
import { CertificatesCard } from '@/pages/certificates/components/card';
import { certificatesCardData366 } from '@/pages/certificates/model';

const { b } = useStyle('certificates-body-366');
</script>

<style scoped lang="scss">
.certificates-body-366 {
  padding: 0 15px;
  margin-bottom: 50px;

  @include tablet {
    padding: 33px 48px;
  }
  &__title {
    color: #0a54a0;
    font-size: 27px;
    font-weight: 700;
    line-height: 36px;
  }

  &__description {
    font-size: 14px;
    color: #4b4b4b;
    margin: 18px 0 16px;
    font-weight: normal;

    @include tablet {
      font-size: 18px;
      margin: 30px 0 26px;
      line-height: 24px;
    }
  }

  &__text {
    margin: 0 0 10px;
    font-size: 14px;
    line-height: 19px;
    font-weight: normal;

    @include tablet {
      @include fontRegH4;
      line-height: 24px;
    }
  }

  &__link {
    text-decoration: none;
    color: color(primary);
    font-size: 14px;
    font-weight: normal;
    line-height: 19px;

    @include hover {
      color: color(secondary);
    }

    @include tablet {
      font-size: 18px;
      line-height: 24px;
    }
  }

  &__last-link {
    @include tablet {
      display: block;
      margin-top: 30px;
    }
  }

  &__cards {
    margin-bottom: 10px;
  }
}
</style>
