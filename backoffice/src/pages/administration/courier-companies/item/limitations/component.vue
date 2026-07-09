<template>
  <div :class="b()">
    <div :class="b('header')">
      <div :class="b('title')">{{ $t('page.courier-companies-item.limitations') }}</div>

      <div :class="b('description')">
        <uiIcon
          name="information-circle"
        />
        <span :class="b('description-text')">{{ $t('page.courier-companies-item.descriptionText') }}</span>
      </div>

      <formButton
        icon="plus"
        :size="FormButtonSizes.small"
        :view="FormButtonViews.secondary"
        :class="b('button-create')"
      >{{ $t('page.courier-companies-item.limitations') }}</formButton>
    </div>

    <uiTable
      :class="b('table')"
      :columns="tableColumns"
      :rows="[]"
      :empty-text="$t('page.courier-companies-item.tableLimitationsEmpty')"
    />
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '@/utils/style.ts';
import { formButton } from '@/components/form/button';
import { FormButtonViews, FormButtonSizes } from '@/components/form/button/model';
import { uiTable } from '@/components/ui/table';
import { uiIcon } from '@/components/ui/icon';
import { translate } from '@/utils/i18n.ts';
import { UiTableColumn } from '@/components/ui/table/model.ts';

const { b } = useStyle('courier-companies-item-limitations');

const tableColumns:Array<UiTableColumn> = [
  { label: translate('page.courier-companies-item.idLabel'), field: 'id' },
  { label: translate('page.courier-companies-item.typeLimitations'), field: 'type' },
  { label: translate('page.courier-companies-item.parametrs'), field: 'city' },
];
</script>

<style scoped lang="scss">
.courier-companies-item-limitations {
  &__header {
    display: grid;
    margin-top: 44px;
    margin-bottom: 24px;
    grid-template-columns: auto 1fr auto;
  }

  &__title {
    @include fontSemi18;
    margin-right: 20px;
  }

  &__description {
    display: flex;
    color: color('secondary-gray-4');
  }

  &__description-text {
    margin-left: 8px;
  }
}
</style>
