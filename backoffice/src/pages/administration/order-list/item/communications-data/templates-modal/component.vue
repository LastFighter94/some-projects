<template>
  <modalDialog
    :class="b()"
    max-width="1132px"
    :title="$t('page.communications-data.templates')"
    v-model:visible="localVisible"
    @update:visible="emitVisibleDialog"
  >
    <div :class="b('search-line')">
      <formInput
        icon="search"
        :class="b('search')"
        :placeholder="$t('page.communications-data.searchNameId')"
        v-model:value="filter.search"
        @update:value="emitUpdateSearch"
      />

      <formButton :class="b('button')" @click="selectTemplate">
        Выбрать
      </formButton>
    </div>

    <uiTable
      :columns="tableColumns"
      :rows="templates"
      :total-pages="totalPages"
      :filter="filter"
      :sort="filter.sort || {}"
      :page-size="filter.size"
      can-select-row
      show-table-paginator
    />
  </modalDialog>
</template>1

<script setup lang="ts">
import { ref, reactive } from 'vue';
import { modalDialog } from '@/components/modal/dialog';
import { uiTable } from '@/components/ui/table';
import { UiTableColumn } from '@/components/ui/table/model.ts';
import { translate } from '@/utils/i18n.ts';
import {
  CommunicationsModalEvents,
  templates,
} from '@/pages/administration/order-list/item/communications-data/model.ts';
import { UiTablePaginations } from '@/components/ui/table/pagination/model.ts';
import { formButton } from '@/components/form/button';
import { formInput } from '@/components/form/input';
import { useStyle } from '@/utils/style.ts';

const props = defineProps({
  /**
   * v-model:visible
   */
  visible: {
    type: Boolean,
    default: false,
  },
});

const localVisible = ref(props.visible);
const filter = reactive({
  size: UiTablePaginations.ten,
  search: '',
  sort: {},
});
const totalPages = ref(1);

const tableColumns: Array<UiTableColumn> = [
  {
    label: translate('page.communications-data.name'),
    field: 'name',
    sortKey: 'name',
  },
  {
    label: translate('page.communications-data.msgText'),
    field: 'msgText',
    sortKey: 'msgText',
  },
  {
    label: translate('page.communications-data.purpose'),
    field: 'purpose',
    sortKey: 'purpose',
  },
  {
    label: translate('page.communications-data.communicationChannel'),
    field: 'channel',
    sortKey: 'channel',
  },
];

function selectTemplate() {}

const emit = defineEmits(Object.values(CommunicationsModalEvents));

// eslint-disable-next-line
function emitUpdateSearch(_value: string) {
  // TODO: добавить обработчик
}

function emitVisibleDialog(value: boolean) {
  emit(CommunicationsModalEvents.updateVisible, value);
}

const { b } = useStyle('communications-templates-modal');
</script>

<style scoped lang="scss">
$block: communications-templates-modal;

.#{$block} {
  &__search-line {
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 32px;
  }

  &__search {
    width: 480px;
    box-shadow: 0 0 16px 0 rgba(0, 0, 0, 0.07);
  }

  &__button {
    width: 168px;
  }
}
</style>
