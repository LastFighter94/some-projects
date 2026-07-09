<template>
  <div :class="b()">
    <div :class="b('basic-information')">
      <div :class="b('title')">{{ $t('page.courier-companies-item.basicInfo')}}</div>

      <div :class="b('columns')">
        <div :class="b('column')">
          <formInput
            :label="$t('page.courier-companies-item.nameCompany')"
            :placeholder="$t('page.courier-companies-item.enterPlaceholder')"
            :class="b('item')"
          />

          <formSelect
            :label="$t('page.courier-companies-item.locale')"
            :class="b('item')"
          />

          <formInput
            :label="$t('page.courier-companies-item.type')"
            :value="$t('page.courier-companies-item.localePlaceholder')"
            disabled
            :class="b('item')"
          />
        </div>
        <div :class="b('column')">
          <formInput
            :label="$t('page.courier-companies-item.idLabel')"
            :value="$t('page.courier-companies-item.idPlaceholder')"
            disabled
            :class="b('item')"
          />

          <formSwitcher
            :label="$t('page.courier-companies-item.activity')"
            :value="true"
            :class="b('item')"
          />
        </div>
      </div>
    </div>

    <div :class="b('legal-entites')">
      <div :class="b('header')">
        <div :class="b('title')">{{ $t('page.courier-companies-item.legalEntites') }}</div>

        <formButton
          :size="FormButtonSizes.small"
          :view="FormButtonViews.secondary"
          icon="plus"
          @click="isVisible = true"
        >{{ $t('page.courier-companies-item.legalEntity') }}</formButton>
      </div>

      <uiTable
        :class="b('table')"
        :columns="tableColumns"
        :rows="[]"
        :empty-text="$t('page.courier-companies-item.tableEmpty')"
      />
    </div>
  </div>

  <addLegalEntityForm
    v-if="isVisible"
    v-model:visible="isVisible"
  />
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { formInput } from '@/components/form/input';
import { formSelect } from '@/components/form/select';
import { formSwitcher } from '@/components/form/switcher';
import { formButton } from '@/components/form/button';
import { FormButtonSizes, FormButtonViews } from '@/components/form/button/model';
import { uiTable } from '@/components/ui/table';
import { useStyle } from '@/utils/style.ts';
import { UiTableColumn } from '@/components/ui/table/model.ts';
import { addLegalEntityForm } from './add-legal-entity-form';
import { translate } from '@/utils/i18n.ts';

const { b } = useStyle('courier-companies-item-basic');

const isVisible = ref(false);

const tableColumns:Array<UiTableColumn> = [
  { label: translate('page.courier-companies-item.legalEntity'), field: 'legalEntity' },
  { label: translate('page.courier-companies-item.regionName'), field: 'regionName' },
  { label: translate('page.courier-companies-item.city'), field: 'city' },
  { label: translate('page.courier-companies-item.activity'), field: 'activity' },
  { label: translate('page.courier-companies-item.radius'), field: 'radius' },
];
</script>

<style scoped lang="scss">
.courier-companies-item-basic {
  &__basic-information {
    padding: 24px;
    margin-top: 20px;
    background-color: color('white');
    border-radius: 12px;
    margin-bottom: 48px;
  }

  &__title {
    @include fontSemi18;
    margin-bottom: 32px;
  }

  &__columns {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 48px;
  }

  &__item {
    &:not(:last-child) {
      margin-bottom: 24px;
    }
  }

  &__header {
    display: flex;
    justify-content: space-between;
    margin-bottom: 24px;
  }
}
</style>
