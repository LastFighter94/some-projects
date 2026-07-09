<template>
  <div :class="b()">
    <section :class="b('banner')">
      <div :class="b('banner-img')" />
      <button
        v-if="!isAuth"
        type="button"
        :class="b('button', { banner: true })"
        @click="toggleSignInModal(true)"
      >
        Получить
      </button>
    </section>
    <section :class="b('rule')">
      <h2 :class="b('rule-title')">Золотые правила</h2>
      <article :class="b('rule-description')">
        <img
          src="/loyalty-program/icon.svg"
          :class="b('rule-coin')"
          alt="icon"
        />
        <div :class="b('rule-text')">
          Все нужное для здоровья и красоты выгодно покупать в ГОРЗДРАВ. Мы
          услышали Ваши предложения по нашей программе лояльности и внесли
          изменения, которые вас порадуют! Самое главное из них - возможность
          перейти на новый Золотой уровень Вашей ценопонижающей карты.
        </div>
      </article>
    </section>
    <section :class="b('levels')">
      <h2 :class="b('levels-title')">Уровни бонусной карты</h2>
      <div :class="b('levels-body')">
        <div :class="b('levels-card-poster', { default: true })">
          <h2 :class="b('levels-card-title')">Стандартный</h2>
          <p :class="b('levels-card-text')">Для всех новых пользователей</p>
        </div>
        <div :class="b('levels-features', { default: true })">
          <div :class="b('levels-features-title')">
            Преимущества стандартного уровня
          </div>
          <div :class="b('levels-feature')">
            <div :class="b('levels-feature-label')">до&nbsp;99%</div>
            <div :class="b('levels-feature-text')">
              Скидка за счет бонусов на любой товар до 99% только в аптеках
            </div>
          </div>
          <div :class="b('levels-feature')">
            <div :class="b('levels-feature-label')">100</div>
            <div :class="b('levels-feature-text')">Приветственные бонусы**</div>
          </div>
          <div :class="b('levels-feature')">
            <div :class="b('levels-feature-label')">100</div>
            <div :class="b('levels-feature-text')">
              Бонусы ко дню рождения***
            </div>
          </div>
          <div :class="b('levels-feature')">
            <div :class="b('levels-feature-label')">1%</div>
            <div :class="b('levels-feature-text')">Бонусы с каждой покупки</div>
          </div>
          <div :class="b('levels-feature')">
            <div :class="b('levels-feature-label')">+</div>
            <div :class="b('levels-feature-text')">
              Скидки на ассортимент по акции
            </div>
          </div>
          <div :class="b('levels-feature')">
            <div :class="b('levels-feature-label')">+</div>
            <div :class="b('levels-feature-text')">
              Персональные предложения на любимые товары
            </div>
          </div>
        </div>

        <div :class="b('levels-card-poster', { gold: true })">
          <h2 :class="b('levels-card-title')">Золотой</h2>
          <p :class="b('levels-card-text')">
            Для пенсионеров и всех, кто совершит покупки от 10 000 Р в течение
            года*
          </p>
        </div>
        <div :class="b('levels-features', { gold: true })">
          <div :class="b('levels-features-title')">
            Преимущества золотого уровня
          </div>
          <div :class="b('levels-feature')">
            <div :class="b('levels-feature-label')">до&nbsp;99%</div>
            <div :class="b('levels-feature-text')">
              Скидка за счет бонусов на любой товар до 99% только в аптеках
            </div>
          </div>
          <div :class="b('levels-feature')">
            <div :class="b('levels-feature-label')">100</div>
            <div :class="b('levels-feature-text')">Приветственные бонусы**</div>
          </div>
          <div :class="b('levels-feature')">
            <div :class="b('levels-feature-label')">150</div>
            <div :class="b('levels-feature-text')">
              Бонусы ко дню рождения***
            </div>
          </div>
          <div :class="b('levels-feature')">
            <div :class="b('levels-feature-label')">1%</div>
            <div :class="b('levels-feature-text')">Бонусы с каждой покупки</div>
          </div>
          <div :class="b('levels-feature')">
            <div :class="b('levels-feature-label')">3%</div>
            <div :class="b('levels-feature-text')">
              Бонусы за заказ в мобильном приложении
            </div>
          </div>
          <div :class="b('levels-feature')">
            <div :class="b('levels-feature-label')">до&nbsp;15%</div>
            <div :class="b('levels-feature-text')">
              Бонусы по акции "С уважением к старшим"****
            </div>
          </div>
          <div :class="b('levels-feature')">
            <div :class="b('levels-feature-label')">+</div>
            <div :class="b('levels-feature-text')">
              Персональные предложения
            </div>
          </div>
          <div :class="b('levels-feature')">
            <div :class="b('levels-feature-label')">+</div>
            <div :class="b('levels-feature-text')">Специальные цены</div>
          </div>
        </div>
      </div>
      <div :class="b('levels-footer')">
        <div :class="b('levels-detail')">
          * Статус присваивается участникам программы лояльности старше 55 лет
          (возраст указан в анкете при регистрации карты ГОРЗДРАВ) или при
          достижении участником суммы покупок от 10 000 Р. Подробнее в Правилах
          Программы.
          <a href="https://gorzdrav.org/" :class="b('link')">www.gz.ru</a> и в
          мобильном приложении
        </div>
        <div :class="b('levels-detail')">
          ** Действуют в течение 30 дней с момента начисления на покупку от 500
          Р
        </div>
        <div :class="b('levels-detail')">
          *** Бонусы начисляются только на карту с покупками. Действуют в
          течение 90 дней с момента начисления.
        </div>
        <div :class="b('levels-detail')">
          **** Каждую последнюю пятницу месяца для пенсионеров
          <br />
          В период проведения акции начисляется 10% бонусами.
        </div>
      </div>
    </section>
    <section :class="b('promo')">
      <div :class="b('promo-body')">
        <div :class="b('promo-left')">
          <h2 :class="b('promo-title')">Получать бонусы легко!</h2>
          <p :class="b('promo-text')">
            Получите виртуальную карту при регистрации на сайте или в мобильном
            приложении. Покажите штрихкод карты в приложении или назовите номер
            телефона на кассе, чтобы копить и списывать бонусы при покупках в
            аптеке. При оформлении онлайн-заказа бонусы начисляются
            автоматически.
          </p>
          <div :class="b('promo-qr-section')">
            <img
              src="/loyalty-program/mobile-qr-code.svg"
              :class="b('promo-qr')"
              alt="qr"
            />
            <div :class="b('promo-qr-text')">
              Наведите камеру и скачайте бесплатное приложение Горздрав
            </div>
          </div>
        </div>
        <div :class="b('promo-right')" />
      </div>
    </section>
    <section v-if="!isAuth" :class="b('action')">
      <button
        type="button"
        :class="b('button')"
        @click="toggleSignInModal(true)"
      >
        Присоединиться!
      </button>
    </section>
    <section :class="b('faq-section')">
      <h2 :class="b('faq-section-title')">Правила программы</h2>
      <UiAccordion
        :is-default-open="false"
        :custom-icon="IconName.ARROW_TOP_366"
        :class="b('faq')"
        full
      >
        <template #header>
          <h3 :class="b('faq-text')">Условия выдачи карты</h3>
        </template>
        <p :class="b('faq-body')">
          Получите бесплатно бонусную карту при регистрации на сайте или в
          мобильном приложении, а также в аптеке «Горздрав» при покупке на любую
          сумму.
        </p>
      </UiAccordion>
      <UiAccordion
        :is-default-open="false"
        :custom-icon="IconName.ARROW_TOP_366"
        :class="b('faq')"
        full
      >
        <template #header>
          <h3 :class="b('faq-text')">Как начисляются бонусы?</h3>
        </template>
        <p :class="b('faq-body')">
          Бонусы за покупку автоматически начисляются в зависимости от Уровня
          Бонусной Карты в размере:<br />1% — за покупку товаров в аптеке.<br />3%
          — только для золотого уровня карт за покупку интернет-заказов,
          оформленных в мобильном приложении ГОРЗДРАВ.<br />До 30% —
          персональная скидка за покупку промо-товаров.<br />+100 бонусов — в
          день рождения по стандартной карте и +150 бонусов по Золотой карте.
          Срок действия бонусов - 90 дней с момента начисления.<br />+100
          бонусов — за активацию карты. Бонусы доступны к списанию только при
          покупках от 500 р. в течение 30 дней с момента начисления. Бонусы не
          начисляются за заказы с доставкой.
          <br />
          + 100 бонусов – за добавление адреса электронной почты в анкетные
          данные. Бонусы доступны к списанию только при покупках от 500 р. в
          течение 30 дней с момента начисления только в аптеках. Бонусы можно
          получить 1 раз. получить 1 раз.
        </p>
      </UiAccordion>
      <UiAccordion
        :is-default-open="false"
        :custom-icon="IconName.ARROW_TOP_366"
        :class="b('faq')"
        full
      >
        <template #header>
          <h3 :class="b('faq-text')">Как списываются бонусы?</h3>
        </template>
        <p :class="b('faq-body')">
          1 бонус = 1 рубль. Списание бонусов доступно после активации карты.
          Обменивайте бонусы на скидки до 99% только в аптеках. Бонусы не
          списываются в счет оплаты интернет-заказов на сайте
          <a href="https://gorzdrav.org/" :class="b('link')">www.gz.ru</a> и в
          мобильном приложении.
        </p>
      </UiAccordion>
      <UiAccordion
        :is-default-open="false"
        :custom-icon="IconName.ARROW_TOP_366"
        :class="b('faq')"
        full
      >
        <template #header>
          <h3 :class="b('faq-text')">Что такое неактивные бонусы?</h3>
        </template>
        <p :class="b('faq-body')">
          Неактивные бонусы - это бонусы, которые становятся доступными для
          списания в период времени, определённый условиями промоакции, в рамках
          которой они были начислены. Для каждой промоакции период активности
          бонусов устанавливается индивидуально и информация о нем размещается
          на сайте: <a class="link" href="/">gz.ru</a>. Также данную информацию
          можно получить по телефону горячей линии: 8 800 700 9 300.
        </p>
      </UiAccordion>
      <UiAccordion
        :is-default-open="false"
        :custom-icon="IconName.ARROW_TOP_366"
        :class="b('faq')"
        full
      >
        <template #header>
          <h3 :class="b('faq-text')">Кому присуждается Золотая карта?</h3>
        </template>
        <p :class="b('faq-body')">
          В первую очередь, нашим самым уважаемым покупателям-пенсионерам старше
          55 лет (возраст указан в анкете при регистрации карты ГОРЗДРАВ), а
          также всем, кто в течение года совершает покупки от 10 000 рублей. При
          этом Золотой статус устанавливается на 365 дней, после чего продляется
          автоматически, если сумма покупок за этот период достигла 10 000
          рублей.
        </p>
      </UiAccordion>
      <UiAccordion
        :is-default-open="false"
        :custom-icon="IconName.ARROW_TOP_366"
        :class="b('faq')"
        full
      >
        <template #header>
          <h3 :class="b('faq-text')">Как получить Золотую карту ГОРЗДРАВ?</h3>
        </template>
        <p :class="b('faq-body')">
          Ваша карта автоматически перейдёт на Золотой уровень, если Вы
          пенсионер (наличие пенсионного удостоверения) или при достижении суммы
          покупок от 10 000 рублей в течение 12 месяцев.
        </p>
      </UiAccordion>

      <a
        href="/loyalty-program/public-offer-v3-2025.pdf"
        target="_blank"
        rel="noopener noreferrer"
        :class="b('agreement')"
        class="link"
      >
        <UiIcon :name="IconName.LINK" width="18" height="18" />
        Договор об участии в программе лояльности (смотреть/скачать, PDF)
      </a>
    </section>
  </div>

  <UserSignIn
    v-if="signInModal"
    :show="signInModal"
    @update:show="toggleSignInModal(false)"
  />
