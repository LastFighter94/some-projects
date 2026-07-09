<template>
  <q-tree
    ref="refTree"
    :nodes="props.tree"
    :accordion="false"
    :duration="150"
    node-key="uid"
    icon="keyboard_arrow_right"
    @lazy-load="emit('lazyLoad', $event)"
  >
    <template v-slot:default-header="{ node }">
      <span
        :class="{
          clickable: true,
          checked: currentInvestNodesUid?.includes(node.uid),
          current: currentInvestNode?.uid === node.uid,
        }"
        @click.stop.prevent="clickToNode(node)"
      >
        {{ node.label }}
      </span>
    </template>
  </q-tree>
</template>

<script setup lang="ts">
import { ref, watch, nextTick, computed } from 'vue';
import type { MenuNode } from 'src/modules/rootMenu/types/menuNode';

const emit = defineEmits(['click', 'lazyLoad']);

const props = defineProps<{
  tree: MenuNode[];
  checkedNodeId?: string[];
  currentInvestNode: MenuNode | null;
}>();

const refTree = ref();

const clickToNode = (node: MenuNode) => {
  refTree.value.setExpanded(node.uid, true);
  emit('click', node);
};

const currentInvestNodesUid = computed(() => {
  const arr = [];

  if (props.currentInvestNode) {
    arr.push(props.currentInvestNode.uid);
  }
  if (props.currentInvestNode?.parentUid) {
    arr.push(props.currentInvestNode.parentUid);
  }
  if (props.checkedNodeId?.length) {
    arr.push(...props.checkedNodeId);
  }

  return arr;
});

const openCurrentParentNode = () => {
  const { currentInvestNode } = props;

  if (currentInvestNode?.parentUid && props.tree?.length) {
    const uid = currentInvestNode.parentUid;
    nextTick(() => {
      refTree.value?.setExpanded(uid, true);
    });
  }
};

watch(() => props.currentInvestNode, openCurrentParentNode);
</script>

<style scoped lang="scss">
.clickable {
  color: $primary;
  cursor: pointer;
  height: 100%;
  min-width: 100px;
  width: 100%;
  transition: 300ms;
  &:hover {
    color: $accent;
  }
}

span.checked {
  font-weight: 600;
  &::after {
    content: '';
    position: absolute;
    top: 50%;
    right: 16px;
    transform: translateY(-50%);
    width: 8px;
    height: 8px;
    background-color: $accent;
    border-radius: 50%;
  }
}

span.current {
  color: $accent;
}
</style>
