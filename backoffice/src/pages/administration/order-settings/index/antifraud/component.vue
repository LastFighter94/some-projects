<template>
  <div :class="b()">
    <div :class="b('actions')">
      <formButton
        icon="plus"
        :view="FormButtonViews.secondary"
        :size="FormButtonSizes.small"
      >Добавить правило</formButton>
    </div>

    <uiTable
      :class="b('table')"
      :columns="tableColumns"
      :show-table-paginator="false"
    />
  </div>
</template>

<script setup lang="ts">
import { formButton } from '@/components/form/button';
import { FormButtonSizes, FormButtonViews } from '@/components/form/button/model';
import { uiTable } from '@/components/ui/table';
import { UiTableColumn, UiTableFieldType } from '@/components/ui/table/model';
import { translate } from '@/utils/i18n';
import { useStyle } from '@/utils/style';

const { b } = useStyle('order-settings-antifraud');

const tableColumns:Array<UiTableColumn> = [
  { label: translate('page.order-settings-antifraud.code'), field: 'code' },
  { label: translate('page.order-settings-antifraud.rule'), field: 'rule' },
  { label: translate('page.order-settings-antifraud.activity'), field: 'active', fieldType: UiTableFieldType.chip },
  { label: translate('page.order-settings-antifraud.locale'), field: 'locale' },
  { label: translate('page.order-settings-antifraud.product'), field: 'product' },
];
</script>

<style scoped lang="scss">
.order-settings-antifraud {
  &__actions {
    display: flex;
    justify-content: flex-end;
    margin-bottom: 20px;
  }
}
</style>
