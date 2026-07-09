<template>
  <toolbarLayout :class="b()">
    <div @click.stop :class="b('inner')">
      <!-- Шапка -->
      <div :class="b('head')">
        <div :class="b('head-row')">
          <uiIcon
            v-if="nodeIcon"
            :name="nodeIcon"
            :size="16"
            :class="b('before-icon')"
          />

          <div :class="b('name')">
            {{ nodeName }}
          </div>

          <div :class="b('delete-icon')" @click="deleteClicked">
            <uiIcon
              name="delete"
              :size="20"
            />
          </div>
        </div>

        <formSelect
          v-model:value="selectValue"
          :options="selectOptions"
          :size="FormSelectSizes.small"
          :can-clear="false"
          @update:value="onListChanged"
        />

        <div v-if="isShowTimerRow" :class="b('timer-row', { margin: true })">
          <div>
            По таймеру
            <div :class="b('timer-seconds')">
              в секундах
            </div>
          </div>
          <div>
            <formInput
              v-model:value="timerValue"
              :size="FormInputSizes.small"
              :can-clear="false"
              placeholder="0000"
              right-icon="clock"
              :type="FormInputTypes.number"
              @update:value="onChangeTimerValue"
            />
          </div>
        </div>
      </div>

      <!-- тут должны быть действия -->
      <div :class="b('actions')">
        <div :class="b('actions-head')">
          <div :class="b('actions-title')">
            Действия
          </div>
          <div :class="b('actions-add-btn')" @click="addAction">
            <uiIcon name="plus-circle" :size="16" />
            Добавить действие
          </div>
        </div>

        <div :class="b('actions-list')">
          <div
            v-for="(item, index) in actionList"
            :key="item.code || index"
            :class="b('action-row')">
            <div :class="b('action-row-fields')">
              <formSelect
                :key="item.code || index"
                :value="item.code"
                :options="actionOptions"
                :size="FormSelectSizes.small"
                :can-clear="false"
                @update:value="onActionChanged(index, $event)"
              />

              <formTextarea
                v-if="hasActionType(item.code, StatusActionDtoTypesEnum.Notify)"
                label="Текст уведомления"
                :value="item.notifyTemplateCode"
                :size="FormTextareaSizes.small"
                :can-clear="false"
                :type="FormInputTypes.number"
                @update:value="onNotifyTemplateCodeChanged(index, $event)"
              />

              <div
                v-if="hasActionType(item.code, StatusActionDtoTypesEnum.Timer)"
                :class="b('timer-row')">
                <div>
                  По таймеру
                  <div :class="b('timer-seconds')">
                    в секундах
                  </div>
                </div>
                <div>
                  <formInput
                    :value="item.timer"
                    :size="FormInputSizes.small"
                    :can-clear="false"
                    placeholder="0000"
                    right-icon="clock"
                    :type="FormInputTypes.number"
                    @update:value="onTimerChanged(index, $event)"
                  />
                </div>
              </div>

              <formTextarea
                v-if="hasActionType(item.code, StatusActionDtoTypesEnum.CancelReason)"
                label="Текст причины отмены"
                :value="item.cancelReasonCode"
                :size="FormTextareaSizes.small"
                :can-clear="false"
                :type="FormInputTypes.number"
                @update:value="onCancelReasonCodeChanged(index, $event)"
              />

              <formSelect
                v-if="hasActionType(item.code, StatusActionDtoTypesEnum.Kafka)"
                label="Тема"
                :value="item.topic"
                :options="kafkaOptions"
                :size="FormSelectSizes.small"
                :can-clear="false"
                @update:value="onKafkaChanged(index, $event)"
              />
            </div>

            <uiIcon
              :class="b('delete-action')"
              name="delete"
              :size="20"
              @click="deleteAction(index)"
            />
          </div>
        </div>
      </div>
    </div>
  </toolbarLayout>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { NodeProps, useVueFlow } from '@vue-flow/core';
import { useStyle } from '@/utils/style.ts';
import { formSelect } from '@/components/form/select';
import { formInput } from '@/components/form/input';
import { formTextarea } from '@/components/form/textarea';
import { uiIcon } from '@/components/ui/icon';
import { FormSelectOption, FormSelectSizes } from '@/components/form/select/model.ts';
import { toolbarLayout } from '@/pages/administration/status-models/item/components/vue-flow/components/toolbar-layout';
import {
  BaseNodeProps,
  FlowNodeData,
  FlowNodeType,
} from '@/pages/administration/status-models/item/components/vue-flow/model.ts';
import { useVueFlowStore } from '@/pages/administration/status-models/item/components/vue-flow/store.ts';
import {
  ActionTopicEnum,
  StatusActionDtoCodeEnum, StatusActionDtoTypesEnum,
  StatusConditionDto,
  StatusConditionDtoCodeEnum,
  StatusSettingsDtoStatusEnum,
} from '@/api/generated/oms';
import { FormInputSizes, FormInputTypes } from '@/components/form/input/model.ts';
import { FormTextareaSizes } from '@/components/form/textarea/model.ts';

const props = defineProps<NodeProps<FlowNodeData> & BaseNodeProps>();

const { b } = useStyle('status-node-toolbar');

const store = useVueFlowStore();

