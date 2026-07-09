<template>
  <LayoutNode v-bind="props" />
</template>

<script setup lang="ts">
import type { NodeProps } from '@vue-flow/core';
import LayoutNode from './layout-node.vue';
import { BaseNodeProps, FlowNodeData } from '@/pages/administration/status-models/item/components/vue-flow/model.ts';

const props = defineProps<NodeProps<FlowNodeData> & BaseNodeProps>();
</script>

<style scoped lang="scss">

</style>
