<template>
  <div ref="wrapperDiv" :class="b({ type: String(type) })" @click.stop="toggleToolbarMenu">
    <div :class="b('first-line')">
      <uiIcon
        v-if="nodeIcon"
        :name="nodeIcon"
        :size="16"
        :class="b('before-icon')"
      />

      <div :class="b('name')">
        {{ data.name }}
      </div>

      <div v-if="false" :class="b('timer')">
        24:00
      </div>
    </div>

    <div v-if="actionsCount" :class="b('actions')">
      {{ actionsCount }}  {{ declOfNum(actionsCount, ['действие', 'действия', 'действий']) }}
    </div>

    <!-- входная точка появится -->
    <Handle
      type="target"
      :position="Position.Top"
      :style="{ backgroundColor: 'rgba(var(--color-secondary-gray-2))' }"
    />

    <!-- выходная точка появится -->
    <Handle
      type="source"
      :position="Position.Bottom"
      :style="{ backgroundColor: 'rgb(var(--color-secondary-gray-3))' }"
    />

    <!-- окно настроек (статуса или условия) -->
    <NodeToolbar
      :is-visible="isVisible"
      :position="nodeToolbarPosition"
      align="start">
      <div ref="nodeToolbarRef">
        <statusNodeToolbar v-bind="props" />
      </div>
    </NodeToolbar>
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import { Handle, type NodeProps, Position } from '@vue-flow/core';
import { NodeToolbar } from '@vue-flow/node-toolbar';
import { useStyle } from '@/utils/style.ts';
import { BaseNodeProps, FlowNodeData, FlowNodeType } from '@/pages/administration/status-models/item/components/vue-flow/model.ts';
import { uiIcon } from '@/components/ui/icon';
import emitter from '@/utils/globalEventEmitter.ts';
import { declOfNum, id } from '@/helpers';
import {
  statusNodeToolbar,
} from '@/pages/administration/status-models/item/components/vue-flow/components/status-node-toolbar';
import { useVueFlowStore } from '@/pages/administration/status-models/item/components/vue-flow/store.ts';

const props = defineProps<NodeProps<FlowNodeData> & BaseNodeProps>();

const { b } = useStyle('layout-node');

const store = useVueFlowStore();

const wrapperDiv = ref<HTMLDivElement | null>(null);
const nodeToolbarRef = ref<HTMLDivElement | null>(null);
const nodeToolbarPosition = ref(Position.Right);
const isVisible = ref(false);
const nodeId = ref(id());

onMounted(() => {
  emitter.on('VueFlow.Zone.Clicked', closeToolbarMenu);
  emitter.on('VueFlow.Node.ToolbarOpen', onEventToolbarOpen);
  document.addEventListener('keydown', onKeyDown);
});

onBeforeUnmount(() => {
  emitter.off('VueFlow.Zone.Clicked', closeToolbarMenu);
  emitter.off('VueFlow.Node.ToolbarOpen', onEventToolbarOpen);
  document.removeEventListener('keydown', onKeyDown);
});

const actionsCount = computed(() => {
  const actions = store.entityActions[props.id] || [];

  return actions.length;
});

const nodeIcon = computed(() => {
  // eslint-disable-next-line default-case
  switch (props.type) {
    case FlowNodeType.status:
      return 'cube';
    case FlowNodeType.condition:
      return 'romb';
    case FlowNodeType.action:
      return 'action';
  }

  return null;
});

function toggleToolbarMenu() {
  const rect = wrapperDiv.value?.getBoundingClientRect();

  if (!isVisible.value && rect && rect.x && rect.width) {
    const toolbarWidth = 300;
    const windowWidth = window.outerWidth;
    const nodePosition = rect.x + rect.width;
    const rightToolbarWidth = props.isOpenedToolbar ? 300 : 0;

    if (nodePosition + toolbarWidth + rightToolbarWidth < windowWidth) {
      nodeToolbarPosition.value = Position.Right;
    } else {
      nodeToolbarPosition.value = Position.Left;
    }
  }

  isVisible.value = !isVisible.value;

  if (isVisible.value) {
    emitter.emit('VueFlow.Node.ToolbarOpen', { id: nodeId.value });
  }
}

function closeToolbarMenu() {
  isVisible.value = false;
}

function onKeyDown(event: KeyboardEvent) {
  if (event.key === 'Escape') {
    closeToolbarMenu();
  }
}

function onEventToolbarOpen({ id }: { id: string }) {
  if (nodeId.value !== id) {
    closeToolbarMenu();
  }
}
</script>

<style scoped lang="scss">
.layout-node {
  background-color: color('white');
  border-radius: 8px;
  border: 1px solid color('white');
  max-width: 240px;
  box-sizing: border-box;

  &__first-line {
    display: flex;
    align-items: center;
    justify-content: center;
  }

  &__actions {
    @include font10;

    margin-top: 6px;
    background-color: color(disabled);
    border-radius: 4px;
    color: color(primary-blue);
    text-align: center;
    min-width: 100px;
    padding: 2px 10px;
  }

  &__name {
    margin-left: 4px;
  }

  &__timer {
    @include font10;
    color: color(secondary-gray-4);
    margin-left: 20px;
  }

  &--type--status {
    @include font12;
    padding: 8px 16px;
    white-space: nowrap;
    border-color: color(secondary-gray-3);
  }

  &--type--condition {
    @include font12;
    padding: 8px 16px;
  }

  &--type--action {
    @include font10;
    padding: 8px 12px;
  }
}
</style>
