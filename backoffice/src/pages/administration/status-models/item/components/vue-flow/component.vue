<template>
  <div :class="b('dnd-flow')" @drop="onDrop">
    <blockCoverLoader :visible="isLoading" />

    <uiIcon
      name="plus-circle-blue"
      :size="30"
      type="solid"
      :class="b('add-icon')"
      @click="showEntityToolbar = !showEntityToolbar"
    />
    <!-- окно с добавлением элементов -->
    <toolbarEntityItems v-model:visible="showEntityToolbar" />

    <VueFlow
      :nodes="initialNodes"
      :edges="initialEdges"
      :class="b()"
      :min-zoom="0.7"
      fit-view-on-init
      @edge-update="onEdgeUpdate"
      @connect="onConnect"
      @dragover="onDragOver"
      @dragleave="onDragLeave"
      @click="onZoneClicked"
    >
      <!-- Элементы управления (+ - и тд) -->
      <Controls />

      <!-- Зона куда можно перетащить ноду (добавить на схему) -->
      <dropZone
        :style="{
          backgroundColor: isDragOver ? '#e7f3ff' : 'transparent',
          transition: 'background-color 0.2s ease',
        }"
        @click="onZoneClicked"
      />

      <!-- Ноды с типом status -->
      <template #node-status="statusProps">
        <StatusNode v-bind="statusProps" :is-opened-toolbar="showEntityToolbar" />
      </template>

      <!-- Ноды с типом condition -->
      <template #node-condition="conditionProps">
        <ConditionNode v-bind="conditionProps" :is-opened-toolbar="showEntityToolbar" />
      </template>
    </VueFlow>
  </div>
</template>

<script setup lang="ts">
import { onMounted, PropType, ref } from 'vue';
import type { Edge, EdgeUpdateEvent, Connection } from '@vue-flow/core';
import { VueFlow, useVueFlow } from '@vue-flow/core';
import { Controls } from '@vue-flow/controls';
import { FlowEdge, FlowNode, FlowNodeType, ModelUi } from './model.ts';
import StatusNode from './components/nodes/status-node.vue';
import ConditionNode from './components/nodes/condition-node.vue';
import { useStyle } from '@/utils/style.ts';
import { dropZone } from './components/drop-zone';
import useDragAndDrop from './composables/useDnD.ts';
import { uiIcon } from '@/components/ui/icon';
import { toolbarEntityItems } from './components/toolbar-entity-items';
import emitter from '@/utils/globalEventEmitter.ts';
import { blockCoverLoader } from '@/components/blocks/cover-loader';
import { useVueFlowStore } from '@/pages/administration/status-models/item/components/vue-flow/store.ts';
import { ModelItem, Status, StatusActionDtoTypesEnum, StatusModel, TargetStatus } from '@/api/generated/oms';

const { updateEdge, addEdges, nodes, edges } = useVueFlow();

const store = useVueFlowStore();

const { onDragOver, onDrop, onDragLeave, isDragOver } = useDragAndDrop();

const { b } = useStyle('flow-widget');

defineProps({
  initialNodes: {
    type: Array as PropType<Array<FlowNode>>,
    default: () => [],
  },
  initialEdges: {
    type: Array as PropType<Array<Edge>>,
    default: () => [],
  },
});

const showEntityToolbar = ref(false);
const isLoading = ref(false);

onMounted(async () => {
  isLoading.value = true;

  await store.fetchStatuses();
  await store.fetchConditions();
  await store.fetchActions();

  isLoading.value = false;
});

// обновили связь
function onEdgeUpdate({ edge, connection }: EdgeUpdateEvent) {
  updateEdge(edge, connection);
}

// добавили связь
function onConnect(params: Connection) {
  addEdges([params]);
}

// возможно в будущем будем юзать
function onZoneClicked() {
  emitter.emit('VueFlow.Zone.Clicked');
}

