<template>
  <DialogWindow :title="title" @close="emit('close')">
    <div class="q-mt-auto q-pb-md">
      <q-form
        ref="form"
        @submit="onSubmit"
        class="q-gutter-y-md"
        :disabled="isSubmitting ? 'disabled' : undefined"
      >
        <ser-select
          :model-value="monitoring"
          label="Мониторинг"
          :options="monitoringOptions"
        />

        <ser-file
          v-model="file"
          required
          accept=".xls, .xlsx, application/vnd.ms-excel, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
        />

        <div>
          <ser-submit-button :loading="isSubmitting" />
        </div>
      </q-form>
    </div>
  </DialogWindow>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useNotify } from 'src/composables/useNotify';
import { useStore } from 'stores/useStore';
import { listUploadFunctions } from 'src/api/charts/api';
import { fetchOilCategory } from 'src/api/dashboard/api';

const { uiStore, mainStore } = useStore();

const keyFx =
  uiStore.dashboardUploadDataFunction as keyof typeof listUploadFunctions;

const uploadFunction =
  keyFx && keyFx in listUploadFunctions ? listUploadFunctions[keyFx] : null;

const emit = defineEmits(['close', 'open']);

const { notifyError, notifySuccess } = useNotify();

const title = 'Загрузка файла данных';

const isLoading = ref(false);
const form = ref();
const file = ref<File | null>(null);
const isSubmitting = ref(false);

const monitoring = ref<string>();
const monitoringOptions = ref<string[]>([]);

async function onSubmit() {
  if (!file.value || !uploadFunction) {
    return;
  }

  isLoading.value = true;
  isSubmitting.value = true;

  const query: Record<string, string | number> = {
    investment_project_id: mainStore.investmentProjectId,
  };

  if (monitoring.value) {
    query.monitoring_version = monitoring.value;
  }

  try {
    const formData = new FormData();
    formData.append('file', file.value);
    await uploadFunction(formData, query);

    notifySuccess('Файл загружен');
  } catch (error) {
    notifyError(error, 'Ошибка отправки файла');
  } finally {
    isLoading.value = false;
    isSubmitting.value = false;
    file.value = null;
    form.value.reset();
  }
}

async function fetchOptions() {
  try {
    const responseMonitoringPlan = await fetchOilCategory('monitoring');
    monitoringOptions.value = [...responseMonitoringPlan.data].map(
      (i) => i.full_name,
    );
  } catch (errorFetch) {
    console.error(errorFetch);
  }
}

onMounted(() => {
  monitoring.value = (mainStore.filters.monitoring as string[])?.[0];
  fetchOptions();
});
</script>

<style scoped lang="scss"></style>
