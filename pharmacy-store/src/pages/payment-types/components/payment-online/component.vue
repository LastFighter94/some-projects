<template>
  <div :class="b(true)">
    <p :class="b('title')">Оплата онлайн банковской картой</p>
    <div :class="b('head')">
      <p>
        Обращаем ваше внимание, что оплата банковской картой может быть
        недоступна при наличии в заказе:
      </p>
      <ul :class="b('list')">
        <li :class="b('list-item')">спиртосодержащей продукции,</li>
        <li :class="b('list-item')">а также отдельных видов товара</li>
      </ul>
    </div>

    <div :class="b('section')">
      <TypeCardFirstSection />
      <TypeCardSecondSection />
    </div>
  </div>
</template>

<script setup lang="ts">
import { TypeCardSecondSection } from '@/pages/payment-types/components/payment-online/second-section';
import { TypeCardFirstSection } from '@/pages/payment-types/components/payment-online/first-section';
import { useStyle } from '@/shared/lib/style';

const { b } = useStyle('payment-types-bank-card');
</script>

<style scoped lang="scss">
$block: 'payment-types-bank-card';

.#{$block} {
  &__head {
    margin-bottom: 15px;
    @include fontCapture();

    @include small-desktop {
      margin-bottom: 20px;
      @include fontRegular;
    }

    & p {
      margin-bottom: 10px;
    }
  }

  &__list {
    padding-left: 16px;
  }

  &__list-item {
    &::marker {
      color: color(primary);
    }
  }
}

.#{$block}--theme--366 {
  .#{$block} {
    &__title {
      @include fontMedH2;
    }
  }
}

.#{$block}--theme--gz {
  .#{$block} {
    &__title {
      @include fontH4;

      @include small-desktop {
        @include fontMedH3;
      }
    }
  }
}
</style>
