<template>
  <div :class="b('data-step-info-wrapper')">
    <div
      :class="
        b('data-step-info', { legalEntity: true, noBorder: props.noBorder })
      "
    >
      <div>
        <p :class="b('primary-text')">ООО «АНТРО»</p>

        <div :class="b('inn-kpp-ogrn')">
          <p :class="b('secondary-text--low-grey')">ИНН</p>
          <p :class="b('primary-text')">5501199587</p>
        </div>

        <div :class="b('inn-kpp-ogrn')">
          <p :class="b('secondary-text--low-grey')">КПП</p>
          <p :class="b('primary-text')">1655265521 / 165501001</p>
        </div>

        <div :class="b('inn-kpp-ogrn')">
          <p :class="b('secondary-text--low-grey')">ОГРН</p>
          <p :class="b('primary-text')">5501199587</p>
        </div>
      </div>

      <div>
        <p :class="b('secondary-text--grey')">Юридический адрес</p>
        <p :class="b('primary-text')">
          г. Санкт-Петербург, Грибоедова, д. 40, офис 302
        </p>
      </div>

      <div>
        <p :class="b('secondary-text--grey')">Фактический адрес</p>
        <p :class="b('primary-text')">
          г. Санкт-Петербург, Грибоедова, д. 40, офис 302
        </p>
      </div>

      <div>
        <p :class="b('secondary-text--grey')">ФИО руководителя, должность</p>
        <p :class="b('primary-text')">
          Щербина Константин Анатольевич, Генеральный Директор
        </p>
      </div>

      <slot name="changeOrg" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '@/shared/lib/style';

const props = defineProps<{
  noBorder?: boolean;
}>();

const { b } = useStyle('order-register-legal-entity-org-data');
</script>

<style scoped lang="scss">
$block: 'order-register-legal-entity-org-data';

.#{$block} {
  font-family: Manrope, serif;

  &__secondary-text {
    font-size: 14px;
    font-style: normal;
    font-weight: 500;
    line-height: 130%; /* 18.2px */

    &--grey {
      color: color('dark-grey');
    }

    &--low-grey {
      color: color('text-sc-two');
    }
  }

  &__secondary-text-big {
    font-size: 16px;
    font-style: normal;
    font-weight: 500;
    line-height: 140%; /* 22.4px */
    letter-spacing: 0.16px;

    &--grey {
      color: color('dark-grey');
    }
  }

  &__primary-text {
    color: color('text-pr');
    font-size: 16px;
    font-style: normal;
    font-weight: 600;
    line-height: 140%; /* 22.4px */
    letter-spacing: 0.16px;

    &--big {
      font-size: 18px;
      font-weight: 600;
    }

    &--with-margin {
      margin-top: 16px;
    }
  }

  &__data-step-info-wrapper {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  &__data-step-info {
    padding: 16px 24px;
    background-color: color('light-grey');
    border-radius: 16px;

    &--noBorder {
      border: none;
      border-radius: 0;
    }

    &--customer,
    &--legalEntity {
      display: flex;
      flex-direction: column;
      gap: 14px;
    }
  }

  &__agreement-text {
    color: color('dark-secondary-grey');
    font-size: 14px;
    font-style: normal;
    font-weight: 500;
    line-height: 130%; /* 18.2px */
    margin-top: -8px;

    &--important {
      font-weight: 600;
      color: color('amethyst-purple');
    }
  }

  &__inn-kpp-ogrn {
    display: flex;
    margin-bottom: 6px;
    margin-top: 12px;
    gap: 4px;
  }
}
</style>
