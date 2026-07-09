<template>
  <!-- BODY -->
  <div class="confluence-main full-height">
    <template v-if="!error">
      <ConfluenceItem
        v-if="selectedMemo"
        :memo="selectedMemo"
        @close="selectedMemo = null"
      />
      <ConfluenceList v-else :list="memoList" @select="onSelectItem" />
    </template>

    <ErrorData v-if="error" :error="error" />
  </div>

  <!-- HEADER -->
  <TeleportTarget to="#page-header">
    <ConfluenceHeader
      :title="selectedMemo?.title ?? ''"
      :haveBack="selectedMemo !== null"
      @close="onHome"
    />
  </TeleportTarget>
</template>

<script setup lang="ts">
import { ref, onMounted, watch } from 'vue';
import { useUrl } from 'src/composables/useUrl';
import { fetchConfluence } from 'src/api/api';
import { useStore } from 'src/stores/useStore';
import { IMemo } from './model';

const { loadingStore } = useStore();

const error = ref<null | unknown>(null);
const selectedMemo = ref<null | IMemo>(null);

const { router, route } = useUrl();

const memoList = ref<Array<IMemo>>([]);

function onSelectItem(item: IMemo): void {
  selectedMemo.value = item;
  router.push({
    name: 'confluenceItem',
    params: { title: selectedMemo.value.title },
  });
}

function onHome(): void {
  if (selectedMemo.value) {
    selectedMemo.value = null;
    router.push({
      name: 'confluence',
      params: {},
    });
  } else {
    router.push({ name: 'home' });
  }
}

async function fetchData() {
  try {
    loadingStore.startLoading();
    const response = await fetchConfluence();
    memoList.value = response?.confluence_memo ?? [];
  } catch (errorFetch) {
    error.value = errorFetch;
  } finally {
    loadingStore.stopLoading();
  }
}

onMounted(async () => {
  await fetchData();

  // on load show item memo
  const currentItem =
    memoList.value.find((item) => item.title === route.params.title) ?? null;

  if (currentItem) {
    onSelectItem(currentItem);
  }
});

watch(
  () => route.params.title as string,
  (urlTitle: string) => {
    if (!urlTitle && selectedMemo.value) {
      selectedMemo.value = null;
    }
  },
);
</script>

<style scoped lang="scss"></style>
