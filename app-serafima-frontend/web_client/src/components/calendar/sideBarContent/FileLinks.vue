<template>
  <template v-if="props.cItem">
    <div
      v-for="(item, index) in props.cItem.camunda_docs"
      :key="index"
      class="q-mb-md"
    >
      <template
        v-if="
          props.cItem &&
          props.cItem.actual_uploaded_file_names_list &&
          props.cItem.actual_uploaded_file_names_list.length > 1
        "
        >{{ index + 1 }}) {{ item.actual_uploaded_file_name }}
      </template>
      <template v-else>{{ item.actual_uploaded_file_name }}</template>
      <span @click="(e: Event) => showDeleteDocumentModal(e, item)">
        &nbsp;<b>&#10005;</b>
        <q-tooltip
          anchor="top middle"
          self="center left"
          class="bg-tooltip text-white"
          :style="toolTipStyle"
        >
          {{ DocumentSideBarType.deleteDocument }}
        </q-tooltip>
      </span>
      <div class="q-mt-sm row justify-between" style="gap: 5px">
        <q-btn
          style="background: white; flex-grow: 1"
          unelevated
          no-caps
          @click="
            (e: Event) =>
              openLink(
                e,
                item.download_file_link +
                  `&file_name=${item?.download_file_name ?? 'NULL'}`,
              )
          "
        >
          <q-icon name="arrow_downward" color="black" size="27px" />
          Скачать
        </q-btn>

        <q-btn
          style="background: white; flex-grow: 1"
          unelevated
          no-caps
          @click="(e: Event) => openLink(e, item.open_cloud_link)"
        >
          <q-icon name="arrow_outward" color="black" size="27px" />
          Открыть
        </q-btn>

        <!--        <q-icon-->
        <!--          name="document_scanner"-->
        <!--          color="accent"-->
        <!--          size="27px"-->
        <!--          @click="-->
        <!--            (e: Event) =>-->
        <!--              openDocumentSideBar(e, DocumentSideBarType.changeDocument, item)-->
        <!--          "-->
        <!--        >-->
        <!--          <q-tooltip-->
        <!--            anchor="top middle"-->
        <!--            self="center left"-->
        <!--            class="bg-tooltip text-white"-->
        <!--            :style="toolTipStyle"-->
        <!--          >-->
        <!--            {{ DocumentSideBarType.changeDocument }}-->
        <!--          </q-tooltip>-->
        <!--        </q-icon>-->
      </div>
    </div>

    <div class="q-mt-lg">
      <q-btn
        color="accent"
        unelevated
        no-caps
        padding="10px 48px"
        size="14px"
        style="border-radius: 8px; width: 100%"
        type="submit"
        @click="(e: Event) => openLogHistory(e, props.cItem?.document_id ?? 0)"
      >
        <q-icon name="history" color="white" size="27px" class="q-mr-sm" />
        История
      </q-btn>
    </div>

    <div class="q-mt-sm row justify-between" style="gap: 5px">
      <q-btn
        v-if="cItem?.camunda_docs.length"
        style="background: white; flex-grow: 1"
        unelevated
        no-caps
        @click="
          (e: Event) =>
            openDocumentSideBar(e, DocumentSideBarType.changeAllDocuments)
        "
      >
        <q-icon
          name="document_scanner"
          color="black"
          size="27px"
          class="q-mr-sm"
        />
        Замена
      </q-btn>

      <q-btn
        style="background: white; flex-grow: 1"
        unelevated
        no-caps
        @click="
          (e: Event) => openDocumentSideBar(e, DocumentSideBarType.addDocument)
        "
      >
        <q-icon
          name="insert_drive_file"
          color="black"
          size="27px"
          class="q-mr-sm"
        />
        Добавить
      </q-btn>
    </div>
  </template>

  <template v-else>
    <span
      @click="(e) => openLink(e, props.dfItem?.report_url ?? '')"
      :style="linkUrlStyle(props.dfItem?.report_url)"
    >
      Скачать документ
    </span>

    <!--            <span-->
    <!--              v-if="availableDfTypes.includes(cItem.row_df_data.df_type ?? '')"-->
    <!--              @click="(e) => downloadExcel(e, cItem.row_df_data.id ?? 0)"-->
    <!--              :style="linkUrlStyle(cItem.report_url)"-->
    <!--            >-->
    <!--              Скачать документ-->
    <!--            </span>-->
  </template>

  <!--   MODAL - USER HISTORY -->
  <LogsHistory
    v-if="!error"
    v-model="isShowLogHistory"
    :logsHistory="logsHistory"
  />

  <AreYouSureModal
    @confirmAction="deleteDocumentFn"
    v-model="isShowDeleteDocumentModal"
  />
