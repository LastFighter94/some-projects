<template>
  <div :class="b()">
    <h1 :class="b('title')">Дарите заботу!</h1>
    <h3 :class="b('description')">
      Специально для тех, кому сложно угодить. Теперь Ваши близкие смогут сами
      выбрать подарок – нужное лекарство или витамины, тонометр или ингалятор,
      крем для лица или бутылочку для младенца и другие полезные товары для
      здоровья и красоты.
    </h3>
    <h3 :class="b('description')">
      Выбирайте электронный подарочный сертификат ГОРЗДРАВ на 500₽, 1000₽,
      1500₽, 2000₽, 3000₽, 5000₽ или 10 000₽.
    </h3>
    <h3 :class="b('description')">
      С его помощью можно оплатить товары любых категорий: лекарства, витамины и
      БАД, продукты для здорового питания, косметику, медтехнику, детские товары
      и многое другое
    </h3>
    <p :class="b('buy-certificates')">
      Покупайте подарочные сертификаты
      <a
        :class="b('buy-certificates-link')"
        href="https://egift.mgc-loyalty.ru/gorzdrav/landing"
      >онлайн</a>
      или в
      <a
        :class="b('buy-certificates-link')"
        href="https://gorzdrav.org/medias/-.pdf?context=bWFzdGVyfGltYWdlc3w0NTA4MDB8YXBwbGljYXRpb24vcGRmfGhkMS9oNGEvMTAzNTk1MjEwODM0MjIv0KHQv9C40YHQvtC6INCw0L_RgtC10LoucGRmfGYzNDJhMDYzZDdlMDFjZjc1NjM5MjQ4OGI2ZDljN2EzZmQ3OGQyMzkxY2ZhYjQ5MTE2MmZkZjY5YmZjNGNiYjE"
      >аптеках</a>
    </p>
    <div :class="b('cards')">
      <CertificatesCard
        v-for="cardData in certificatesCardDataGz"
        :key="cardData.id"
        :data="cardData"
      />
    </div>
    <p :class="b('buy-certificates')">
      Если у вас остались вопросы или вы хотите уточнить правила использования
      подарочного сертификата, позвоните нам по телефону 8 800 700-9-300 или
      <NuxtLink to="/feedback" :class="b('buy-certificates-link')">
        напишите
      </NuxtLink>
    </p>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '@/shared/lib/style';
import { CertificatesCard } from '@/pages/certificates/components/card';
import { certificatesCardDataGz } from '@/pages/certificates/model';

const { b } = useStyle('certificates-body-gz');
</script>

<style scoped lang="scss">
.certificates-body-gz {
  padding: 0 15px;
  margin-bottom: 50px;

  @include tablet {
    padding: 28px 40px;
  }
  &__title {
    font-size: 22px;
    font-weight: 700;
    line-height: 30px;
    margin: 15px 0 10px;

    @include tablet {
      font-size: 34px;
      height: 80px;
      margin: 20px 0 10px;
      line-height: normal;
    }
  }

  &__buy-certificates {
    @include fontBoldCapture;
    color: #009133;
    margin-bottom: 5px;

    @include tablet {
      @include fontBoldRegular;
      color: color(black-dark);
      margin-bottom: 22px;
    }
  }

  &__buy-certificates-link {
    color: color(primary);
    text-decoration: none;
  }

  &__description {
    @include fontCapture;
    margin: 0 0 10px;
    font-weight: normal;
    line-height: 19px;

    @include tablet {
      @include fontRegular;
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

    @include tablet {
      margin-bottom: 40px;
    }
  }
}
</style>
