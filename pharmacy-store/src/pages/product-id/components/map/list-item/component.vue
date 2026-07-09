<template>
  <div v-if="pharmacy && pharmacy.id" :class="b(true)">
    <div :class="b('address')">
      <div :class="b('address-title')">
        <PharmacyLogo width="30" height="30" :logo="pharmacy?.brand?.logoUrl" />
        <p>{{ pharmacy.name }}</p>
      </div>
      <p :class="b('address-city')">{{ pharmacy.address }}</p>
      <div v-if="pharmacy.metroName" :class="b('metro')">
        <span
          :style="{ 'background-color': `#${pharmacy.metroColor}` }"
          :class="b('metro-point')"
        />
        <p :class="b('metro-name')">{{ pharmacy.metroName }}</p>
      </div>
    </div>
    <p :class="b('schedule')">{{ pharmacy.workTime }}</p>
    <p :class="b('in-stock')">{{ availableText }}</p>
    <p :class="b('order-readiness')">
      {{ pharmacy.stockCountToday ? '15 минут' : '' }}
    </p>
    <div :class="b('price')">
      <p>{{ formatCurrency(pharmacy.price) }}</p>

      <BuyOneClick
        v-if="pharmacy.stock"
        :pharmacy="pharmacy"
        :storehouses="storehouses"
        :class="b('price-button')"
        button-block
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { PropType } from 'vue';
import { useStyle } from '@/shared/lib/style';
import { PharmacyInfoItem, PharmacyStorehouse } from '@/entities/product/model';
import { formatCurrency } from '@/shared/lib/formatter';
import { BuyOneClick } from '@/features/product/buy-one-click';
import { PharmacyLogo } from '@/features/map/pharmacy-logo';

const props = defineProps({
  pharmacy: {
    type: Object as PropType<PharmacyInfoItem>,
    default: () => {},
  },
  storehouses: {
    type: Array as PropType<Array<PharmacyStorehouse>>,
    default: () => [],
  },
});

const availableText = computed(() => {
  if (props.pharmacy.stockCountToday) {
    return `${props.pharmacy.stockCountToday} шт.`;
  }

  if (props.pharmacy.shippingTime) {
    return `с ${props.pharmacy.shippingTime}`;
  }

  return '0 шт.';
});

const { b } = useStyle('product-list-item');
</script>

<style scoped lang="scss">
$block: product-list-item;

.#{$block} {
  &__metro {
    display: flex;
    align-items: center;

    &-point {
      width: 12px;
      height: 12px;
      border-radius: 50%;
      margin-right: 5px;
    }

    &-name {
      @include fontCapture;
    }
  }
}

.#{$block}--theme--gz {
  display: grid;
  padding: 22px 20px;
  grid-template-columns: 1fr 1fr 1fr 1fr 1fr;
  align-items: center;
  gap: 20px;
  border-top: 1px solid color(grey-silver);
  border-bottom: 1px solid color(grey-silver);

  @include small-desktop {
    grid-template-columns: 1fr 1fr 80px 160px 1fr;
  }
  .#{$block} {
    &__address-title {
      display: flex;
      align-items: center;
      gap: 4px;

      p {
        color: color(mine-shaft);
        @include fontBoldRegular;
      }
    }

    &__address-city {
      color: color(mine-shaft);
      @include fontCapture;
    }

    &__schedule {
      color: color(mine-shaft);
      @include fontCapture;
    }

    &__in-stock {
      color: color(mine-shaft);
      @include fontCapture;
    }

    &__order-readiness {
      color: color(mine-shaft);
      @include fontCapture;
    }

    &__price {
      display: flex;
      justify-content: space-between;
      gap: 4px;

      p {
        color: color(mine-shaft);
        font-size: 20px;
        font-weight: 500;
        line-height: 28px;
        white-space: nowrap;
      }
    }

    &__price-button {
      max-width: 197px;
      width: 100%;
      height: 32px;
    }

    &__gz-logo {
      width: 26px;
      height: 26px;
      display: block;
    }
  }
}

.#{$block}--theme--366 {
  display: grid;
  padding: 16px 24px;
  gap: 12px;
  grid-template-columns: 1fr 1fr 1fr 1fr 1fr;
  align-items: center;
  background: color(white-light);

  @include small-desktop {
    grid-template-columns: 1fr 1fr 80px 120px 1fr;
  }

  @include desktop {
    gap: 25px;
  }

  .#{$block} {
    &__address-title {
      display: flex;
      align-items: center;
      gap: 4px;

      p {
        color: color(mine-shaft);
        @include fontBoldRegular;
      }
    }

    &__address-city {
      color: color(mine-shaft);
      font-size: 14px;
      font-weight: 400;
      line-height: 20px;
    }

    &__price {
      display: flex;
      justify-content: space-between;

      p {
        color: color(mine-shaft);
        font-size: 20px;
        font-weight: 700;
        line-height: 28px;
      }
    }

    &__price-button {
      @include desktop {
        height: 40px;
      }
    }

    &__schedule {
      color: color(mine-shaft);
      font-size: 14px;
      font-weight: 400;
      line-height: 20px;
    }

    &__in-stock {
      color: color(mine-shaft);
      font-size: 14px;
      font-weight: 700;
      line-height: 20px;
    }

    &__order-readiness {
      color: color(mine-shaft);
      font-size: 14px;
      font-weight: 400;
      line-height: 20px;
    }
  }
}
</style>
