<template>
  <!-- BODY -->
  <div class="confluence-main full-height">
    <div
      v-if="!loadingStore.isLoading && filledInvestmentList.length"
      class="column q-gutter-xl q-pa-lg"
    >
      <template v-for="(list, name, index) in clusterList" :key="index">
        <div v-if="list && list.length > 0">
          <div class="text-h6 text-center q-mb-md">{{ name }}</div>
          <div class="flex flex-wrap justify-center q-gutter-xl">
            <HomeLinkItem
              v-for="item in list"
              :key="item.id"
              :item="item"
              @redirect="onRedirect"
            />
          </div>
        </div>
      </template>
    </div>

    <ErrorData
      v-if="!error && !filledInvestmentList.length"
      label="Нет доступных инвестиционных проектов"
      no-main
    />

    <ErrorData v-if="error && !filledInvestmentList.length" :error="error" />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useUrl } from 'src/composables/useUrl';
import { InvestmentProject } from 'src/api/models';
import { useStore } from 'src/stores/useStore';
import { useInvestmentProject } from 'src/composables/useInvestmentProject';

const { router } = useUrl();
const { mainStore, loadingStore } = useStore();
const { filledInvestmentList, clusterList } = useInvestmentProject();

const error = ref<null | unknown>(null);

const onRedirect = (routerName: string, projectItem: InvestmentProject) => {
  mainStore.setInvestmentProjectId(projectItem.id);
  router.push({ name: routerName });
};
</script>

<style scoped lang="scss"></style>
