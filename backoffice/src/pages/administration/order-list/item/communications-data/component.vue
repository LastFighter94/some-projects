<template>
  <div :class="b()">
    <div :class="b('widget-container')">
      <span :class="b('link')" @click="isComCreateModalVisible = true">
        <uiIcon :size="20" name="chat" />
        {{ $t('page.communications-data.createNewCommunication') }}
      </span>

      <uiTable
        :class="b('table')"
        :columns="tableColumns"
        :rows="communications"
        :show-table-paginator="false"
        :view="UiTableViews.secondary"
      />
    </div>
  </div>

  <CommunicationsCreateNewModal
    v-if="isComCreateModalVisible"
    v-model:visible="isComCreateModalVisible"
    @showTemplateModal="isTemplateComModalVisible = true"
  />

  <CommunicationsTemplatesModal
    v-if="isTemplateComModalVisible"
    v-model:visible="isTemplateComModalVisible"
  />
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useStyle } from '@/utils/style';
import { uiIcon } from '@/components/ui/icon';
import { uiTable } from '@/components/ui/table';
import { communications } from '@/pages/administration/order-list/item/communications-data/model';
import { CommunicationStatusBlock } from '@/pages/administration/order-list/item/communications-data/status-block';
import { UiTableColumn, UiTableViews } from '@/components/ui/table/model';
import { translate } from '@/utils/i18n.ts';
import {
  CommunicationsCreateNewModal,
} from '@/pages/administration/order-list/item/communications-data/create-new-modal';
import { CommunicationsTemplatesModal } from '@/pages/administration/order-list/item/communications-data/templates-modal';

const isComCreateModalVisible = ref(false);
const isTemplateComModalVisible = ref(false);

const tableColumns:Array<UiTableColumn> = [
  { label: translate('page.communications-data.dispatchDateAndTime'), field: 'dateAndTime' },
  { label: translate('page.communications-data.msgText'), field: 'msgText' },
  { label: translate('page.communications-data.communicationChannel'), field: 'channel' },
  { label: translate('page.communications-data.phoneMail'), field: 'phoneEmail' },
  {
    label: translate('page.communications-data.status'),
    field: 'status',
    renderComponent: CommunicationStatusBlock,
  },
];

const { b } = useStyle('communications-data');
</script>

<style scoped lang="scss">
$block: communications-data;

.#{$block} {
  padding: 20px 0px;

  &__widget-container {
    background: color('white');
    padding: 24px;
    border-radius: 12px;
    box-shadow: 0 0 16px 0 color('black', 0.07);
  }

  &__link {
    @include fontSemi14;
    line-height: 18px;
    display: flex;
    gap: 6px;
    align-items: center;
    text-decoration: none;
    color: color('primary-blue');
    margin: 6px 0 20px 0;

    @include hover {
      color: color('secondary-red');
    }
  }

  &__accent-yellow-text {
    @include fontSemi14;
    line-height: 18px;
    display: flex;
    gap: 4px;
    color: color('accent-yellow');
  }

  &__scrollable-container {
    width: 100%;
    overflow-x: auto;
  }

  &__status-block {
    @include fontSemi12;
    width: 109px;
    height: 36px;
    border-radius: 8px;
    display: flex;
    justify-content: center;
    align-items: center;
    background: color('secondary-gray-1');
    color: color('primary-black');
  }

  &__status-block-success {
    background: color('tertiary-green');
    color: color('secondary-green');
  }
}
</style>
