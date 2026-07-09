<template>
  <q-form class="decision-edit-form" @submit="handleSubmitForm">
    <ser-textarea
      ref="inputContentRef"
      v-model="formValues.content"
      label="Текст решения"
      required="Текст решения обязателен"
    />
    <ser-select
      ref="inputResponsibleRef"
      v-model="formValues.responsible"
      :options="responsibleUsersList"
      :loading="decisionStore.isResponsibleUsersLoaded === false"
      :disabled="decisionStore.isResponsibleUsersLoaded === false"
      label="Ответственный"
      required="Укажите ответственного"
      input-debounce="0"
      multiple
      map-options
      emit-value
      use-input
      @input-value="filterUsers"
    >
      <template v-slot:no-option>
        <q-item>
          <q-item-section class="text-grey"> Ничего не найдено </q-item-section>
        </q-item>
      </template>
    </ser-select>
    <ser-input-date
      ref="inputControlDateRef"
      v-model="formValues.control_date"
      :cover="false"
      :date-options="limitDateSelect"
      required="Укажите дату начала выполнения"
      label="Срок исполнения"
    />
    <div class="decision-edit-form__controls">
      <slot name="actions" />
    </div>
  </q-form>
</template>

<script setup lang="ts">
import { ref, toRef, computed, watch } from 'vue';
import dayjs from 'dayjs';

import { useStore } from 'src/stores/useStore';

import { getUserFullName } from 'src/common/formatText';
import { sortAlphabeticallyByKey } from 'src/common/sort';
import { transformDashToDots } from 'src/common/formatDate';

import { ISelectOption, IDecisionFormValues } from 'src/api/decisions/models';

const INIT_FORM_VALUES = {
  content: '',
  responsible: [],
  control_date: '',
};

const props = defineProps<{
  item?: IDecisionFormValues;
}>();

const emit = defineEmits(['on-submit']);

const itemReadOnly = toRef(props, 'item');

const { decisionStore } = useStore();

const formValues = ref<{
  content: string;
  responsible: string[];
  control_date: string;
}>({
  ...INIT_FORM_VALUES,
});

// eslint-disable-next-line
const inputContentRef = ref<any>();
// eslint-disable-next-line
const inputResponsibleRef = ref<any>();
// eslint-disable-next-line
const inputControlDateRef = ref<any>();

const searchResponsibleUserValue = ref('');

const responsibleUsersList = computed(() => {
  const result = decisionStore.responsibleUsersList.map((item) => ({
    value: item.work_email,
    label: getUserFullName(item),
  }));

  const filtered = searchResponsibleUserValue.value
    ? result.filter((item) => {
        const { label } = item;

        const lowerLabel = label.toLowerCase();

        return lowerLabel.includes(searchResponsibleUserValue.value) === true;
      })
    : result;

  return sortAlphabeticallyByKey(
    filtered,
    'label',
  ) as unknown as ISelectOption[];
});

const limitDateSelect = (date: string): boolean =>
  date > dayjs().format('YYYY/MM/DD');

const clearForm = () => {
  formValues.value = { ...INIT_FORM_VALUES };

  setTimeout(() => {
    inputContentRef.value?.resetValidation();
    inputResponsibleRef.value?.resetValidation();
    inputControlDateRef.value?.resetValidation();
  }, 0);
};

const handleSubmitForm = () => {
  emit('on-submit', { formValues: formValues.value });
};

const filterUsers = (search: string) => {
  searchResponsibleUserValue.value = search;
};

watch(
  itemReadOnly,
  (item) => {
    if (!item) {
      return;
    }

    const { content, responsible, control_date: controlDate } = item;

    formValues.value.content = content;
    formValues.value.responsible = responsible;
    formValues.value.control_date = transformDashToDots(controlDate);
  },
  {
    immediate: true,
  },
);

defineExpose({
  clearForm,
});
</script>

<style scoped>
.decision-edit-form {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.decision-edit-form__controls {
  display: flex;
  justify-content: flex-end;
  gap: 16px;
}
</style>
