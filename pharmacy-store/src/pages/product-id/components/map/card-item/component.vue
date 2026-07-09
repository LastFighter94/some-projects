<template>
  <div v-if="pharmacy && pharmacy.id" :class="b(true)">
    <div :class="b('top')">
      <p :class="b('top-text')">
        <PharmacyLogo width="24" height="24" :logo="pharmacy?.brand?.logoUrl" />
        {{ pharmacy.name }}
      </p>
      <div v-if="!isDefaultTheme" :class="b('top-navigation')">
        <UiIcon width="12" height="12" :name="IconName.NAVIGATION_GREY" />
        {{ pharmacy.distance }}м
      </div>
    </div>
    <div :class="b('center')">
      <div v-if="pharmacy.metroName" :class="b('city')">
        <span
          v-if="pharmacy.metroColor"
          :class="b('city-dot')"
          :style="`background-color: #${pharmacy.metroColor}`"
        />
        {{ pharmacy.metroName }}
      </div>
      <div :class="b('wrapper')">
        <UiIcon
          v-if="!isDefaultTheme"
          width="20"
          height="20"
          :name="IconName.LOCATION_GREY"
          :class="b('center-icon')"
        />
        <p :class="b('address')">{{ pharmacy.address }}</p>
      </div>
      <div :class="b('wrapper')">
        <UiIcon
          v-if="!isDefaultTheme"
          width="20"
          height="20"
          :name="IconName.CLOCK"
          :class="b('center-icon')"
        />
        <p :class="b('working-days')">{{ pharmacy.workTime }}</p>
      </div>
      <div v-if="isDefaultTheme" :class="b('wrapper')">
        <UiIcon
          v-if="!isDefaultTheme"
          width="20"
          height="20"
          :name="IconName.BOX"
          :class="b('center-icon')"
        />
        <p :class="b('product-count')">
          {{ availableText }}
        </p>
      </div>
    </div>
    <div :class="b('bottom')">
      <p :class="b('bottom-price')">
        <span v-if="pharmacy.price">
          {{ formatCurrency(pharmacy.price) }}
        </span>
      </p>

      <BuyOneClick
        v-if="pharmacy.price"
        :pharmacy="pharmacy"
        :storehouses="storehouses"
      />

      <FormButton
        v-if="!isDefaultTheme"
        :size="ButtonSize.MEDIUM"
        :style-type="ButtonStyle.BORDER"
        :class="b('show-on-map')"
        @click="$emit('showOnMap')"
      >
        {{ $t('map.showOnMap') }}
      </FormButton>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRuntimeConfig } from 'nuxt/app';
import { PropType } from 'vue';
import { useStyle } from '@/shared/lib/style';
import { IconName, UiIcon } from '@/shared/ui/icon';
import { FormButton, ButtonSize, ButtonStyle } from '@/shared/ui/form/button';
import { PharmacyInfoItem, PharmacyStorehouse } from '@/entities/product/model';
import { BuyOneClick } from '@/features/product/buy-one-click';
import { formatCurrency } from '@/shared/lib/formatter';
import { PharmacyLogo } from '@/features/map/pharmacy-logo';

const {
  public: { isDefaultTheme },
} = useRuntimeConfig();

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

defineEmits(['showOnMap', 'buyOneClick']);

const { b } = useStyle('product-card-item');

const availableText = computed(() => {
  if (props.pharmacy.stockCountToday) {
    return `Наличие товара: ${props.pharmacy.stockCountToday} шт.`;
  }

  if (props.pharmacy.shippingTime) {
    return `Доступно в аптеке ${props.pharmacy.shippingTime}`;
  }

  return 'Наличие товара: 0 шт.';
});
</script>

<style scoped lang="scss">
$block: product-card-item;

.#{$block} {
  cursor: pointer;
  margin-bottom: 8px;

  &__top-text {
    display: flex;
    align-items: center;
    gap: 4px;
  }

  &__address {
    margin: 4px 0;
  }

  &__product-count {
    margin: 4px 0;
  }
}

.#{$block}--theme--gz {
  display: flex;
  flex-direction: column;
  gap: 10px;
  border-top: 1px solid color(grey-concrete);
  padding: 16px;

  @include small-desktop {
    background: color(white-light);
    border-radius: 6px;
  }

  .#{$block} {
    &__top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 5px;
    }

    &__wrapper {
      display: flex;
      align-items: center;
      gap: 4px;
    }

    &__top-navigation {
      display: flex;
      align-items: center;
      gap: 4px;
      color: color(grey-nobel);
      font-size: 14px;
      font-weight: 400;
      line-height: 16px;

      @include small-desktop {
        display: none;
      }
    }

    &__top-text {
      color: color(mine-shaft);
      font-size: 16px;
      font-weight: 700;
      line-height: 24px;
    }

    &__center-icon {
      color: color(grey-dark-silver);

      @include small-desktop {
        display: none;
      }
    }

    &__address {
      color: color(mine-shaft);
      font-size: 14px;
      font-weight: 400;
      line-height: 20px;
    }

    &__city {
      display: flex;
      align-items: center;
      gap: 4px;
      color: color(mine-shaft);
      font-size: 14px;
      font-weight: 400;
      line-height: 20px;
    }

    &__city-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
    }

    &__working-days {
      color: color(mine-shaft);
      font-size: 14px;
      font-weight: 400;
      line-height: 20px;
    }

    &__product-count {
      color: color(mine-shaft);
      font-size: 14px;
      font-weight: 700;
      line-height: 20px;
    }

    &__bottom {
      display: flex;
      align-items: center;
      gap: 8px;

      @include small-desktop {
        justify-content: space-between;
        gap: 0;
      }
    }

    &__bottom-price {
      color: color(mine-shaft);
      font-size: 20px;
      font-weight: 700;
      line-height: 28px;
      display: none;

      @include small-desktop {
        display: block;
      }
    }

    &__show-on-map {
      border: none;

      @include small-desktop {
        display: none;
      }
    }
  }
}

.#{$block}--theme--366 {
  display: flex;
  flex-direction: column;
  gap: 8px;
  border-top: 1px solid color(grey-concrete);
  padding: 16px;
  background: color(white-light);

  @include small-desktop {
    border-radius: 6px;
  }

  .#{$block} {
    &__top {
      display: flex;
      align-items: center;
      gap: 5px;
    }

    &__top-text {
      color: color(mine-shaft);
      font-size: 16px;
      font-weight: 700;
      line-height: 24px;
    }

    &__top-icon {
      color: color(primary);
    }

    &__address {
      color: color(mine-shaft);
      font-size: 14px;
      font-weight: 400;
      line-height: 20px;
    }

    &__city {
      display: flex;
      align-items: center;
      gap: 4px;
      max-width: 215px;
      color: color(mine-shaft);
      font-size: 14px;
      font-weight: 400;
      line-height: 20px;
    }

    &__city-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: color(secondary-hover);
    }

    &__working-days {
      color: color(mine-shaft);
      font-size: 14px;
      font-weight: 400;
      line-height: 20px;
    }

    &__product-count {
      color: color(mine-shaft);
      font-size: 14px;
      font-weight: 700;
      line-height: 20px;
    }

    &__bottom {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    &__bottom-price {
      color: color(mine-shaft);
      font-size: 20px;
      font-weight: 700;
      line-height: 28px;
    }
  }
}
</style>
