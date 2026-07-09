<template>
  <UiAccordion :is-default-open="false" :class="b('accordion')">
    <template #header>
      <h4 :class="b('subtitle')">{{ $t('bonusProgram.history') }}</h4>
    </template>
    <div :class="b('content')">
      <LoyaltyCardHistoryTable :history="history" />
    </div>
  </UiAccordion>
</template>

<script setup lang="ts">
import { PropType } from 'vue';
import { useStyle } from '@/shared/lib/style';
import { UiAccordion } from '@/shared/ui/accordion';
import { LoyaltyCardHistoryTable } from '@/pages/loyalty-card/components/history-table';
import { ILoyaltyCardHistory } from '@/entities/user/model';

defineProps({
  history: {
    type: Object as PropType<ILoyaltyCardHistory | null>,
    default: () => null,
  },
});

const { b } = useStyle('loyalty-card-history');
</script>

<style scoped lang="scss">
$block: loyalty-card-history;

.#{$block} {
  &__subtitle {
    @include fontBoldRegular;
    line-height: 24px;
    color: color(primary);
  }

  &__accordion {
    min-width: 100%;
    margin-bottom: 16px;
  }

  &__content {
    width: 100%;
    padding: 30px 0 40px;
  }
}

:deep(.ui-accordion__header) {
  border: none !important;
}
</style>
