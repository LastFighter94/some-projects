<template>
  <div :class="b(true)">
    <p :class="b('title')">Ошибки при онлайн оплате банковской картой</p>

    <div>
      <p :class="b('text')">Оплата проходит в течение нескольких минут.</p>
      <p :class="b('text')">Оплата может не пройти, потому что:</p>

      <ul :class="b('list')">
        <li
          v-for="(item, index) in secondSectionData.cardPaymentIssues"
          :key="index"
          :class="b('list-item')"
        >
          {{ item }}
        </li>
      </ul>

      <p :class="b('text')">Если оплата не прошла:</p>

      <ul :class="b('list')">
        <li
          v-for="(item, index) in secondSectionData.paymentIssueSolutions"
          :key="index"
          :class="b('list-item')"
        >
          {{ item }}
        </li>
      </ul>

      <p :class="b('text')">Если это не помогает, напишите нам в чат.</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { secondSectionData } from '@/pages/payment-types/components/payment-online/model';
import { useStyle } from '@/shared/lib/style';

const { b } = useStyle('second-section');
</script>

<style scoped lang="scss">
$block: 'second-section';

.#{$block} {
  @include fontCapture();

  @include small-desktop {
    @include fontRegular;
  }

  &__list {
    padding-left: 16px;
    margin-bottom: 10px;
  }

  &__list-item {
    &::marker {
      color: color(primary);
    }
  }

  &__text {
    margin-bottom: 10px;
  }
}

.#{$block}--theme--366 {
  .#{$block} {
    &__title {
      @include fontBoldRegular;
    }
  }
}

.#{$block}--theme--gz {
  .#{$block} {
    &__title {
      margin-bottom: 5px;
      @include fontBoldH4;
    }
  }
}
</style>