</template>

<script setup lang="ts">
import {
  CamundaCalendarFactData,
  CamundaDoc,
  CamundaHistoryLog,
  DfCalendarFactData,
} from 'src/api/calendar/models';
import { useNotify } from 'src/composables/useNotify';
import { fetchLogHistory } from 'src/api/camunda/api';
import { ref } from 'vue';
import { DocumentSideBarType } from 'components/calendar/models';
import { deleteDocument } from 'src/api/calendar/api';

const { notifyError, notifySuccess } = useNotify();

const props = defineProps<{
  cItem: CamundaCalendarFactData | null;
  dfItem: DfCalendarFactData | null;
}>();

const emit = defineEmits(['openDocumentSideBar']);

const logsHistory = ref<CamundaHistoryLog[]>([]);
const error = ref<null | unknown>(null);
const isShowLogHistory = ref(false);
const isShowDeleteDocumentModal = ref(false);
const currentItem = ref<CamundaDoc | null>(null);
const toolTipStyle = ref<string>('font-size: 13px;');

// const camundaUrlStr = (
//   item: CamundaCalendarFactData | '',
//   fileName: string,
// ) => {
//   if (item === '') return '';
//   return `${item.file_url}&file_name=${fileName}` ?? '';
// };

const openLogHistory = async (event: Event, reportId: number) => {
  event.stopPropagation();
  try {
    const response = await fetchLogHistory(reportId);
    logsHistory.value = response.items;
  } catch (e) {
    notifyError(e, 'Ошибка с запросом истории логов');
    error.value = e;
  } finally {
    isShowLogHistory.value = true;
  }
};

const linkUrlStyle = (link: string | undefined | null) =>
  `${link ? 'color: #33ae8b;' : 'color: #6C869E;'};`;

function openLink(e: Event, url: string) {
  e.stopPropagation();
  if (url === '') return;
  try {
    window.open(url, '_blank');
  } catch (err) {
    notifyError(err, 'Ошибка');
    error.value = e;
  }
}

const openDocumentSideBar = (
  e: Event,
  sideBarType: (typeof DocumentSideBarType)[keyof typeof DocumentSideBarType],
  item?: CamundaDoc,
) => {
  e.stopPropagation();
  emit('openDocumentSideBar', sideBarType, item);
};

const showDeleteDocumentModal = (e: Event, item: CamundaDoc) => {
  e.stopPropagation();
  isShowDeleteDocumentModal.value = true;
  currentItem.value = item;
};

const deleteDocumentFn = async () => {
  try {
    await deleteDocument(currentItem.value?.id ?? 0);
    notifySuccess('Документ удален!');
    window.location.reload();
  } catch (e) {
    notifyError(e, 'Ошибка с удалением документа');
  }
};

// async function downloadExcel(e: MouseEvent, rowDataId: number) {
//   e.stopPropagation();
//   try {
//     const response = await getExcelByDfId(rowDataId);
//     window.open(response.url, '_blank');
//   } catch (err) {
//     notifyError(err, 'Ошибка при скачивании');
//   }
// }
</script>