// преобразуем накиданную модель в нужный формат для бекенда
function getServerData(): { error: string, model: StatusModel, modelUi: ModelUi } {
  let error = '';
  const items: Array<ModelItem> = [];

  nodes.value.forEach((node) => {
    if (error) {
      return;
    }

    if (node.type === FlowNodeType.status) {
      const data = formStatus2Condition(node.id);

      if (data.error) {
        error = data.error;
        return;
      }

      if (data.data) {
        items.push(data.data);
      }
    }
  });

  return {
    error,
    model: {
      items,
    },
    modelUi: formModelUi(),
  };
}

function formStatus2Condition(nodeId: string): { error: string, data: ModelItem | null } {
  const status = nodes.value.find((node) => node.id === nodeId);
  const res = {
    error: '',
    data: null as ModelItem | null,
  };

  if (!status) {
    res.error = `Не найден статус ${nodeId}`;
    return res;
  }

  const resStatus: Status = {
    code: status.data.code,
    actions: [],
  };

  // найдем экшены статуса (если они есть тогда добавим в массив)
  const actions = store.entityActions[status.id] || [];

  actions.forEach((action) => {
    // есть ошибки
    if (res.error) {
      return;
    }

    resStatus.actions?.push({
      code: action.code,
      // @ts-ignore
      timer: (action.timer && action.timer > 0) ? action.timer : null,
      // @ts-ignore
      notifyTemplateCode: action.notifyTemplateCode || null,
      // @ts-ignore
      cancelReasonCode: action.cancelReasonCode || null,
      topic: action.topic || undefined,
    });

    const storeAction = store.getActionByCode(action.code);

    // валидируем заполненность всех обязательных полей у действий
    if (storeAction && (storeAction.types as unknown as Array<StatusActionDtoTypesEnum>).length) {
      const types = (storeAction.types as unknown as Array<StatusActionDtoTypesEnum> || []);

      if (types.includes(StatusActionDtoTypesEnum.Notify) && !action.notifyTemplateCode) {
        res.error = `У статуса "${status.data.name}" не заполнены обязательные поля для действия "${storeAction.description}"`;
      }

      if (types.includes(StatusActionDtoTypesEnum.CancelReason) && !action.cancelReasonCode) {
        res.error = `У статуса "${status.data.name}" не заполнены обязательные поля для действия "${storeAction.description}"`;
      }

      if (types.includes(StatusActionDtoTypesEnum.Kafka) && !action.topic) {
        res.error = `У статуса "${status.data.name}" не заполнены обязательные поля для действия "${storeAction.description}"`;
      }
    }
  });

  // есть ошибки
  if (res.error) {
    return res;
  }

  // найдем условие на которое смотрит статус (может быть несколько условий)
  const targetEdges = edges.value.filter((edge) => edge.sourceNode.id === nodeId);

  // статус никуда не смотрит (значит этот статус последний)
  if (!targetEdges.length) {
    res.data = {
      status: resStatus,
      targetStatuses: [],
    };
    return res;
  }

  // проверим что все таргет статусы это тип condition иначе ошибка
  const hasAnyOtherNodes = targetEdges.find((edge) => edge.targetNode.type !== FlowNodeType.condition);
  if (hasAnyOtherNodes) {
    res.error = `Статус "${status.data.name}" должен быть связан с каким-либо условием`;
    return res;
  }

  // далее рассмотрим сами кондишены (кондишен - должен смотреть только на 1 статус (не 2 и 3 ))
  const targetStatuses: Array<TargetStatus> = [];
  targetEdges.forEach((targetEdge) => {
    const condition = nodes.value.find((node) => node.id === targetEdge.targetNode.id);

    if (res.error) {
      return;
    }

    // не нашли условие
    if (!condition) {
      res.error = `Не удалось найти условие по id - ${targetEdge.targetNode.id}`;
      return;
    }

    const conditionEdges = edges.value.filter((edge) => edge.sourceNode.id === condition.id);

    // если кондишен никуда не смотрит - ошибка
    if (!conditionEdges.length) {
      res.error = `Условие "${condition.data.name}" должно быть связано с каким-либо статусом`;
      return;
    }

    // если кондишен имеет более 1 статута - ошибка
    if (conditionEdges.length > 1) {
      res.error = `Условие "${condition.data.name}" должно быть связано с 1м статусом`;
      return;
    }

    const cndEdge = conditionEdges[0];

    // если кондишен смотрит не на статус - ошибка
    if (cndEdge.targetNode.type !== FlowNodeType.status) {
      res.error = `Условие "${condition.data.name}" должно быть связано со статусом`;
      return;
    }

    const targetStatus: TargetStatus = {
      status: cndEdge.targetNode.data.code,
      condition: {
        code: condition.data.code,
        timer: condition.data.timer || 0,
        actions: [],
      },
    };

    // найдем экшены кондишена (если они есть тогда добавим в массив)
    const actions = store.entityActions[condition.id] || [];

    actions.forEach((action) => {
      if (res.error) {
        return;
      }

      targetStatus.condition?.actions?.push({
        code: action.code,
        // @ts-ignore
        timer: (action.timer && action.timer > 0) ? action.timer : null,
        // @ts-ignore
        notifyTemplateCode: action.notifyTemplateCode || null,
        // @ts-ignore
        cancelReasonCode: action.cancelReasonCode || null,
        topic: action.topic || undefined,
      });

      const storeAction = store.getActionByCode(action.code);

      // валидируем заполненность всех обязательных полей у действий
      if (storeAction && (storeAction.types as unknown as Array<StatusActionDtoTypesEnum>).length) {
        const types = (storeAction.types as unknown as Array<StatusActionDtoTypesEnum> || []);

        if (types.includes(StatusActionDtoTypesEnum.Notify) && !action.notifyTemplateCode) {
          res.error = `У условия "${condition.data.name}" не заполнены обязательные поля для действия "${storeAction.description}"`;
        }

        if (types.includes(StatusActionDtoTypesEnum.CancelReason) && !action.cancelReasonCode) {
          res.error = `У условия "${condition.data.name}" не заполнены обязательные поля для действия "${storeAction.description}"`;
        }

        if (types.includes(StatusActionDtoTypesEnum.Kafka) && !action.topic) {
          res.error = `У условия "${condition.data.name}" не заполнены обязательные поля для действия "${storeAction.description}"`;
        }
      }
    });

    targetStatuses.push(targetStatus);
  });

  // есть ошибка или нет target статусов - рисуем ошибку
  if (!res.error && targetStatuses.length) {
    res.data = {
      status: resStatus,
      targetStatuses,
    };
  }

  return res;
}

