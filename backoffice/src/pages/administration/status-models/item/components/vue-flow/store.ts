import { defineStore } from 'pinia';
import { ref } from 'vue';
import api from '@/api';
import { StatusActionDto, StatusActionDtoCodeEnum, StatusConditionDto, StatusDto } from '@/api/generated/oms';
import { EntityActions } from '@/pages/administration/status-models/item/components/vue-flow/model.ts';
import {
  ActionData,
  Status,
} from '@/pages/administration/status-models/item/components/vue-flow/components/toolbar-entity-items/model.ts';

export const useVueFlowStore = defineStore('vue-flow-store', () => {
  const statuses = ref<Array<StatusDto>>([]);
  const conditions = ref<Array<StatusConditionDto>>([]);
  const actions = ref<Array<StatusActionDto>>([]);
  const entityActions = ref<EntityActions>({});

  async function fetchStatuses() {
    try {
      const { data } = await api.administration.statusModel.findStatuses();

      statuses.value = data;
    } catch (e) {
      // eslint-disable-next-line
      console.error(e);
    }
  }

  async function fetchConditions() {
    try {
      const { data } = await api.administration.statusModel.findConditions();

      conditions.value = data;
    } catch (e) {
      // eslint-disable-next-line
      console.error(e);
    }
  }

  async function fetchActions() {
    try {
      const { data } = await api.administration.statusModel.findActions();

      actions.value = data;
    } catch (e) {
      // eslint-disable-next-line
      console.error(e);
    }
  }

  function addAction(entityId: Status['id']) {
    const entActions = entityActions.value;
    if (!entActions[entityId]) {
      entityActions.value[entityId] = [];
    }

    entityActions.value[entityId].push({
      code: undefined,
    });
  }

  function setAction(entityId: Status['id'], index: number, action: StatusActionDto & ActionData) {
    const entActions = entityActions.value;
    if (!entActions[entityId]) {
      entityActions.value[entityId] = [];
    }

    const oldData = entityActions.value[entityId][index] || {};

    entityActions.value[entityId][index] = { ...oldData, ...action };
  }

  function deleteAction(entityId: Status['id'], index: number) {
    const entActions = entityActions.value;
    if (!entActions[entityId]) {
      return;
    }

    entActions[entityId].splice(index, 1);
  }

  function setEntityActions(actions: EntityActions) {
    entityActions.value = actions;
  }

  function getActionByCode(code: StatusActionDtoCodeEnum | undefined) {
    return actions.value.find((action) => action.code === code);
  }

  return {
    statuses,
    conditions,
    actions,
    entityActions,

    getActionByCode,
    fetchStatuses,
    fetchConditions,
    fetchActions,
    setAction,
    addAction,
    deleteAction,
    setEntityActions,
  };
});
