<template>
  <RootMenuWrapper v-model:visible="isVisible">
    <GridLoader v-if="isLoading" />
    <ErrorData v-if="!isLoading && error" :error="error" />

    <div v-if="!isLoading && !error" class="menu-wrapper">
      <q-scroll-area class="menu-scroll-area">
        <RootMenuTree
          :tree="menu"
          :currentInvestNode="currentNode"
          :checkedNodeId="currentDashboardNodes"
          @click="handleNodeClick"
          @close="isVisible = false"
          @lazyLoad="onLazyLoad"
        />
      </q-scroll-area>
    </div>
  </RootMenuWrapper>
</template>

<script setup lang="ts">
import { computed, watch, ref, onMounted } from 'vue';
import { useMainStore } from 'src/stores/mainStore';
import { useRouter, useRoute } from 'vue-router';
import type { MenuNode } from './types/menuNode';
import { transformMenu } from './helpers/transformMenu';
import { fetchMenu } from './api/api';

const emit = defineEmits(['update:model-value']);

const props = defineProps<{
  modelValue: boolean;
}>();

const router = useRouter();
const route = useRoute();
const mainStore = useMainStore();
const currentNode = ref<MenuNode | null>(null);
const currentDashboardNodes = ref<string[]>([]);

const isVisible = computed({
  get: () => props.modelValue,
  set: (v) => emit('update:model-value', v),
});

const isLoading = ref(false);
const error = ref<null | unknown>(null);
const menu = ref<MenuNode[]>([]);

function searchAndSetCurrentNode() {
  const id = mainStore.investmentProjectId;
  menu.value.forEach((rootNode) => {
    rootNode.children.forEach((node) => {
      if (node.id === id) {
        currentNode.value = node;
      }
    });
  });
}

async function fetchData(id: number, depth: number) {
  try {
    isLoading.value = true;

    const response = await fetchMenu({ object_id: id, depth });

    return transformMenu(response.menu);
  } catch (errorFetch) {
    error.value = errorFetch;
  } finally {
    isLoading.value = false;
  }
  return [] as MenuNode[];
}

async function onLazyLoad({
  node,
  done,
  fail,
}: {
  node: MenuNode;
  done: (children?: readonly MenuNode[]) => void;
  fail: () => void;
}) {
  try {
    const response = await fetchMenu({ object_id: node.objectId, depth: 2 });
    const subMenu = transformMenu(response.menu, node.level);
    const current = subMenu.find((n) => n.id === node.id);
    if (current) {
      done(current.children);
    } else {
      done([]);
    }
  } catch (errorFetch) {
    fail();
  }
}

async function firstLoad() {
  menu.value = await fetchData(0, 2);
  searchAndSetCurrentNode();
}

const handleNodeClick = async (node: MenuNode) => {
  if (node.type === 'cluster') {
    router.push({ name: 'dashboard', params: { key: node.uid } });
    // return;
  }

  if (node.type === 'invest') {
    mainStore.setInvestmentProjectId(node.id);
    if (route.name === 'develop') {
      router.push('/');
    }
    if (route.name === 'dashboard') {
      router.push({ name: 'dashboard', params: { key: node.uid } });
    }
    if (route.name === 'dashboardEditor') {
      router.push({ name: 'dashboardEditor', params: { key: node.uid } });
    }
  }

  if (node.type === 'id') {
    // router.push({ name: 'develop' });
    router.push({ name: 'dashboard', params: { key: node.uid } });
  }

  isVisible.value = false;
};

onMounted(async () => {
  // Static Lazy loading
  setTimeout(() => {
    if (!isLoading.value && !menu.value.length && !isVisible.value) {
      firstLoad();
    }
  }, 2000);
});

watch(
  isVisible,
  async (isOpen) => {
    if (!isLoading.value && !menu.value.length && isOpen) {
      firstLoad();
    }
    searchAndSetCurrentNode();
  },
  { immediate: true },
);

watch(
  () => route.params.key,
  (key) => {
    if (key) {
      currentDashboardNodes.value = [key as string];
    }
  },
  { immediate: true },
);
</script>

<style scoped lang="scss">
.menu-wrapper {
  overflow-y: auto;
  height: 100%;

  .menu-scroll-area {
    height: 100%;
    width: 100%;
  }
}
</style>
