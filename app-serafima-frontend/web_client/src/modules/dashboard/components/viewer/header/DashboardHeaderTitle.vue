<template>
  <div class="flex column">
    <div
      class="text-tertiary text-caption text-weight-medium cursor-pointer max-width-300"
      @click="uiStore.showRootMenu = true"
    >
      {{ name }}
    </div>
    <slot name="title">
      <div class="">
        {{ route.meta?.subTitle }}
      </div>
    </slot>
  </div>
</template>

<script setup lang="ts">
import { computed, reactive } from 'vue';
import { useRoute } from 'vue-router';
import { useStore } from 'src/stores/useStore';
import { fetchMenuObject } from 'src/modules/rootMenu';

const route = useRoute();

const { mainStore, uiStore } = useStore();
const nameById = reactive({} as Record<string, string>);

const fetchNameSuperset = async (id: number) => {
  try {
    const response = await fetchMenuObject(id);
    const name = response.menu?.[0]?.object_label;
    if (name) {
      nameById[id] = name;
    }
  } catch (err) {
    console.log('Ошибка получения имени дашборда', err);
  }
};

const clusterNamesList = computed(() => {
  const list = {} as Record<number, string>;
  mainStore.investmentList
    .map((item) => item.cluster)
    .filter((item) => item)
    .forEach((item) => {
      list[item.id] = item.name;
    });
  return list;
});

const name = computed(() => {
  const key = route.params?.key as string;

  if (route.params?.key?.includes('-')) {
    const id = key.split('-')[1];
    const objectID = parseInt(id, 10);

    if (route.params.key?.includes('cluster-')) {
      return objectID in clusterNamesList.value
        ? `Кластер ${clusterNamesList.value[objectID]}`
        : 'Кластер';
    }

    if (route.params.key.includes('id-')) {
      if (!Object.keys(nameById).includes(id)) {
        fetchNameSuperset(objectID);
        return `Объект ${id}`;
      }

      return nameById[id];
    }
  }

  return mainStore.getInvestmentProjectName;
});
</script>

<style scoped lang="scss">
.max-width-300 {
  max-width: 300px;
  overflow: hidden;
  text-overflow: ellipsis;
}
</style>
