<template>
  <!-- BODY -->
  <div class="full-height">
    <!-- LOADING -->
    <GridLoader v-if="isLoading" />
    <ErrorData v-else-if="!isLoading && error" :error="error" />

    <!-- CONTENT -->
    <template v-else>
      <div>
        <div class="text-h5">Отклонения</div>
        <UserDeviationsTable :dataRaw @createReason="openReasonCreate" />
      </div>
    </template>

    <RightDialogPanel :modelValue="showReasonCreate" @close="deviation = null">
      <DialogWindow
        title="Причина отклонения"
        :isShowBack="false"
        @close="deviation = null"
      >
        <UserDeviationsReasonCreate
          v-if="deviation"
          :deviation
          :deviationCategories
          @create="fetchData"
        />
      </DialogWindow>
    </RightDialogPanel>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import {
  fetchUserDeviation,
  fetchDeviationCategories,
} from 'src/api/deviations/api';
import { Deviation, DeviationCategory } from 'src/api/deviations/models';

const props = defineProps<{ userId: number }>();

const isLoading = ref(true);
const error = ref<null | unknown>(null);
const dataRaw = ref<Deviation[]>([]);
const deviationCategories = ref<DeviationCategory[]>([]);

const deviation = ref<Deviation | null>(null);
const showReasonCreate = computed(() => !!deviation.value);

const openReasonCreate = (data: Deviation) => {
  deviation.value = data;
};

const fetchData = async () => {
  isLoading.value = true;
  try {
    const promises = [
      fetchUserDeviation(props.userId),
      fetchDeviationCategories(),
    ];

    const result = await Promise.all(promises);

    const [deviationsData, categoriesData] = result as [
      { deviations: Deviation[] },
      { categories: DeviationCategory[] },
    ];

    dataRaw.value = deviationsData.deviations;
    deviationCategories.value = categoriesData.categories;
  } catch (fetchError) {
    error.value = fetchError;
  } finally {
    isLoading.value = false;
  }
};

onMounted(fetchData);
</script>

<style scoped lang="scss"></style>
