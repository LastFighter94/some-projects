<template>
  <div :class="b('container')">
    <h2 :class="b('title')">
      Как и зачем Аптечная сеть 36,6 использует файлы cookie?
    </h2>
    <p :class="b('description')">
      На нашем сайте и в мобильном приложении мы используем cookie-файлы, чтобы
      совершенствовать сервис для вас. Для обеспечения корректного
      взаимодействия на сайте пользователь признает, что согласен на
      использование файлов cookie и ознакомлен с политикой в отношении них.
    </p>
    <h3 :class="b('subtitle')">Что такое cookie?</h3>
    <p :class="b('description')">
      Cookie – это небольшие файлы с данными, которые сохраняются на ваш
      компьютер или мобильное устройство веб-сервисом/браузером. Без
      использования cookie невозможно нормальное функционирование
      интернет-ресурсов. Все Персональные данные, которые могут быть получены в
      связи с использованием cookie, обрабатываются в соответствии с нашей
      политикой обработки персональных данных.
    </p>
    <h5 :class="b('short-description')">
      Какие виды cookie использует Аптечная сеть 36,6?
    </h5>
    <div
      v-for="type in getCookieTypes"
      :key="type.id"
      :class="b('types')"
      :count="type.id"
    >
      <strong :class="b('types-title')">{{ type.title }}</strong>
      <span :class="b('description')">{{ type.description }}</span>
    </div>
    <h5 :class="b('short-description')">
      Также принято выделять файлы cookie по их целевому назначению:
    </h5>
    <div
      v-for="type in getAdditionalCookieTypes"
      :key="type.id"
      :class="b('types-additional')"
    >
      <strong :class="b('types-additional-title')">{{ type.title }}</strong>
      <span :class="b('description')">{{ type.description }}</span>
    </div>
    <div :class="b('section')">
      <h3 :class="b('subtitle')">
        Зачем Аптечная сеть 36,6 использует файлы cookie?
      </h3>
      <p :class="b('description')">
        В первую очередь, для оптимизации вашей работы с сайтом (файлы позволяют
        запомнить сделанный вами выбор и предоставить вам лучшее
        онлайн-предложение).
      </p>
      <p :class="b('short-description')">
        Обращаем ваше внимание на то, что файлы cookie не несут угрозы
        безопасности вашим данным.
      </p>
    </div>
    <div :class="b('section')">
      <h3 :class="b('subtitle')">
        Можете ли вы управлять cookie и удалять их?
      </h3>
      <p :class="b('description')">
        Да, вы можете управлять и контролировать ваши файлы cookie. При этом
        обращаем ваше внимание на то, что в случае отказа от cookie все
        персонализированные настройки будут сброшены.
      </p>
      <p :class="b('short-description')">
        Наиболее простой и оптимальный способ – использования настроек браузера.
      </p>
    </div>
    <div :class="b('section')">
      <h3 :class="b('subtitle')">Сроки хранения файлов cookie.</h3>
      <p :class="b('description')">
        Файлы cookie будут храниться на вашем устройстве в течение периода,
        необходимого для достижения их цели, после чего они будут автоматически
        удалены с вашего устройства. Для различных видов файлов cookie срок
        хранения на вашем устройстве может отличаться.
      </p>
      <p :class="b('short-description')">
        Инструкции по настройке cookie есть для каждого браузера.
      </p>
      <p :class="b('short-description')">
        Условия настоящей политики могут меняться, мы рекомендуем регулярно
        следить за обновлением данного документа.
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '@/shared/lib/style';

const getCookieTypes = [
  {
    id: 1,
    title: 'Постоянные',
    description:
      '. Такие файлы хранятся до окончания их срока действия или пока вы их не удалите.',
  },
  {
    id: 2,
    title: 'Сессионные',
    description:
      '. Такой вид файлов хранится только на протяжении вашего сеанса в браузере и при закрытии удаляется.',
  },
  {
    id: 3,
    title: 'Сторонние',
    description:
      '. Вид файлов, которые принадлежит стороннему домену, отличающемуся от домена в адресной строке сайта. Наиболее часто, такие cookie используются, когда веб-страница содержит контент с внешних веб-сайтов.',
  },
];

const getAdditionalCookieTypes = [
  {
    id: 1,
    title: 'Обязательные',
    description:
      '. Без таких cookie невозможна корректная работа сайта. Вы можете отключить их при помощи настроек своего браузера, при этом сайт или его компоненты будут работать некорректно.',
  },
  {
    id: 2,
    title: 'Функциональные',
    description:
      '. Такой вид cookie помогает в осуществлении навигации по сайту что позволяет использовать функционал веб-страницы.',
  },
  {
    id: 3,
    title: 'Рекламные',
    description:
      '. Данный вид cookie используется в первую очередь в маркетинговых целях, помогая нам предложить Вам лучшие персонализированные предложения.',
  },
  {
    id: 4,
    title: 'Аналитические',
    description:
      '. Такие cookie файлы используются для сбора статистических сведений о работе с сайтом. ',
  },
];

const { b } = useStyle('cookie-366');
</script>

<style scoped lang="scss">
$block: 'cookie-366';

.#{$block} {
  &__container {
    padding: 15px 30px;

    @include tablet {
      padding: 20px 30px;
    }
  }

  &__title {
    @include fontH2;
    margin-bottom: 10px;

    @include tablet {
      margin-top: 20px;
      line-height: 36px;
    }
  }

  &__description {
    @include fontCapture(19px);

    @include tablet {
      @include fontRegular;
    }
  }

  &__subtitle {
    @include fontBoldCapture(19px);
    margin: 10px 0;

    @include tablet {
      @include fontBoldRegular;
    }
  }

  &__short-description {
    margin: 10px 0;
    @include fontCapture(19px);

    @include tablet {
      @include fontRegular;
    }
  }

  &__types {
    &::before {
      @include fontSmall;
      content: attr(count);
      color: #fff;
      background: color(primary);
      line-height: 30px;
      width: 30px;
      height: 30px;
      border-radius: 50%;
      display: inline-block;
      text-align: center;
      margin: 3px 10px 3px 0;
    }
    &-title {
      @include fontBoldCapture(19px);

      @include tablet {
        @include fontBoldRegular;
      }
    }
  }

  &__types-additional {
    &::before {
      width: 5px;
      height: 5px;
      background: color(primary);
      content: ' ';
      display: inline-block;
      margin-right: 10px;
      margin-top: -3px;
      vertical-align: middle;
      border-radius: 50%;
    }

    &-title {
      @include fontBoldCapture(19px);

      @include tablet {
        @include fontBoldRegular;
      }
    }
  }
}
</style>
