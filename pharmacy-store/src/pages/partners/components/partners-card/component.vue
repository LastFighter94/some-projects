<template>
  <div :class="b(true)">
    <img :src="cardInfo.image" alt="" :class="b('card-image')" />
    <div>
      <p v-if="cardInfo.title" :class="b('title')">{{ cardInfo.title }}</p>
      <p v-if="cardInfo.description" :class="b('description')">
        {{ cardInfo.description }}
      </p>

      <div v-if="cardInfo.list">
        <ul :class="b('list')">
          <li
            v-for="(item, index) in cardInfo.list"
            :key="index"
            :class="b('list-item')"
          >
            {{ item }}
          </li>
        </ul>
      </div>

      <div v-if="cardInfo.paymentTypes">
        <p :class="b('payment-type-title')">Варианты оплаты покупок:</p>
        <div :class="b('payment-methods')">
          <p v-for="(text, index) in cardInfo.paymentTypes" :key="index">
            {{ text }}
          </p>
        </div>
        <div>
          Подробности можно на сайте
          <NuxtLink :to="cardInfo.webPage" :class="b('link')">
            {{ cardInfo.webPage }}
          </NuxtLink>
          или по телефону:
          <span>{{ cardInfo.phone }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { PropType } from 'vue';
import { PartnersCardItem } from '@/pages/partners/components/partners-card/model';
import { useStyle } from '@/shared/lib/style';

defineProps({
  cardInfo: {
    type: Object as PropType<PartnersCardItem>,
    default: () => {},
  },
});

const { b } = useStyle('partners-card');
</script>

<style scoped lang="scss">
$block: 'partners-card';

.#{$block} {
  padding: 20px 0 20px 0;
  @include fontCapture(19px);

  @include tablet {
    display: flex;
    gap: 10px;
  }

  @include small-desktop {
    @include fontRegular;

    border-top: 1px solid color(grey-concrete);
    border-bottom: 1px solid color(grey-concrete);
  }

  &__card-image {
    max-width: 340px;
    width: 100%;
    max-height: 215px;
  }

  &__list {
    padding-left: 16px;
  }

  &__list-item {
    &::marker {
      color: color(primary);
    }
  }

  &__payment-type-title {
    @include fontBoldRegular;

    margin-bottom: 10px;
  }

  &__payment-methods {
    display: flex;
    flex-direction: column;
    gap: 10px;
    margin-bottom: 10px;
  }

  &__description {
    margin-bottom: 10px;
  }

  &__link {
    text-decoration: none;
    color: color(primary);

    @include hover {
      color: color(secondary);
    }
  }
}

.#{$block}--theme--366 {
  .#{$block} {
    &__title {
      @include fontMedH2;
      margin-bottom: 5px;
    }

    &__description {
      @include fontBoldRegular;
    }
  }
}

.#{$block}--theme--gz {
  .#{$block} {
    &__title {
      @include fontMedH3;
      margin-bottom: 5px;
    }

    &__description {
      @include fontCapture(19px);

      @include small-desktop {
        @include fontBoldRegular;
      }
    }
  }
}
</style>
