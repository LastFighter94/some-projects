<template>
  <div :class="b()">
    <uiTable
      :class="b('table')"
      :columns="tableColumns"
      :rows="formmatedBasket"
      :show-table-paginator="false"
    >
      <template #footer>
        <div :class="b('footer')">
          <div :class="b('summary')">
            <!-- <div :class="b('summary-item')">
              <div :class="b('summary-item-key')">Сумма без скидки</div>
              <div :class="b('summary-item-value')">
                <span :class="b('discount')">2 022,40 ₽</span>

                2465,40 ₽
              </div>
            </div> -->
            <div v-if="deliveryPrice" :class="b('summary-item')">
              <div :class="b('summary-item-key')">Сумма доставки</div>
              <div :class="b('summary-item-value')">
                {{ formatCurrency(deliveryPrice) }}
              </div>
            </div>
            <!-- <div :class="b('summary-item')">
              <div :class="b('summary-item-key')">Сумма скидки</div>
              <div :class="b('summary-item-value')">
                2465,40 ₽
              </div>
            </div> -->
            <!-- <div :class="b('summary-item')">
              <div :class="b('summary-item-key')">Акция 3=2</div>
              <div :class="b('summary-item-value')">
                2465,40 ₽
              </div>
            </div> -->
            <div v-if="bonusesHold" :class="b('summary-item')">
              <div :class="b('summary-item-key')">Оплачено бонусами</div>
              <div :class="b('summary-item-value')">
                {{ formatCurrency(bonusesHold) }}
              </div>
            </div>
            <div v-if="bonusesAccrued" :class="b('summary-item')">
              <div :class="b('summary-item-key')">Будет начислено бонусов</div>
              <div :class="b('summary-item-value')">
                {{ formatCurrency(bonusesAccrued) }}
              </div>
            </div>
            <div :class="b('summary-item', { bold: true })">
              <div :class="b('summary-item-key', { bold: true })">Общая сумма</div>
              <div :class="b('summary-item-value', { bold: true })">
                {{ totalPrice }}
              </div>
            </div>
          </div>
        </div>
      </template>
    </uiTable>
  </div>
</template>

<script setup lang="ts">
import { storeToRefs } from 'pinia';
import { computed } from 'vue';
import { useStyle } from '@/utils/style';
import { uiTable } from '@/components/ui/table';
import { UiTableColumn } from '@/components/ui/table/model';
import { translate } from '@/utils/i18n';
import { useCompositionDataStore } from '@/pages/administration/order-list/item/store/compositionData';
import { useOrderItemStore } from '@/pages/administration/order-list/item/store';
import { TableDataCell } from './table-data-cell';
import { TableDataName } from './table-data-name';
import { formatCurrency } from '@/helpers/currency.ts';

const { b } = useStyle('composition-data');

const compositionDataStore = useCompositionDataStore();
const orderItemStore = useOrderItemStore();

const { formmatedBasket, activeBasket } = storeToRefs(compositionDataStore);
const { totalPrice, order } = storeToRefs(orderItemStore);

const deliveryPrice = computed(() => {
  return order.value?.deliveryDetails?.price;
});

const bonusesHold = computed(() => {
  return activeBasket.value?.bonusesHold;
});

const bonusesAccrued = computed(() => {
  return activeBasket.value?.bonusesAccrued;
});

const tableColumns:Array<UiTableColumn> = [
  { label: translate('page.order-list-item.compositionData.name'), field: 'name', width: '538px', renderComponent: TableDataName },
  { label: translate('page.order-list-item.compositionData.price'), field: 'price', renderComponent: TableDataCell },
  { label: translate('page.order-list-item.compositionData.count'), field: 'count', renderComponent: TableDataCell },
  { label: translate('page.order-list-item.compositionData.discount'), field: 'discount', renderComponent: TableDataCell },
  { label: translate('page.order-list-item.compositionData.total'), field: 'total', renderComponent: TableDataCell },
];
</script>

<style scoped lang="scss">
.composition-data {
  margin-top: 20px;
  background-color: color('white');

  &__footer {
    border-top: 1px solid color('gray-30');
    padding: 16px 16px 24px;
    display: flex;
    justify-content: flex-end;
    text-align: right;
  }

  &__summary-item {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 60px;
    padding: 2px 0;

    &--bold {
      border-top: 1px solid color('secondary-gray-2');
    }
  }

  &__summary-item-key {
    &--bold {
      @include fontBold14;

      text-transform: uppercase;
    }
  }

  &__summary-item-value {
    @include font16;

    &--bold {
      @include fontBold16;
    }
  }

  &__discount {
    @include font12;

    color: color('secondary-gray-4');
    text-decoration: line-through;
  }
}
</style>
