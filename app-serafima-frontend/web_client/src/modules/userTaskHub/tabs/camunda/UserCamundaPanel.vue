<template>
  <!-- BODY -->
  <div class="full-height">
    <!-- LOADING -->
    <GridLoader v-if="isInitLoading" />
    <ErrorData v-else-if="!isInitLoading && error" :error="error" />

    <!-- CONTENT -->
    <UserCamundaTable
      v-else
      v-model:pagination="pagination"
      :dataRawCamunda
      :loading="isLoading"
      @openFileSideBar="openSideBarAddFile"
      @update:pagination="fetchData"
    />

    <SideBarAddCamundaFile
      v-if="isModalOpen"
      :isModalOpen="isModalOpen"
      :currentCamundaRow="currentCamundaRow"
      :sideBarAction="sideBarAction"
      @close="onClose"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';

import { fetchCamundaAssignments } from 'src/api/camunda/api';
import { CamundaAssignment } from 'src/api/camunda/models';
import { SidebarCamundaActions } from 'src/modules/userTaskHub/types';

import { usePagination } from 'src/composables/usePagination';

const props = defineProps<{
  email: string;
  isAllAssignmentsAllowed: boolean;
}>();

const { pagination } = usePagination();

const isLoading = ref(false);
const isInitLoading = ref(true);
const error = ref<null | unknown>(null);
const dataRawCamunda = ref<Array<CamundaAssignment>>([]);

const isModalOpen = ref<boolean>(false);
const sideBarAction = ref<SidebarCamundaActions>('load file');

const currentCamundaRow = ref<CamundaAssignment>({
  id: 0,
  camunda_id: 0,
  title: '',
  content: '',
  owner_fio: '',
  responsible_fio: '',
  responsible_email: '',
  owner_email: '',
  file_name: '',
  file_path: '',
  file_url: '',
  completion_date: '',
  file_creation_date: '',
  is_uploaded: false,
  responsibles: [],
  actual_uploaded_file_names_list: [],
  camunda_docs: [],
  data_source: null,
  source_links: [],
});

const openSideBarAddFile = (
  camundaRow: CamundaAssignment,
  action: SidebarCamundaActions,
) => {
  currentCamundaRow.value = camundaRow;
  isModalOpen.value = true;
  sideBarAction.value = action;
};

const transformDataForFront = (payload: CamundaAssignment[]) =>
  payload.map((item: CamundaAssignment) => ({
    ...item,
    file_path: item.file_path === null ? '' : item.file_path,
  }));

async function fetchData() {
  isLoading.value = true;

  try {
    const { data, total_records: totalRecords } = await fetchCamundaAssignments(
      {
        email: props.isAllAssignmentsAllowed
          ? 'all'
          : props.email.toLowerCase(),
        limit: pagination.value.rowsPerPage,
        offset: pagination.value.page - 1,
        sortBy: pagination.value.sortBy || undefined,
        sortDirection: pagination.value.descending === true ? 'desc' : 'asc',
      },
    );

    dataRawCamunda.value = transformDataForFront(data);

    pagination.value.rowsNumber = totalRecords;
  } catch (fetchError) {
    error.value = fetchError;
  } finally {
    isLoading.value = false;
    isInitLoading.value = false;
  }
}

const onClose = async (refresh: boolean) => {
  isModalOpen.value = false;
  if (refresh) await fetchData();
};

onMounted(async () => {
  await fetchData();
});
</script>

<style scoped lang="scss"></style>