const { updateNode, removeNodes } = useVueFlow();

const kafkaOptions = computed(() => {
  return Object.values(ActionTopicEnum).map((val) => ({
    label: val,
    value: val,
  }));
});

const selectValue = ref(props.data.status || props.data.code);
const timerValue = ref(props.data.timer || props.data.timerDefaultValue || '');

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

const actionList = computed(() => {
  return store.entityActions[props.id] || [];
});

const actionOptions = computed(() => {
  return store.actions.map((action) => ({
    label: String(action.description || action.code),
    value: String(action.code),
  }));
});

const isShowTimerRow = computed(() => {
  const timerRequired = (props.data as StatusConditionDto).timerRequired || false;
  return props.type === FlowNodeType.condition && timerRequired;
});

const selectOptions = computed<Array<FormSelectOption>>(() => {
  if (props.type === FlowNodeType.status) {
    return statutes.value.map((item) => ({
      label: String(item.description || item.code),
      value: item.code as StatusSettingsDtoStatusEnum,
    }));
  }

  return store.conditions.map((item) => ({
    label: String(item.description || item.code),
    value: item.code as StatusConditionDtoCodeEnum,
  }));
});

const nodeName = computed(() => {
  // eslint-disable-next-line default-case
  switch (props.type) {
    case FlowNodeType.status:
      return 'Статус';
    case FlowNodeType.condition:
      return 'Условие';
    case FlowNodeType.action:
      return 'Действие';
  }

  return '';
});

const statutes = computed(() => {
  return store.statuses;
});

function onListChanged() {
  const item = selectOptions.value.find((option) => option.value === selectValue.value);

  if (!item) {
    return;
  }

  const newData: FlowNodeData = {
    ...props.data,
    id: selectValue.value,
    name: item.label,
  };

  updateNode(props.id, {
    data: newData,
  });
}

function deleteClicked() {
  removeNodes(props.id);
}

function addAction() {
  store.addAction(props.id);
}

function onActionChanged(index: number, value: StatusActionDtoCodeEnum) {
  store.setAction(props.id, index, {
    code: value,
    notifyTemplateCode: '',
    timer: null,
    cancelReasonCode: '',
    topic: undefined,
  });
}

function onKafkaChanged(index: number, value: ActionTopicEnum) {
  store.setAction(props.id, index, {
    topic: value,
  });
}

function onNotifyTemplateCodeChanged(index: number, value: string) {
  store.setAction(props.id, index, {
    notifyTemplateCode: value,
  });
}

function onTimerChanged(index: number, value: string) {
  store.setAction(props.id, index, {
    timer: Number(value) || null,
  });
}

function onCancelReasonCodeChanged(index: number, value: string) {
  store.setAction(props.id, index, {
    cancelReasonCode: value || '',
  });
}

function deleteAction(index: number) {
  store.deleteAction(props.id, index);
}

function hasActionType(code: StatusActionDtoCodeEnum | undefined, type: StatusActionDtoTypesEnum) {
  const action = store.getActionByCode(code);

  if (!action) {
    return false;
  }

  return (action.types as unknown as Array<StatusActionDtoTypesEnum> || []).includes(type);
}

function onChangeTimerValue(val: string) {
  const newData: FlowNodeData = {
    ...props.data,
    timer: val || 0,
  };

  updateNode(props.id, {
    data: newData,
  });
}
</script>

<style scoped lang="scss">
.status-node-toolbar {
  background-color: white;

  &__inner {
    padding-bottom: 40px;
  }

  &__head {
    background-color: color('secondary-gray-1');
    padding: 4px 8px 12px;
    border-radius: 4px;
  }

  &__head-row {
    display: grid;
    grid-template-columns: 16px 1fr 32px;
    grid-column-gap: 4px;
    align-items: center;
    margin-bottom: 8px;
  }

  &__delete-icon {
    padding: 6px;

    @include hover {
      color: color('primary-blue');
    }
  }

  &__actions {
    margin-top: 24px;
  }

  &__actions-head {
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
  }

  &__actions-title {
    @include fontSemi14;
  }

  &__actions-add-btn {
    @include fontSemi12;
    color: color('secondary-green');
    display: grid;
    grid-template-columns: 16px 1fr;
    grid-column-gap: 2px;
    align-items: center;

    @include hover {
      color: color(accent-yellow);
    }
  }

  &__actions-list {
    margin-top: 18px;
  }

  &__action-row {
    display: grid;
    grid-template-columns: 1fr auto;
    grid-column-gap: 8px;
    margin-right: 6px;
  }

  &__action-row + &__action-row {
    border-top: 1px solid color(secondary-gray-3);
    padding-top: 10px;
    margin-top: 10px;
  }

  &__delete-action {
    position: relative;
    top: 5px;
    color: color('secondary-gray-3');

    @include hover {
      color: color('primary-black');
    }
  }

  &__timer-row {
    @include font12;
    display: grid;
    grid-template-columns: 90px 1fr;
    align-items: center;

    &--margin {
      margin-top: 8px;
    }
  }

  &__action-row-fields {
    & > * + * {
      margin-top: 8px;
    }
  }

  &__timer-seconds {
    font-size: 10px;
    line-height: 10px;
    opacity: 0.7;
  }
}
</style>