function formModelUi(): ModelUi {
  const resNodes: Array<FlowNode> = nodes.value.map((node) => ({
    id: node.id,
    type: node.type,
    position: { ...(node.position || {}) },
    data: { ...(node.data || {}) },
  }) as FlowNode);

  const resEdges: Array<FlowEdge> = edges.value.map((edge) => ({
    id: edge.id,
    source: edge.source || '',
    target: edge.target || '',
  }));

  return {
    nodes: resNodes,
    edges: resEdges,
    entityActions: { ...store.entityActions },
  };
}

defineExpose({ getServerData });
</script>

<style lang="scss" scoped>
.flow-widget {
  border: 1px solid #dedede;
  border-radius: 12px;

  &__dnd-flow {
    flex-direction: column;
    display: flex;
    height: 100%;
    position: relative;
  }

  &__add-icon {
    position: absolute;
    top: 20px;
    right: 20px;
    z-index: 5;
    transition: transform 0.25s;

    @include hover {
      transform: scale(1.2);
    }
  }
}
</style>

<style>
@import '@vue-flow/core/dist/style.css';
@import '@vue-flow/core/dist/theme-default.css';
@import '@vue-flow/controls/dist/style.css';

.dropzone-background {
  position:relative;
  height:100%;
  width:100%
}

.dropzone-background .overlay {
  position:absolute;
  top:0;
  left:0;
  height:100%;
  width:100%;
  display:flex;
  align-items:center;
  justify-content:center;
  z-index:1;
  pointer-events:none
}

.vue-flow__node.selected > div {
  border-color: #2563eb;
}
</style>
