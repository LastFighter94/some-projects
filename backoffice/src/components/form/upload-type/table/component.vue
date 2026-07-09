<template>
  <modalDialog
    v-model:visible="visibleDialog"
    min-height="calc(100vh - 250px)"
    max-width="1200px"
    @update:visible="emitVisibleDialog"
  >
    <template #header>
      <div :class="b('title')">{{ title }}</div>
      <div :class="b('header')">
        <formInput
          v-model:value="search"
          :placeholder="$t('ui.upload-type.search')"
          :class="b('search')"
        />

        <div :class="b('actions')">
          <div :class="b('choosed')">{{ $t('ui.upload-type.choosedCount') }}: {{ selectedItems.length }}</div>

          <formButton
            :view="FormButtonViews.secondary"
            :class="b('clear')"
            @click="selectedItems = []"
          >
            {{ $t('ui.upload-type.clear') }}
          </formButton>

          <formButton
            :class="b('save')"
            @click="addFilesClicked"
          >
            {{ $t('ui.upload-type.save') }}
          </formButton>
        </div>
      </div>
    </template>

    <uiTable
      :page-size="pageSize"
      v-model:page="activePage"
      :class="b('table')"
      :columns="tableColumns"
      :rows="tableRows"
      :total-pages="totalPages"
      :loading="isLoadingTable || isLoadingSave"
      :selected-rows="selectedItems"
      can-select-row
      @update:page="onUpdateTablePage"
      @update:page-size="onUpdatePageSize"
      @update:selected-rows="onUpdateSelectedRows"
    />
  </modalDialog>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue';
import throttle from 'lodash/throttle';
import { modalDialog } from '@/components/modal/dialog';
import { useStyle } from '@/utils/style.ts';
import { formButton } from '@/components/form/button';
import { formInput } from '@/components/form/input';
import { uiTable } from '@/components/ui/table';
import { FormButtonViews } from '@/components/form/button/model';
import api from '@/api';
import { MultimediaFile } from '@/api/generated/multimedia';
import { ProductPhoto } from '@/pages/catalog/shared/product-photo';
import { translate } from '@/utils/i18n.ts';
import { formatDate } from '@/helpers/date.ts';
import { FormUploadTypeTableEvents } from './model';
import { useMultimedia } from '@/composables/multimedia';

const { b } = useStyle('form-upload-type-table');

const emit = defineEmits(Object.values(FormUploadTypeTableEvents));

const props = defineProps({
  /**
   * v-model:visible
   */
  visible: {
    type: Boolean,
    default: false,
  },
  /**
   * v-model:visible
   */
  type: {
    type: String,
    default: '',
  },

  /**
   * медиа ли это
   */
  isMedia: {
    type: Boolean,
    default: false,
  },
});

const miltimedia = useMultimedia();

const search = ref('');
const pageSize = ref(10);
const activePage = ref(1);
const tableRows = ref<MultimediaFile[]>([]);
const totalPages = ref(1);
const isLoadingTable = ref(false);
const isLoadingSave = ref(false);
const selectedItems = ref<MultimediaFile[]>([]);
const visibleDialog = ref(props.visible);

const tableColumnsMedia = [
  { label: 'ID', field: 'id' },
  { label: translate('page.product-modal.photo'), field: 'photo', renderComponent: ProductPhoto, width: '60px' },
  { label: 'Название документа', field: 'name' },
  { label: 'Для чего используется', field: 'groupId' },
  { label: translate('ui.table.created'), field: 'createdAt', renderField: (row: any) => formatDate(row.createdAt as string, 'DD.MM.YYYY HH:mm') },
  // { label: translate('ui.table.updated'), field: 'modifiedAt', renderField: (row: any) => formatDate(row.modifiedAt as string, 'DD.MM.YYYY HH:mm') },
];

const tableColumnsDocument = [
  { label: 'ID', field: 'id' },
  { label: 'Тип', field: 'groupId' },
  { label: 'URL', field: 'path' },
  { label: translate('ui.table.created'), field: 'createdAt', renderField: (row: any) => formatDate(row.createdAt as string, 'DD.MM.YYYY HH:mm') },
  // { label: translate('ui.table.updated'), field: 'modifiedAt', renderField: (row: any) => formatDate(row.modifiedAt as string, 'DD.MM.YYYY HH:mm') },
];

watch(search, throttle(() => {
  activePage.value = 1;
  fetchData();
}, 500, { leading: true }));

const tableColumns = computed(() => {
  return !props.isMedia ? tableColumnsDocument : tableColumnsMedia;
});

const title = computed(() => {
  return !props.isMedia ? 'Документы' : 'Мультимедиа';
});

function onUpdatePageSize(size: number) {
  pageSize.value = size;

  fetchData();
}

function onUpdateTablePage(page: number, loadMore: boolean) {
  activePage.value = page;

  fetchData(loadMore);
}

function onUpdateSelectedRows(items: MultimediaFile[]) {
  selectedItems.value = items;
}

async function fetchData(loadMore = false) {
  try {
    isLoadingTable.value = true;

    const { data } = await api.multimedia.viewGroupController.getParents(props.type, activePage.value, pageSize.value);

    // нажали кнопку загрузить еще - данные докинем в таблицу
    if (loadMore) {
      // @ts-ignore
      tableRows.value = [...tableRows.value, ...data.items as Array<MultimediaFile>];
    } else {
      // @ts-ignore
      tableRows.value = (data.items || []) as Array<MultimediaFile>;
    }

    totalPages.value = Math.ceil(data.total as number / pageSize.value);
  } catch (error) {
    // eslint-disable-next-line
    console.log(error);
  } finally {
    isLoadingTable.value = false;
  }
}

async function addFilesClicked() {
  try {
    isLoadingSave.value = true;

    const { data } = await api.multimedia.viewGroupController.searchMultimediaFiles({
      page: 1,
      size: 1000,
      ids: (selectedItems.value || []).map((file) => file.id as string),
    });

    const formedMediaFiles = (selectedItems.value || [])
      .map((file) => {
        const resizes = (data.items || {})[file.id as string] || [];
        return miltimedia.formMultimediaData([{ ...file }, ...resizes]);
      });

    emit(FormUploadTypeTableEvents.select, {
      files: formedMediaFiles,
      group: props.type,
    });
  } catch (error) {
    // eslint-disable-next-line
    console.log(error);
  } finally {
    isLoadingSave.value = false;
  }
}

function emitVisibleDialog(value: boolean) {
  emit(FormUploadTypeTableEvents.updateVisible, value);
}

onMounted(() => {
  fetchData();
});
</script>

<style scoped lang="scss">
.form-upload-type-table {
  &__title {
    @include fontBold20;
    margin-bottom: 32px;
  }

  &__header {
    display: flex;
    justify-content: space-between;
    margin-bottom: 32px;
  }

  &__search {
    width: 400px;
  }

  &__actions {
    display: flex;
    align-items: center;
  }

  &__clear {
    margin-right: 24px;
  }

  &__choosed {
    margin-right: 8px;
  }

  &__save, &__clear {
    width: 168px;
  }
}
</style>