</template>

<script setup lang="ts">
import { useRequestURL } from 'nuxt/app';
import { useStyle } from '@/shared/lib/style.ts';
import { UserSignIn } from '@/features/user/authorization-modal';
import { UiAccordion } from '@/shared/ui/accordion';
import { IconName, UiIcon } from '@/shared/ui/icon';
import { useUserStore } from '@/entities/user';
import { seoConfig } from '@/shared/config';

const userStore = useUserStore();
const pageUrl = useRequestURL();
const signInModal = ref(false);
const isAuth = computed(() => userStore.isAuthorized);

function toggleSignInModal(value: boolean) {
  signInModal.value = value;
}

const { b } = useStyle('loyalty-program');

useSeoMeta(seoConfig.loyaltyProgram(pageUrl));
</script>

<style scoped lang="scss">
$block: loyalty-program;

.#{$block} {
  margin-bottom: 15px;

  @include tablet {
    margin-bottom: 50px;
  }

  &__banner {
    position: relative;
    max-width: 1440px;
    margin: 0 auto;
  }

  &__link {
    color: color(primary);
  }

  &__banner-img {
    display: block;
    padding-top: 96%;
    background-image: url('/loyalty-program/loyalty-program-bg-mob.png');
    background-position: center;
    background-repeat: no-repeat;
    background-size: cover;

    @include small-tablet {
      padding-top: 21.8%;
      background-image: url('/loyalty-program/loyalty-program-bg.png');
    }
  }

  &__button {
    @include fontMedRegular(1.3);
    display: block;
    max-width: 274px;
    width: 100%;
    padding: 12px 16px;
    color: color(white-light);
    background-color: color(primary);
    border-radius: 8px;
    transition:
      background-color 0.2s,
      opacity 0.2s,
      border-color 0.2s,
      color 0.2s;
    border: none;
    cursor: pointer;

    &:hover {
      background-color: color(primary-hover);
    }

    @include tablet {
      padding: 11px 16px;
    }

    &--banner {
      margin: 20px auto 0;

      @include tablet {
        position: absolute;
        bottom: 30%;
        left: 3%;
        margin: 0;
      }
    }
  }

  &__rule {
    max-width: 1132px;

    @include tablet {
      margin: 80px 30px;
    }

    @include desktop {
      margin: 80px auto;
    }
  }

  &__rule-title {
    @include fontMedH3Little;
    text-align: center;
    margin: 40px 0 20px;

    @include tablet {
      @include fontBoldH1Little;
      margin: 0 0 32px;
    }
  }

  &__rule-description {
    display: flex;
    margin: 0 16px 40px;

    @include tablet {
      margin: 0;
    }
  }

  &__rule-coin {
    display: none;
    padding: 30px;
    border-radius: 16px 0 0 16px;
    background: linear-gradient(135deg, #f2de98 15.43%, #be9c4a 100%);

    @include tablet {
      display: block;
    }
  }

  &__rule-text {
    @include fontCapture;
    padding: 16px;
    border-radius: 0 16px 16px 0;
    background-color: #f8f8f8;

    @include tablet {
      @include fontRegular;
      padding: 40px;
    }
  }

  &__levels {
    max-width: 1132px;
    margin: 0 16px;

    @include tablet {
      margin: 0 30px;
    }

    @include desktop {
      margin: 0 auto;
    }
  }

  &__levels-title {
    @include fontMedH3Little;
    text-align: center;
    margin-bottom: 20px;

    @include tablet {
      @include fontBoldH1Little;
      margin-bottom: 32px;
    }
  }

  &__levels-body {
    display: grid;
    grid-template-areas:
      'card-default'
      'features-default'
      'card-gold'
      'features-gold';

    @include tablet {
      gap: 40px 48px;
      grid-template-areas:
        'card-default card-gold'
        'features-default features-gold';
      margin-bottom: 28px;
    }
  }

  &__levels-card-poster {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: center;
    border-radius: 16px;
    background-color: #f8f8f8;
    background-repeat: no-repeat;
    padding: 20px;
    gap: 4px;
    margin-bottom: 16px;

    @include tablet {
      padding: 45px;
      gap: 8px;
      margin-bottom: 0;
    }

    &--default {
      grid-area: card-default;
      background-image: url('/loyalty-program/loyalty-program-green-card-bg-mob.svg');
      background-position: right 5px bottom;

      @include tablet {
        background-image: url('/loyalty-program/loyalty-program-green-card-bg.svg');
        background-position: right 10px bottom;
      }
    }
    &--gold {
      grid-area: card-gold;
      background-image: url('/loyalty-program/loyalty-program-gold-card-bg-mob.svg');
      background-position: right 5px bottom -19px;

      @include tablet {
        background-image: url('/loyalty-program/loyalty-program-gold-card-bg.svg');
        background-position: right 10px bottom;
      }
    }
  }

  &__levels-card-title {
    @include fontH4;

    @include tablet {
      @include fontMedH1Little;
    }
  }

  &__levels-card-text {
    @include fontMedCapture;
    max-width: 186px;

    @include tablet {
      @include fontMedH3Little;
      max-width: 265px;
    }
  }

  &__levels-features {
    position: relative;
    display: flex;
    flex-direction: column;
    gap: 12px;
    border-radius: 16px;
    margin-bottom: 36px;

    @include tablet {
      padding: 36px 30px 30px 44px;
      border: 1px solid #1dbd9e;
      margin-bottom: 0;
    }

    &--default {
      .#{$block} {
        &__levels-feature-label {
          grid-area: features-default;
          background-color: color(primary);
        }
      }
    }
    &--gold {
      .#{$block} {
        &__levels-feature-label {
          grid-area: features-gold;
          background-color: #cda044;
        }
      }
    }
  }

  &__levels-features-title {
    @include fontBoldH3Little(1.1);
    display: none;
    position: absolute;
    top: -20px;
    left: 30px;
    z-index: 1;
    padding: 8px 16px;
    background-color: color(white-light);

    @include tablet {
      display: block;
    }
  }

  &__levels-feature {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  &__levels-feature-label {
    @include fontMedCapture;
    min-width: 44px;
    max-width: 63px;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 3px 6px 2px;
    border-radius: 4px;
    flex: 0 0 auto;
    color: color(white-light);

    @include tablet {
      @include fontRegular;
    }
  }

  &__levels-feature-text {
    @include fontCapture;

    @include tablet {
      @include fontRegular;
    }
  }

  &__levels-footer {
    @include fontCapture;
    color: color(grey-dim);
    margin-bottom: 40px;

    @include tablet {
      @include fontRegular;
      margin-bottom: 80px;
    }
  }

  &__promo {
    padding: 24px 16px 0;
    background-color: #f0f3f6;

    @include tablet {
      padding: 28px 50px 0;
    }
  }

  &__promo-body {
    display: flex;
    flex-direction: column;
    max-width: 1050px;

    @include tablet {
      flex-direction: row;
      margin: 0 auto;
    }
  }

  &__promo-left {
    width: 100%;

    @include tablet {
      width: 60%;
      margin-top: 20px;
    }
  }

  &__promo-right {
    width: 80%;
    height: 258px;
    margin: 38px auto 0;
    background-position: center bottom;
    background-size: contain;
    background-repeat: no-repeat;
    background-image: url('/loyalty-program/loyalty-program-iphone-card.svg');

    @include tablet {
      width: 555px;
      height: 400px;
      margin: 0;
    }
  }

  &__promo-title {
    @include fontMedH3Little;
    margin-bottom: 8px;

    @include tablet {
      @include fontBoldH1Little;
    }
  }

  &__promo-text {
    @include fontCapture;
    max-width: 491px;
    margin-bottom: 20px;
  }

  &__promo-qr-section {
    display: none;
    align-items: center;
    width: 297px;
    height: 120px;
    margin-top: 20px;
    background: color(white-light);
    box-shadow: 0 14px 25px color(black-dark, 0.16);
    border-radius: 12px;
    overflow: hidden;

    @include tablet {
      display: flex;
    }
  }

  &__promo-qr {
    margin: 20px;
  }

  &__promo-qr-text {
    @include fontCapture;
    max-width: 158px;
  }

  &__action {
    display: flex;
    justify-content: center;
    margin-top: 40px;

    @include tablet {
      margin-top: 60px;
    }
  }

  &__faq-section {
    max-width: 792px;
    margin: 0 auto;
    padding: 0 8px;
  }

  &__faq-section-title {
    @include fontMedH3Little;
    margin: 40px 0 12px;
    text-align: center;

    @include tablet {
      @include fontMedH1Little;
      margin: 60px 0 12px;
    }
  }

  &__faq {
    border-top: 1px solid color(grey-silver);
  }

  &__faq-text {
    @include fontMedRegular;
  }

  &__faq-body {
    @include fontRegular;
  }

  &__agreement {
    display: flex;
    gap: 4px;
    margin-top: 16px;
  }
}
</style>
