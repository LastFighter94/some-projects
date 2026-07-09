<template>
  <q-page class="full-height">
    <NoInvestPanel />

    <GanttTotalMain
      v-if="isReady && isCorrectProjectId && mainStore.getInvestmentProjectName"
      :projectName="mainStore.getInvestmentProjectName"
      :projectId="mainStore.investmentProjectId"
    />
  </q-page>
</template>

<script setup lang="ts">
import { useRoute, useRouter } from 'vue-router';
import { useMainStore } from 'src/stores/mainStore';
import { onMounted, nextTick, ref } from 'vue';
import { useInvestmentProject } from 'src/composables/useInvestmentProject';

const { isCorrectProjectId, watchProjectId } = useInvestmentProject();

const mainStore = useMainStore();
const route = useRoute();
const router = useRouter();
const isReady = ref(false);

async function replaceUrl() {
  const investmentProjectID = mainStore.investmentProjectId;

  router.replace({
    name: router.currentRoute.value.name,
    params: { investmentProjectID },
  });
}

onMounted(async () => {
  await mainStore.loadMonitoringList();
  await mainStore.loadInvestmentList();

  const { investmentProjectID } = route.params;
  if (investmentProjectID && +investmentProjectID > 0) {
    mainStore.setInvestmentProjectId(+investmentProjectID);
    await nextTick();
  }

  isReady.value = true;
});

watchProjectId(replaceUrl);
</script>

<style scoped lang="scss"></style>
