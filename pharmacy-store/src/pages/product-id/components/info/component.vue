<template>
  <div :class="b('', true)">
    <UiAccordion>
      <template #header>Оплата и способы получения</template>
      <div :class="b('content')">
        <p
          v-if="stock?.storesQuantity"
          :class="b('content-text')"
          @click="$emit('scroll-to-map')"
        >
          Сегодня в
          <span :class="b('content-text-primary')">
            {{ stock.storesQuantity }} {{ availablePharmacy }}
          </span>
        </p>

        <p v-if="stock?.storesQuantityPartner" :class="b('content-text')">
          Через 1-2 дня в
          <span :class="b('content-text-primary')">
            {{ stock?.storesQuantityPartner }}
            {{ availablePharmacyPartner }}
          </span>
        </p>

        <p :class="b('content-text')">
          Оплата наличными или картой при получении
        </p>

        <template v-if="!recipeChip?.name">
          <p :class="b('content-text')">
            <b>Доставка на дом</b> курьером сегодня,
          </p>
          <p :class="b('content-text')">Оплата картой онлайн.</p>
        </template>
      </div>
    </UiAccordion>
  </div>
</template>

<script setup lang="ts">
import { computed, PropType } from 'vue';
import { useStyle } from '@/shared/lib/style';
import { UiAccordion } from '@/shared/ui/accordion';
import declensionOfNum from '@/shared/lib/declension-of-num.ts';
import { AVAILABLE_PHARMACY_LOCALE } from '@/shared/config';
import { StoreQuantity } from '@/entities/stores';
import { LabelDto } from '@/entities/product';

const props = defineProps({
  stock: {
    type: Object as PropType<StoreQuantity | null>,
    default: () => null,
  },
  recipeChip: {
    type: Object as PropType<LabelDto | null>,
    default: () => null,
  },
});
defineEmits(['scroll-to-map']);

const { b } = useStyle('product-info');
const availablePharmacy = computed(() =>
  declensionOfNum(props.stock?.storesQuantity || 0, AVAILABLE_PHARMACY_LOCALE),
);

const availablePharmacyPartner = computed(() =>
  declensionOfNum(
    props.stock?.storesQuantityPartner || 0,
    AVAILABLE_PHARMACY_LOCALE,
  ),
);
</script>

<style scoped lang="scss">
$block: 'product-info';

.#{$block} {
  border-bottom: 1px solid color(grey-whisper);
  border-top: 1px solid color(grey-whisper);
  width: 100%;

  @include small-tablet {
    display: none;
  }

  &__content {
    margin-top: 12px;
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  &__content-text {
    color: color(mine-shaft);
    font-size: 14px;
    line-height: 20px;
  }
  &__content-text-strong {
    color: color(mine-shaft);
    font-weight: 700;
  }
  &__content-text-primary {
    font-size: 14px;
    line-height: 20px;
    font-weight: 700;
  }
}

.#{$block}--theme--gz {
  .#{$block} {
    &__content-text-primary {
      color: color(primary);
    }
  }
}

.#{$block}--theme--366 {
  .#{$block} {
    &__content-text-primary {
      color: color(primary);
    }
  }
}
</style>
