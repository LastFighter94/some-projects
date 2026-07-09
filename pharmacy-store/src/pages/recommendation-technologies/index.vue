<template>
  <UiBreadcrumbs :list="breadcrumbs" />
  <UiContainer>
    <div :class="b(true)">
      <h1 :class="b('title')">
        Правила применения рекомендательных технологий на сайте
        {{ websiteName }}
      </h1>

      <p :class="b('reg-text')">
        Настоящие правила регулируют применение рекомендательных технологий на
        всех страницах сайта
        <span :class="b('site-name')">{{ websiteName }}</span> Владельцем сайта
        является ООО «АПТЕКА-А.в.е», ОГРН 1117746309526 (далее – «Общество»).
      </p>

      <p :class="b('reg-text')">
        Под рекомендательными технологиями здесь и далее понимаются
        информационные технологии предоставления информации, основанные на
        сборе, систематизации и анализе сведений, относящихся к предпочтениям
        Пользователей сети "Интернет", находящихся на территории Российской
        Федерации.
      </p>

      <p :class="b('reg-text')">
        Общество не допускает применение рекомендательных технологий, которые
        нарушают права и законные интересы граждан и организаций, а также не
        допускает применение рекомендательных технологий в целях предоставления
        информации с нарушением законодательства Российской Федерации.
      </p>

      <p :class="b('reg-text')">
        При необходимости передачи Обществу юридически значимых сообщений,
        необходимо направить ему письмо по адресу:
        <a :class="b('mail-link')" :href="`mailto:feedback@${mailPart}`">
          feedback@{{ mailPart }}
        </a>
        Для алгоритмических вычислений и машинного обучения Общество использует
        следующие полученные от Пользователей Сайта данные:
      </p>
      <ul :class="b('data-list')">
        <li :class="b('data-item')">
          <span :class="b('data-item-text')">
            Данные о любых действиях и запросах Пользователя на Сайте;
          </span>
        </li>
        <li :class="b('data-item')">
          <span :class="b('data-item-text')">
            идентификатор Пользователя, присваиваемый сайтом;
          </span>
        </li>
        <li :class="b('data-item')">
          <span :class="b('data-item-text')">идентификатор региона;</span>
        </li>
        <li :class="b('data-item')">
          <span :class="b('data-item-text')">
            посещенные страницы и их количество;
          </span>
        </li>
        <li :class="b('data-item')">
          <span :class="b('data-item-text')">идентификатор заказа;</span>
        </li>
        <li :class="b('data-item')">
          <span :class="b('data-item-text')">идентификатор товара;</span>
        </li>
        <li :class="b('data-item')">
          <span :class="b('data-item-text')">дата совершения заказа;</span>
        </li>
        <li :class="b('data-item')">
          <span :class="b('data-item-text')">цена заказа;</span>
        </li>
        <li :class="b('data-item')">
          <span :class="b('data-item-text')">размер скидки в заказе;</span>
        </li>
        <li :class="b('data-item')">
          <span :class="b('data-item-text')">
            сумма бонусов по программе лояльности в профиле и применение их в
            заказе;
          </span>
        </li>
        <li :class="b('data-item')">
          <span :class="b('data-item-text')">
            состав и количество товаров в заказе.
          </span>
        </li>
      </ul>

      <p :class="b('reg-text')">
        Рекомендательные технологии, используемые на Сайте, подбирают и
        предоставляют Пользователям Сайта информацию о товарах, которыми
        интересовался Пользователь при посещении Сайта, т.е. предоставляют
        рекомендации. Рекомендации помогают Пользователям Сайта быстрее найти
        товары, их аналоги среди всего ассортимента сайта.
      </p>

      <p :class="b('reg-text')">
        Рекомендации могут формироваться следующими способами (подходами):
      </p>
      <ul :class="b('data-list')">
        <li :class="b('data-item')">
          <span :class="b('data-item-text')">
            Подбор аналогичных и сопутствующих товаров. Алгоритмы анализируют
            свойства товаров, заинтересовавших Пользователя: категория, МНН,
            производитель и т.д. По данным признакам подбираются товары, которые
            также могут его заинтересовать. Например, если Пользователь искал на
            Сайте гель для душа, в рекомендациях появятся другие товары ванны и
            душа.
          </span>
        </li>
        <li :class="b('data-item')">
          <span :class="b('data-item-text')">
            Рекомендации популярных товаров подбираются на основе анализа
            взаимодействия всех Пользователей с товарами и может подсказать тот,
            у которого самый высокий спрос. Алгоритм порекомендует то, что
            нравится большинству других Пользователей.
          </span>
        </li>
      </ul>

      <p :class="b('reg-text')">
        Рекомендации могут формироваться как под определённого Пользователя
        Сайта, так и для нескольких Пользователей со схожим поведением,
        интересами. Для активации рекомендаций не требуется делать никаких
        специальных действий.
      </p>

      <p :class="b('reg-text')">
        Обученные и настроенные рекомендательные алгоритмы могут показывать
        Пользователю подборки продуктов в любой точке контакта: на Сайте, в
        email-рассылках, мобильном приложении, пуш-коммуникациях, смс-рассылках.
      </p>

      <p :class="b('reg-text')">
        Применение рекомендательных технологий ни в коей мере не обязывает
        Пользователя приобрести тот или иной товар и не препятствует поиску иных
        товаров.
      </p>
    </div>
  </UiContainer>
</template>

<script setup lang="ts">
import { useRuntimeConfig } from 'nuxt/app';
import { UiContainer } from '@/shared/ui/blocks/container';
import { UiBreadcrumbs } from '@/shared/ui/breadcrumbs';
import { useStyle } from '@/shared/lib/style';
import { useCityStore } from '@/entities/city';
import { routerPath } from '@/router';

const cityStore = useCityStore();
const {
  public: { isDefaultTheme },
} = useRuntimeConfig();

const websiteName = isDefaultTheme ? '366.RU' : 'GZ.RU';
const mailPart = isDefaultTheme ? '366.ru' : 'gorzdrav.org';

const breadcrumbs = [
  { name: cityStore.mainPageName, link: routerPath.index() },
  { name: 'Правила рекомендательных технологий' },
];

const { b } = useStyle('recommendation-technologies');
</script>

<style scoped lang="scss">
$block: recommendation-technologies;

.#{$block} {
  padding: 0 16px;

  @include tablet {
    padding: unset;
  }
  &__site-name {
    text-transform: lowercase;
  }

  &__title {
    margin: 20px 0 40px 0;
  }

  &__reg-text {
    @include fontCapture;
    line-height: 24px;
    margin-bottom: 10px;
  }

  &__data-list {
    padding: 0 0 0 20px;
    margin-bottom: 10px;
  }

  &__data-item {
    @include fontRegular15;
    color: color(primary);
  }

  &__data-item-text {
    @include fontCapture;
    line-height: 24px;
    color: color(black-dark);
  }

  &__mail-link {
    text-decoration: none;
  }
}

.#{$block}--theme--gz {
  .#{$block} {
    &__title {
      @include fontMedH1;
      line-height: normal;
    }

    &__mail-link {
      @include fontBoldCapture;
      line-height: 24px;
      color: color(mine-shaft);
      pointer-events: none;
    }
  }
}

.#{$block}--theme--366 {
  .#{$block} {
    &__title {
      @include fontRegH1;
      line-height: 36px;
    }

    &__mail-link {
      @include fontCapture;
      line-height: 24px;
      color: color(primary);

      @include hover {
        color: color(secondary);
      }
    }
  }
}
</style>
