<template>
  <RightDialogPanel :modelValue="addDecisionPanelOpened" @close="handleClose">
    <div class="container">
      <div class="text-h6 q-pa-md">
        Решение по {{ currentTab?.label }} {{ monitoring?.[0] }}
      </div>
      <div class="content">
        <div class="content__block content__block--decisions">
          <div
            v-if="decisionStore.isDecisionsLoaded === false"
            class="content__loading"
          >
            <q-spinner-grid color="accent" size="40px" />
          </div>
          <template v-else>
            <div
              v-if="decisionStore.decisionsList.length === 0"
              class="q-px-md text-tertiary"
            >
              Записи отсутствуют
            </div>
            <template v-else>
              <DecisionItem
                v-for="item in decisionStore.decisionsList"
                :key="item.id"
                :model-data="item"
                :show-actions="true"
                class="content__decision-item"
                @on-edit="handleOpenEditDialog"
                @on-delete="handleOpenDeleteDialog"
              />
            </template>
          </template>
        </div>
        <div class="content__block content__block--form">
          <div class="q-pa-md">
            <div class="text-h6 q-mb-md">Добавить решение</div>
            <DecisionEditForm
              ref="formCreateRef"
              :loading="isFormSubmitLoading"
              @on-submit="handleSubmitCreateForm"
            >
              <template #actions>
                <ser-submit-button
                  :disable="isFormSubmitLoading"
                  :loading="isFormSubmitLoading"
                  label="Добавить решение"
                />
              </template>
            </DecisionEditForm>
          </div>
        </div>
      </div>
    </div>
  </RightDialogPanel>
  <DecisionEditDialog
    v-model:active="isEditDialogActive"
    :item="editDecisionItem"
    :loading="isFormSubmitLoading"
    @on-submit="handleSubmitEditForm"
    @on-delete="handleOpenDeleteDialog"
  />
  <ConfirmModalDialog
    :show="isConfirmDeleteDialogOpen"
    :content-style="{ maxWidth: '425px', minWidth: 'unset' }"
    label-confirm="Удалить"
    label-cancel="Отмена"
    type="danger"
    title="Вы уверены, что хотите удалить решение?"
    @confirm="handleSubmitDelete"
    @close="handleCloseDeleteDialog"
  >
    <template #message>
      <DecisionItem :model-data="deleteDecisionItem" />
    </template>
  </ConfirmModalDialog>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';

import { useStore } from 'src/stores/useStore';

import { useDashboardStore } from 'src/modules/dashboard/store/dashboardStore';

import { DashboardSchema } from 'src/modules/dashboard/types';
import { IDecision, IDecisionFormValues } from 'src/api/decisions/models';

const props = defineProps<{
  tabName: string;
  dashboard?: DashboardSchema;
}>();

const emit = defineEmits([
  'on-submit-create',
  'on-submit-edit',
  'on-submit-delete',
]);

const { mainStore, decisionStore } = useStore();
const dashboardStore = useDashboardStore();

const isFormSubmitLoading = ref(false);
const isEditDialogActive = ref(false);
const isConfirmDeleteDialogOpen = ref(false);
const editDecisionItem = ref<IDecision>();
const deleteDecisionItem = ref<IDecision>();

// eslint-disable-next-line
const formCreateRef = ref<any>();

const addDecisionPanelOpened = computed(
  () => !!dashboardStore.addDecisionPanelOpened,
);

const currentTab = computed(() =>
  props.dashboard?.find((item) => item.uid === props.tabName),
);

const monitoring = computed(
  () => (mainStore.filters.monitoring ?? []) as string[],
);

const handleClose = () => {
  dashboardStore.closeDecisionPanel();
};

const handleSubmitCreateForm = ({
  formValues,
}: {
  formValues: IDecisionFormValues;
}) => {
  isFormSubmitLoading.value = true;

  emit('on-submit-create', { formValues }, () => {
    isFormSubmitLoading.value = false;

    formCreateRef.value?.clearForm();
  });
};

const handleOpenEditDialog = ({ item }: { item: IDecision }) => {
  editDecisionItem.value = { ...item };
  isEditDialogActive.value = true;
};

const handleCloseEditDialog = () => {
  isEditDialogActive.value = false;
};

const handleSubmitEditForm = ({
  formValues,
}: {
  formValues: IDecisionFormValues;
}) => {
  isFormSubmitLoading.value = true;

  emit('on-submit-edit', { formValues, id: editDecisionItem.value?.id }, () => {
    isFormSubmitLoading.value = false;

    handleCloseEditDialog();
  });
};

const handleOpenDeleteDialog = ({ item }: { item: IDecision }) => {
  deleteDecisionItem.value = { ...item };
  isConfirmDeleteDialogOpen.value = true;
};

const handleCloseDeleteDialog = () => {
  isConfirmDeleteDialogOpen.value = false;
};

const handleSubmitDelete = () => {
  const id = deleteDecisionItem.value?.id;

  emit('on-submit-delete', { id });
};
</script>

<style scoped lang="scss">
.container {
  height: 100%;
  display: flex;
  flex-direction: column;
}

.content {
  flex: 1 1 auto;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.content__block {
  overflow: auto;
}

.content__block + .content__block {
  border-top: 1px solid $stroke;
}

.content__block--decisions {
  flex: 1 1 auto;
}

.content__block--form {
  flex: 0 0 auto;
}

.content__loading {
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.content__decision-item + .content__decision-item {
  border-top: 1px solid $stroke;
}
</style>
