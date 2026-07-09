<template>
  <div :class="b(true)">
    <p :class="b('title')">Преимущества онлайн оплаты банковской картой:</p>
    <div :class="b('pros')">
      <ul :class="b('list')">
        <li
          v-for="(item, index) in firstSectionData.pros"
          :key="index"
          :class="b('list-item')"
        >
          {{ item }}
        </li>
      </ul>
      <div>
        <p
          v-for="(text, index) in firstSectionData.paymentProcessInfo"
          :key="index"
          :class="b('text')"
        >
          {{ text }}
        </p>
      </div>
      <ul :class="b('list')">
        <li
          v-for="(item, index) in firstSectionData.bankCardTypes"
          :key="index"
          :class="b('list-item')"
        >
          {{ item }}
        </li>
      </ul>
    </div>

    <img :src="CardsImage" alt="" :class="b('cards-image')" />

    <div>
      <p
        v-for="(text, index) in firstSectionData.description"
        :key="index"
        :class="b('text')"
      >
        {{ text }}
      </p>

      <ul :class="b('list')">
        <li
          v-for="(item, index) in firstSectionData.bankHoldProcess"
          :key="index"
          :class="b('list-item')"
        >
          {{ item }}
        </li>
      </ul>

      <p>{{ firstSectionData.refundPolicy }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import CardsImage from '@/public/payment-types/cards.jpg';
import { firstSectionData } from '@/pages/payment-types/components/payment-online/model';
import { useStyle } from '@/shared/lib/style';

const { b } = useStyle('first-section');
</script>

<style scoped lang="scss">
$block: 'first-section';

.#{$block} {
  margin-bottom: 20px;
  @include fontCapture();

  @include small-desktop {
    @include fontRegular;
  }

  &__list-item {
    &::marker {
      color: color(primary);
    }
  }

  &__list {
    padding-left: 16px;
    margin-bottom: 10px;
  }

  &__text {
    margin-bottom: 10px;
  }

  &__cards-image {
    max-width: 460px;
    width: 100%;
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
