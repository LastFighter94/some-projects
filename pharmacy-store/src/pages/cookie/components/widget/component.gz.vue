<template>
  <div :class="b('container')">
    <h2 :class="b('title')">Политика в отношении файлов cookie</h2>
    <div :class="b('section')">
      <p :class="b('description')">
        С мая 2018 года действуют общие правила по защите персональных данных
        The EU General Data Protection Regulation (GDPR).
      </p>
      <p :class="b('description')">
        Цель GDPR — обеспечить безопасность персональных данных граждан, вне
        зависимости от их физического месторасположения.
      </p>
      <p :class="b('description')">
        Файлы cookie используются для оптимизации работы с сайтом. Данные файлы
        позволяют запомнить сделанный вами выбор (например, выбор города, в
        котором вы находитесь) для того, чтобы предоставить вам лучшее
        онлайн-предложение.
      </p>
      <p :class="b('description')">
        Важно: файлы cookie не несут угрозы безопасности вашим данным.
      </p>
    </div>
    <div :class="b('section')">
      <h4 :class="b('subtitle')">Что такое cookie?</h4>
      <p :class="b('description')">
        Файлы cookie - это небольшие файлы с данными, которые сохраняются на
        вашем компьютере или мобильном устройстве, веб-сервисом/браузером при
        посещении веб-сайта. Файлы cookie широко используются владельцами
        веб-сайтов для того, чтобы их веб-сайты работали более эффективно.
      </p>
    </div>
    <div :class="b('section')">
      <h4 :class="b('subtitle')">Какие cookie используются?</h4>
      <p :class="b('description')">
        Мы используем файлы cookie и аналогичные технологии, которые
        подразделяются на следующие категории:
      </p>
      <div v-for="type in getCookieTypes" :key="type.id" :class="b('type')">
        <div :class="b('type-top')">
          <span :class="b('type-sign')" />
          <h4 :class="b('type-title')">{{ type.title }}</h4>
        </div>
        <p :class="b('description')">
          {{ type.description }}
        </p>
      </div>
    </div>
    <div :class="b('section')">
      <h4 :class="b('subtitle')">
        Какие типы cookie используются и какова цель их использования?
      </h4>
      <div
        v-for="type in getAdditionalCookieTypes"
        :key="type.id"
        :class="b('type')"
      >
        <div :class="b('type-top')">
          <span :class="b('type-sign')" />
          <h4 :class="b('type-title-light')">Тип cookies:</h4>
          <strong :class="b('type-subtitle')">{{ type.title }}</strong>
        </div>
        <p :class="b('description')">
          <strong :class="b('type-title')">Цель использования:</strong>
          {{ type.description }}
        </p>
        <p v-if="type.subDescription" :class="b('description')">
          {{ type.subDescription }}
        </p>
      </div>
    </div>
    <div :class="b('section')">
      <h4 :class="b('subtitle')">Какой срок хранения файлов cookie?</h4>
      <p :class="b('description')">
        Для различных видов файлов cookie срок хранения на вашем устройстве
        может отличаться. Как правило, файлы cookie будут храниться на вашем
        устройстве в течение периода, необходимого для достижения их цели, после
        чего они будут автоматически удалены с вашего устройства.
      </p>
    </div>
    <div :class="b('section')">
      <h4 :class="b('subtitle')">Как управлять файлами cookie?</h4>
      <p :class="b('description')">
        Вы можете управлять и контролировать ваши файлы cookie используя
        настройки браузера. При этом обращаем ваше внимание на то, что в случае
        отказа от cookie все персонализированные настройки будут сброшены.
      </p>
    </div>
    <div :class="b('section')">
      <p :class="b('description')">
        Условия настоящей политики могут меняться, мы рекомендуем регулярно
        следить за обновлением данного документа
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
      'Такие файлы хранятся до окончания их срока действия или пока вы их не удалите.',
  },
  {
    id: 2,
    title: 'Сессионные',
    description:
      'Такой вид файлов хранится только на протяжении вашего сеанса в браузере и при закрытии удаляются.',
  },
  {
    id: 3,
    title: 'Сторонние',
    description:
      'Такой вид файлов, которые принадлежат домену, отличающемуся от домена, указанного в адресной строке. Наиболее часто, такие cookie используются, когда веб-страница содержит контент с внешних веб-сайтов.',
  },
];

const getAdditionalCookieTypes = [
  {
    id: 1,
    title: 'Обязательные',
    description:
      ' для предоставления услуг, доступных на наших веб-сайтах, а также для использования некоторых из его функций, таких как: вход в систему,  оплата товаров или услуг, доступ к защищенным областям. ',
    subDescription:
      'Без таких cookie невозможна корректная работа сайта, они обязательны для использования всеми пользователями.',
  },
  {
    id: 2,
    title: 'Функциональные',
    description:
      'для повышения производительности и функциональности наших веб-сайтов, не являются необходимыми для их использования. Но без этих cookie некоторые функции могут стать недоступными.',
  },
  {
    id: 3,
    title: 'Рекламные',
    description:
      ' для сопоставления информации на веб-сайте и рекламе вашим интересам. В частности, как предотвращение повторного появления одного и того же объявления, обеспечение правильного отображения рекламы для рекламодателей, а также выбор рекламы, основанной на ваших интересах',
  },
  {
    id: 4,
    title: 'Аналитические',
    description:
      'для сбора информации, которая используется в обобщенной форме (иными словами, для понимания, как используются наши веб-сайты, насколько эффективны маркетинговые кампании, или чтобы помочь нам настроить наши веб-сайты под вас).',
  },
];

const { b } = useStyle('cookie-gz');
</script>

<style scoped lang="scss">
$block: 'cookie-gz';

.#{$block} {
  &__container {
    padding: 15px 10px;
    border: 1px solid color(grey-concrete);
    margin-bottom: 10px;

    @include tablet {
      padding: 20px 24px;
    }
  }

  &__title {
    @include fontBoldH3Little(30px);

    @include tablet {
      @include fontMed34;
      font-weight: 700;
      line-height: normal;
    }
  }

  &__description {
    @include fontCapture(19px);
    margin-bottom: 10px;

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

  &__section {
    margin-top: 34px;
  }

  &__type {
    margin-top: 10px;
    &-top {
      display: flex;
      align-items: center;
      margin-bottom: 10px;
    }

    &-sign {
      width: 5px;
      height: 5px;
      background: color(primary);
      border-radius: 50%;
      margin-right: 10px;
    }

    &-title {
      @include fontBoldCapture(19px);

      @include tablet {
        @include fontBoldRegular;
      }
    }

    &-title-light {
      @include fontCapture(19px);

      @include tablet {
        @include fontRegular;
      }
    }

    &-subtitle {
      @include fontBoldCapture(19px);
      margin-left: 4px;

      @include tablet {
        @include fontBoldRegular;
      }
    }
  }
}
</style>
