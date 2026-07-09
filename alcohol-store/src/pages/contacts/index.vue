<template>
  <div :class="b()">
    <UiContainer>
      <div :class="b('contacts-title')">
        <h2>Контакты</h2>
      </div>

      <div :class="b('contacts-content')">
        <div :class="b('contacts-main-data')">
          <div :class="b('block-title')">Связаться с нами</div>

          <div :class="b('contacts-main-data--content')">
            <div>
              <span
                :class="b('contacts-text', { heavy: true, 'color-pr': true })"
              >
                Телефон
              </span>
              <span
                :class="b('contacts-text', { usual: true, 'color-pr': true })"
              >
                +7 495 149-97-79
              </span>
            </div>

            <div>
              <span
                :class="b('contacts-text', { heavy: true, 'color-pr': true })"
              >
                Почта
              </span>
              <span
                :class="
                  b('contacts-text', { usual: true, 'color-purple': true })
                "
              >
                info@winestreet.ru
              </span>
            </div>

            <div>
              <span
                :class="b('contacts-text', { heavy: true, 'color-pr': true })"
              >
                Адрес
              </span>
              <span
                :class="b('contacts-text', { usual: true, 'color-pr': true })"
              >
                МО, г. Пушкино, территория 33-й км автодороги М8 Холмогоры,
                строение 16/6, помещение 2
              </span>
              <span
                :class="
                  b('contacts-text', { little: true, 'color-dark-grey': true })
                "
                >Пн. – Пт. 9:00–18:00
              </span>
            </div>
          </div>
        </div>

        <div :class="b('contacts-bank-details')">
          <div :class="b('block-title')">
            <span>Реквизиты</span>

            <SvgIcon :class="b('icon-copy')" name="copy" @click="copyLink" />
          </div>

          <div :class="b('contacts-bank-details--content')">
            <div v-for="req in requisites" :key="req.label">
              <span
                :class="
                  b('contacts-text', { usual: true, 'color-dark-grey': true })
                "
              >
                {{ req.label }}
              </span>
              <span
                :class="b('contacts-text', { usual: true, 'color-pr': true })"
              >
                {{ req.value }}
              </span>
            </div>
          </div>
        </div>
      </div>

      <ProductMap
        :no-filters="true"
        :markers="addressesList as any"
        :selected-store="addressesList as any"
        @marker-clicked="test"
      />

      <AnyQuestions />
    </UiContainer>
  </div>
</template>

<script setup lang="ts">
import { UiContainer } from '~/shared/ui/blocks/container';
import { useStyle } from '~/shared/lib/style';
import { ProductMap } from '~/pages/product-id/components/map';
import { AnyQuestions } from '~/features/any-questions';
import { SvgIcon } from '~/shared/ui/svg';
import { copyToClipboard } from '~/shared/lib/copyText.ts';

const test = () => {
  // eslint-disable-next-line no-console
  console.log('test');
};

const requisites = [
  { label: 'Название', value: 'ООО «Прошянский коньячный завод»' },
  { label: 'ИНН', value: '5029113285' },
  { label: 'ОГРН', value: '1085029002717' },
  { label: 'КПП', value: '502901001' },
  { label: 'Лицензия', value: '50РПА0020372 от 16.04.2024' },
];

function copyLink() {
  const text =
    'Название ' +
    'ООО «Прошянский коньячный завод»\n' +
    'ИНН ' +
    '5029113285\n' +
    'ОГРН ' +
    '1085029002717\n' +
    'КПП ' +
    '502901001\n' +
    'Лицензия ' +
    '50РПА0020372 от 16.04.2024';

  copyToClipboard(text);
}

