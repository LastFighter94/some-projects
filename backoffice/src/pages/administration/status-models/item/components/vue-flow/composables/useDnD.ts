import { useVueFlow } from '@vue-flow/core';
import { ref, watch } from 'vue';
import type { Node } from '@vue-flow/core';
import { id } from '@/helpers';
import { FlowNodeData, FlowNodeType } from '@/pages/administration/status-models/item/components/vue-flow/model.ts';
import { StatusConditionDto, StatusDto } from '@/api/generated/oms';

/**
 * In a real world scenario you'd want to avoid creating refs in a global scope like this as they might not be cleaned up properly.
 * @type {{draggedType: Ref<string|null>, isDragOver: Ref<boolean>, isDragging: Ref<boolean>}}
 */
const state = {
  /**
   * The type of the node being dragged.
   */
  draggedType: ref<FlowNodeType | null>(null),
  draggedNode: ref<FlowNodeData | StatusDto | StatusConditionDto | null>(null),
  isDragOver: ref(false),
  isDragging: ref(false),
};

export default function useDragAndDrop() {
  const { draggedNode, draggedType, isDragOver, isDragging } = state;

  const {
    addNodes,
    screenToFlowCoordinate,
    onNodesInitialized,
    updateNode,
  } = useVueFlow();

  watch(isDragging, (dragging) => {
    document.body.style.userSelect = dragging ? 'none' : '';
  });

  function onDragStart(event: DragEvent, type: FlowNodeType, nodeData: FlowNodeData | StatusDto | StatusConditionDto) {
    if (event.dataTransfer) {
      event.dataTransfer.setData('application/vueflow', type);
      event.dataTransfer.effectAllowed = 'move';
    }

    draggedType.value = type;
    draggedNode.value = nodeData;
    isDragging.value = true;

    document.addEventListener('drop', onDragEnd);
  }

  /**
   * Handles the drag over event.
   *
   * @param {DragEvent} event
   */
  function onDragOver(event: unknown) {
    (event as DragEvent).preventDefault();

    if (draggedType.value) {
      isDragOver.value = true;

      const { dataTransfer } = (event as DragEvent);

      if (dataTransfer) {
        dataTransfer.dropEffect = 'move';
      }
    }
  }

  function onDragLeave() {
    isDragOver.value = false;
  }

  function onDragEnd() {
    isDragging.value = false;
    isDragOver.value = false;
    draggedType.value = null;
    draggedNode.value = null;
    document.removeEventListener('drop', onDragEnd);
  }

  /**
   * Handles the drop event.
   *
   * @param {DragEvent} event
   */
  function onDrop(event: DragEvent) {
    const position = screenToFlowCoordinate({
      x: event.clientX,
      y: event.clientY,
    });

    const nodeId = id();

    const newNode: Node = {
      id: nodeId,
      type: String(draggedType.value),
      position,
      data: draggedNode.value ? { ...draggedNode.value } : { label: nodeId },
    };

    /**
     * Align node position after drop, so it's centered to the mouse
     *
     * We can hook into events even in a callback, and we can remove the event listener after it's been called.
     */
    const { off } = onNodesInitialized(() => {
      updateNode(nodeId, (node) => ({
        position: { x: node.position.x - node.dimensions.width / 2, y: node.position.y - node.dimensions.height / 2 },
      }));

      off();
    });

    addNodes(newNode);
  }

  return {
    draggedType,
    isDragOver,
    isDragging,
    onDragStart,
    onDragLeave,
    onDragOver,
    onDrop,
  };
}
