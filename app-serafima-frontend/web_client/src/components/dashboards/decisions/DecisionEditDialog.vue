<template>
  <q-dialog :model-value="active" @update:model-value="handleUpdateModelValue">
    <q-card :style="{ maxWidth: '768px', minWidth: 0 }">
      <q-card-section>
        <div class="row items-center justify-between full-width no-wrap">
          <div class="text-h6">Изменить решение</div>
          <q-btn
            dense
            flat
            icon="close"
            @click="() => handleUpdateModelValue(false)"
          />
        </div>
      </q-card-section>
      <q-card-section>
        <DecisionEditForm
          :item="item"
          :loading="loading"
          @on-submit="handleSubmitForm"
        >
          <template #actions>
            <q-btn
              style="padding-left: 20px; padding-right: 20px"
              label="Отмена"
              color="secondary"
              unelevated
              @click="() => handleUpdateModelValue(false)"
            />
            <q-btn
              :disable="loading"
              :loading="loading"
              style="padding-left: 20px; padding-right: 20px"
              label="Обновить решение"
              color="accent"
              type="submit"
              unelevated
            />
          </template>
        </DecisionEditForm>
      </q-card-section>
    </q-card>
  </q-dialog>
</template>

<script setup lang="ts">
import { IDecision, IDecisionFormValues } from 'src/api/decisions/models';

withDefaults(
  defineProps<{
    active?: boolean;
    item?: IDecision;
    loading?: boolean;
  }>(),
  {
    active: false,
    loading: false,
  },
);

const emit = defineEmits(['update:active', 'on-submit']);

const handleUpdateModelValue = (value: boolean) => {
  emit('update:active', value);
};

const handleSubmitForm = ({
  formValues,
}: {
  formValues: IDecisionFormValues;
}) => {
  emit('on-submit', { formValues });
};
</script>
