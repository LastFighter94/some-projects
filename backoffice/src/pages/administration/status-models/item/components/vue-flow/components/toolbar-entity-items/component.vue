<template>
  <toolbarLayout :class="b({ visible })" can-close is-absolute-scroll @close="emitClose">
    <uiCollapse label="Статус" icon="cube" :view="UiCollapseView.fifth" force-show>
      <div :class="b('wrp')">
        <div
          v-for="status in statutes"
          :key="status.code"
          :class="b('list-item')"
          :draggable="true"
          @dragstart="onDragStart($event, FlowNodeType.status, {
            ...status,
            name: status.description || status.code,
          })"
        >
          <div>
            {{ status.description || status.code }}
          </div>

          <uiIcon
            name="menu-alt-4"
            :size="20"
            :class="b('handle-icon')"
          />
        </div>
      </div>
    </uiCollapse>

    <uiCollapse label="Условия" icon="romb" :view="UiCollapseView.fifth" force-show>
      <div :class="b('wrp')">
        <div
          v-for="condition in conditions"
          :key="condition.code"
          :class="b('list-item')"
          :draggable="true"
          @dragstart="onDragStart($event, FlowNodeType.condition, {
            ...condition,
            name: condition.description || condition.code,
          })"
        >
          <div>
            {{ condition.description || condition.code }}
          </div>

          <uiIcon
            name="menu-alt-4"
            :size="20"
            :class="b('handle-icon')"
          />
        </div>
      </div>
    </uiCollapse>
  </toolbarLayout>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { toolbarLayout } from '@/pages/administration/status-models/item/components/vue-flow/components/toolbar-layout';
import { uiCollapse } from '@/components/ui/collapse';
import { uiIcon } from '@/components/ui/icon';
import { UiCollapseView } from '@/components/ui/collapse/model.ts';
import { ToolbarEntityEvents } from './model.ts';
import { useStyle } from '@/utils/style.ts';
import useDragAndDrop from '@/pages/administration/status-models/item/components/vue-flow/composables/useDnD.ts';
import { FlowNodeType } from '@/pages/administration/status-models/item/components/vue-flow/model.ts';
import { useVueFlowStore } from '@/pages/administration/status-models/item/components/vue-flow/store.ts';

const emit = defineEmits(Object.values(ToolbarEntityEvents));

defineProps({
  visible: {
    type: Boolean,
    default: false,
  },
});

const { onDragStart } = useDragAndDrop();

const store = useVueFlowStore();

const { b } = useStyle('toolbar-entity-items');

const statutes = computed(() => {
  return store.statuses;
});

const conditions = computed(() => {
  return store.conditions;
});

function emitClose() {
  emit(ToolbarEntityEvents.updateVisible, false);
}
</script>

<style scoped lang="scss">
.toolbar-entity-items {
  position: absolute;
  top: 10px;
  right: 8px;
  bottom: 10px;
  max-height: initial;
  transform: translateX(110%);
  transition: transform 0.25s;

  &--visible {
    transform: translateX(0);
  }

  &__list-item {
    padding: 8px 6px;
    display: grid;
    grid-template-columns: 1fr 20px;
    grid-column-gap: 8px;
    border-radius: 6px;

    @include hover {
      background-color: color(secondary-gray-1);
    }
  }

  &__handle-icon {
    color: color(secondary-gray-3);
    user-select: none;

    @include hover {
      cursor: pointer;
      color: color('primary-blue');
    }

    &--drag {
      pointer-events: none;
    }
  }
}
</style>