const addressesList: any = [
  {
    id: 0,
    title: 'Красное&Белое',
    timeToMetro: '6',
    phoneNumber: '+7 (495) 149-97-79',
    schedule: 'Ежедневно 9:00–18:00',
    latitude: 55.6 + Math.random() * 0.4,
    longitude: 37.3 + Math.random() * 0.8,
    deliveryInfo: false,
  },
  {
    timeToMetro: '2',
    phoneNumber: '+7 (495) 149-97-79',
    schedule: 'Ежедневно 9:00–18:00',
    latitude: 55.6 + Math.random() * 0.4,
    longitude: 37.3 + Math.random() * 0.8,
    deliveryInfo: true,
  },
  {
    timeToMetro: '6',
    phoneNumber: '+7 (495) 149-97-79',
    schedule: 'Ежедневно 9:00–18:00',
    latitude: 55.6 + Math.random() * 0.4,
    longitude: 37.3 + Math.random() * 0.8,
    deliveryInfo: false,
  },
  {
    timeToMetro: '6',
    phoneNumber: '+7 (495) 149-97-79',
    schedule: 'Ежедневно 9:00–18:00',
    latitude: 55.6 + Math.random() * 0.4,
    longitude: 37.3 + Math.random() * 0.8,
    deliveryInfo: true,
  },
];

const { b } = useStyle('contacts');
</script>

<style scoped lang="scss">
$block: 'contacts';

.#{$block} {
  font-family: Manrope, serif;

  &__contacts-title {
    display: flex;
    margin-top: 32px;
    margin-bottom: 20px;

    > h2 {
      color: color('text-pr');
      font-size: 24px;
      font-style: normal;
      font-weight: 700;
      line-height: 120%; /* 28.8px */

      @include tablet {
        font-size: 40px;
        font-style: normal;
        font-weight: 700;
        line-height: 130%; /* 46.8px */
      }
    }
  }

  &__contacts-content {
    display: flex;
    flex-direction: column;
    gap: 16px;

    > div {
      @include tablet {
        width: 50%;
      }
    }

    @include tablet {
      flex-direction: row;
      gap: 20px;
    }
  }

  &__contacts-main-data,
  &__contacts-bank-details {
    padding: 16px;
    background-color: color('light-grey');
    border-radius: 16px;

    @include tablet {
      padding: 32px;
    }
  }

  &__contacts-main-data {
    &--content {
      display: flex;
      flex-direction: column;
      gap: 12px;

      @include tablet {
        gap: 16px;
      }

      > div {
        display: flex;
        flex-direction: column;
        gap: 4px;
      }
    }
  }

  &__contacts-bank-details {
    &--content {
      display: flex;
      flex-direction: column;
      gap: 8px;

      @include tablet {
        gap: 12px;
      }

      > div {
        display: flex;
        flex-direction: column;

        > span:first-child {
          min-width: 100px;
        }

        @include tablet {
          flex-direction: row;
          gap: 80px;
        }
      }
    }
  }

  &__block-title {
    color: color('text-pr');
    font-family: Manrope, serif;
    font-size: 22px;
    font-style: normal;
    font-weight: 700;
    line-height: 120%; /* 26.4px */
    gap: 4px;
    display: flex;
    margin-bottom: 16px;
    align-items: center;

    @include tablet {
      font-size: 24px;
      margin-bottom: 20px;
    }
  }

  &__icon-copy {
    color: color('amethyst-purple');
    width: 20px;
    height: 20px;
    margin-top: 4px;
  }

  &__contacts-text {
    font-family: Manrope, serif;
    font-style: normal;
    line-height: 140%; /* 25.2px */
    font-weight: 500;

    &--usual {
      font-size: 14px;
      line-height: 130%; /* 18.2px */

      @include tablet {
        font-size: 16px;
        letter-spacing: 0.16px;
      }
    }

    &--heavy {
      font-size: 14px;
      line-height: 130%; /* 18.2px */

      @include tablet {
        font-size: 18px;
        font-weight: 600;
      }
    }

    &--little {
      font-size: 12px;
      line-height: 130%;

      @include tablet {
        font-size: 14px;
      }
    }

    &--color-pr {
      color: color('text-pr');
    }

    &--color-dark-grey {
      color: color('dark-grey');
    }

    &--color-purple {
      color: color('amethyst-purple');
      font-weight: 600;
    }
  }
}
</style>
