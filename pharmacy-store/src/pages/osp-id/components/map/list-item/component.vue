<template>
  <div v-if="pharmacy && pharmacy.id" :class="b(true)">
    <div :class="b('address')">
      <div :class="b('address-title')">
        <UiIcon
          v-if="!isDefaultTheme"
          :class="b('address-icon')"
          :name="IconName.PHARMACY"
          is-filled
          width="24"
          height="24"
        />
        <p>{{ pharmacy.name }}</p>
      </div>
      <p :class="b('address-city')">{{ pharmacy.address }}</p>
    </div>
    <p :class="b('schedule')">{{ pharmacy.workTime }}</p>
    <p
      v-if="pharmacy.stock && typeof pharmacy.stock === 'object'"
      :class="b('in-stock')"
    >
      {{ count }}
    </p>
    <p :class="b('order-readiness')">
      {{ pharmacy.stock ? '15 минут' : '' }}
    </p>
    <div :class="b('price')" />
  </div>
</template>

<script setup lang="ts">
import { useRuntimeConfig } from 'nuxt/app';
import { PropType } from 'vue';
import { useStyle } from '@/shared/lib/style';
import { IconName, UiIcon } from '@/shared/ui/icon';
import { PharmacyInfoItem } from '@/entities/product';
import { ServerCheckoutPharmacyInfo } from '@/entities/checkout';

const {
  public: { isDefaultTheme },
} = useRuntimeConfig();

const props = defineProps({
  pharmacy: {
    type: Object as PropType<PharmacyInfoItem>,
    default: () => {},
  },
});

const count = computed(() => {
  return (
    ((props.pharmacy.stock as ServerCheckoutPharmacyInfo['stocks']) || {})[
      String(props.pharmacy.id)
    ] || 0
  );
});

const { b } = useStyle('product-list-item');
</script>

<style scoped lang="scss">
$block: product-list-item;

.#{$block} {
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
        font-size: 16px;
        font-weight: 500;
        line-height: 24px;
      }
    }

    &__address-city {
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
    }

    &__in-stock {
      color: color(mine-shaft);
      font-size: 14px;
      font-weight: 400;
      line-height: 20px;
    }

    &__order-readiness {
      color: color(mine-shaft);
      font-size: 14px;
      font-weight: 400;
      line-height: 20px;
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
        font-size: 16px;
        font-weight: 700;
        line-height: 24px;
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
