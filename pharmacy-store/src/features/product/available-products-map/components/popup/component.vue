<template>
  <div v-if="pharmacy && pharmacy.id" :class="b(true)">
    <UiIcon
      :name="IconName.CLOSE"
      width="12"
      height="12"
      :class="b('close')"
      @click="$emit('closePopup')"
    />
    <h2 :class="b('title')">{{ pharmacy.name }}</h2>
    <div :class="b('address')">
      <UiIcon
        v-if="!isDefaultTheme"
        width="20"
        height="20"
        :name="IconName.LOCATION_GREY"
        :class="b('address-icon')"
      />
      {{ pharmacy.address }}
    </div>
    <div v-if="pharmacy.metroName" :class="b('city')">
      <span
        :class="b('city-dot')"
        :style="`background-color: #${pharmacy.metroColor}`"
      />
      <p :class="b('city-name')">{{ pharmacy.metroName }}</p>
    </div>
    <div :class="b('schedule')">
      <UiIcon
        v-if="!isDefaultTheme"
        width="20"
        height="20"
        :name="IconName.CLOCK"
        :class="b('schedule-icon')"
      />
      {{ pharmacy.workTime }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { PropType } from 'vue';
import { useRuntimeConfig } from 'nuxt/app';
import { useStyle } from '@/shared/lib/style';
import { IconName, UiIcon } from '@/shared/ui/icon';
import { ButtonStyle } from '@/shared/ui/form/button';
import { PharmacyInfoItem, PharmacyStorehouse } from '@/entities/product/model';
import { formatCurrency } from '@/shared/lib/formatter';
import { BuyOneClick } from '@/features/product/buy-one-click';

defineEmits(['closePopup']);

const {
  public: { isDefaultTheme },
} = useRuntimeConfig();

defineProps({
  pharmacy: {
    type: Object as PropType<PharmacyInfoItem>,
    default: () => {},
  },
  storehouses: {
    type: Array as PropType<Array<PharmacyStorehouse>>,
    default: () => [],
  },
});

const { b } = useStyle('product-popup');
</script>

<style scoped lang="scss">
$block: product-popup;

.#{$block} {
  &__city {
    display: flex;
    align-items: center;
    gap: 4px;
    order: 2;
    margin-bottom: 4px;
  }

  &__close {
    position: absolute;
    right: 10px;
    top: 10px;
    color: color(grey-nobel);
    cursor: pointer;

    @include hover {
      color: color(primary);
    }
  }
}

.#{$block}--theme--gz {
  position: absolute;
  background: #fff;
  border-radius: 10px;
  color: black;
  padding: 12px 18px;
  width: 250px;
  display: flex;
  flex-direction: column;
  bottom: 55px;
  left: 50%;
  transform: translateX(-50%);

  .#{$block} {
    &__title {
      color: color(mine-shaft);
      font-size: 14px;
      font-weight: 500;
      line-height: 20px;
      letter-spacing: 0.2px;
      margin-bottom: 8px;
      order: 1;
    }

    &__address {
      display: flex;
      align-items: center;
      gap: 2px;
      color: #333;
      font-size: 12px;
      font-weight: 400;
      line-height: 16px;
      margin-bottom: 8px;
      order: 3;
    }

    &__address-icon {
      color: color(grey-dark-silver);
    }

    &__city-dot {
      width: 16px;
      height: 16px;
      border-radius: 100%;
    }

    &__city-name {
      color: #333;
      font-size: 12px;
      font-weight: 400;
      line-height: 16px;
    }

    &__schedule {
      display: flex;
      align-items: center;
      gap: 2px;
      color: #333;
      font-size: 12px;
      font-weight: 400;
      line-height: 16px;
      margin-bottom: 8px;
      order: 4;
    }

    &__schedule-icon {
      color: color(grey-dark-silver);
    }
  }
}

.#{$block}--theme--366 {
  position: absolute;
  background: #fff;
  border-radius: 10px;
  color: black;
  padding: 16px 12px;
  width: 280px;
  bottom: 55px;
  left: 50%;
  transform: translateX(-50%);

  @include desktop {
    width: 292px;
    padding: 28px 20px;
  }

  .#{$block} {
    &__title {
      color: color(mine-shaft);
      font-size: 16px;
      font-weight: 700;
      line-height: 24px;
      margin-bottom: 8px;
    }

    &__address {
      color: color(mine-shaft);
      font-size: 14px;
      font-weight: 400;
      line-height: 20px;
      margin-bottom: 8px;
    }

    &__city-dot {
      width: 8px;
      height: 8px;
      border-radius: 100%;
    }

    &__city-name {
      color: color(mine-shaft);
      font-size: 14px;
      font-weight: 400;
      line-height: 20px;
    }

    &__schedule {
      color: color(mine-shaft);
      font-size: 14px;
      font-weight: 400;
      line-height: 20px;
      margin-bottom: 16px;
    }
  }
}
</style>
