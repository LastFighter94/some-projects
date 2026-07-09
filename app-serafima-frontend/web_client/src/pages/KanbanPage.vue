<template>
  <q-page class="bg-inverted overflow-auto full-height">
    <KanbanMain v-if="projectGateData" :cards="projectGateData" />

    <NoInvestPanel />

    <template v-if="isCorrectProjectId">
      <NoData v-if="!loadingStore.isLoading && !projectGateData && !error" />

      <ErrorData v-if="!loadingStore.isLoading && error" :error="error" />
    </template>
  </q-page>
</template>

<script setup lang="ts">
import { fetchBoards, ProjectCard } from 'src/api/api';
import { ref, onMounted, nextTick } from 'vue';
import { useStore } from 'src/stores/useStore';
import { useInvestmentProject } from 'src/composables/useInvestmentProject';
import { useRoute, useRouter } from 'vue-router';

const route = useRoute();
const router = useRouter();

const { mainStore, loadingStore } = useStore();

const error = ref<null | unknown>(null);

const projectGateData = ref<ProjectCard[]>();

const { isCorrectProjectId, watchProjectId } = useInvestmentProject();

async function fetchData() {
  loadingStore.startLoading();
  try {
    const response = await fetchBoards(mainStore.investmentProjectId);
    projectGateData.value = response.projects;
  } catch (errorFetch) {
    error.value = errorFetch;
  } finally {
    loadingStore.stopLoading();
  }
}

async function replaceUrlAndFetchData() {
  const investmentProjectID = mainStore.investmentProjectId;

  router.replace({
    name: 'kanban',
    params: { investmentProjectID },
  });

  fetchData();
}

onMounted(async () => {
  const { investmentProjectID } = route.params;
  if (investmentProjectID && +investmentProjectID > 0) {
    mainStore.setInvestmentProjectId(+investmentProjectID);
    await nextTick();
  }
  await mainStore.loadResponsibleUsers();
});

watchProjectId(replaceUrlAndFetchData);
</script>

<style scoped lang="scss"></style>
