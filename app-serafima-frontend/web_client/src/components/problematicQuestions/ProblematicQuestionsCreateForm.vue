<template>
  <q-dialog :model-value="true" persistent>
    <q-card class="q-pa-md" style="width: 500px">
      <q-card-section class="q-pt-none">
        <div v-if="props.item?.id" class="text-h5">Изменение</div>
        <div v-else class="text-h5">Создание</div>
      </q-card-section>

      <q-card-section>
        <q-form @submit="onSubmit" class="q-gutter-y-md">
          <ser-input
            v-model="form.problem"
            label="Проблемные вопросы"
            required="Обязательно для заполнения"
          />
          <ser-input v-model="form.reason" label="Причины невыполнения" />
          <ser-input v-model="form.consequence" label="Следствие " />
          <ser-input v-model="form.guilty" label="Виновный" />
          <ser-input
            v-model="form.measures_of_influence"
            label="Меры воздействия"
          />
          <ser-input
            v-model="form.compensation_events"
            label="Компенсирующие мероприятия"
          />
          <ser-input
            v-model="form.responsible"
            label="Ответственный за мероприятия"
          />
          <ser-select
            v-model="form.direction_id"
            :options="directionOptions"
            :rules="[(val) => !!val || 'Выберите направление']"
            color="accent"
            emit-value
            map-options
            label="Направление"
            @init="refDirectionSelect = $event"
          />
          <ser-input-date
            v-model="form.deadline"
            mask="DD-MM-YYYY"
            label="Срок"
            :disabled="form.check_comment === 2"
          >
            <template #otherFunctional>
              <q-radio
                v-model="form.check_comment"
                :val="1"
                label="Только дата"
                color="accent"
              />
              <q-radio
                v-model="form.check_comment"
                :val="2"
                label="Только комментарий"
                color="accent"
              />
              <q-radio
                v-model="form.check_comment"
                :val="3"
                label="Дата с комментарием"
                color="accent"
              />

              <ser-input
                v-model="form.comment_deadline"
                label="Комментарий"
                :disabled="form.check_comment === 1"
              />
            </template>
          </ser-input-date>

          <div class="q-mt-md flex justify-end q-gutter-x-md">
            <q-btn
              unelevated
              type="submit"
              label="Записать"
              color="accent"
              :loading="isSubmitting"
              :disable="isSubmitting"
            />
            <q-btn
              unelevated
              v-close-popup
              label="Закрыть"
              color="secondary"
              :disable="isSubmitting"
            />
          </div>
        </q-form>
      </q-card-section>
    </q-card>
  </q-dialog>
</template>

<script setup lang="ts">
import {
  ProblemQuestion,
  ProblemQuestionBody,
} from 'src/api/problemQuestions/models';
import { Directions } from 'src/api/directions/models';
import { fetchDirections } from 'src/api/directions/api';

import { onMounted, ref, watch } from 'vue';
import { useNotify } from 'src/composables/useNotify';
import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';

dayjs.extend(customParseFormat);

const emit = defineEmits(['create', 'update', 'close']);

const props = defineProps<{
  item?: ProblemQuestion | null;
  projectId: number;
}>();

const { notifyError } = useNotify();

const refDirectionSelect = ref();
const isSubmitting = ref(false);
const directionOptions = ref<Array<{ label: string; value: number }>>([]);

const form = ref<ProblemQuestionBody>({
  problem: props.item?.problem || '',
  reason: props.item?.reason || '',
  consequence: props.item?.consequence || '',
  guilty: props.item?.guilty || '',
  measures_of_influence: props.item?.measures_of_influence || '',
  compensation_events: props.item?.compensation_events || '',
  responsible: props.item?.responsible || '',
  deadline: props.item?.deadline || '',
  investment_project_id: props.projectId,
  direction_id: props.item?.direction?.id || null,
  comment_deadline: props.item?.comment_deadline || '',
  check_comment: props.item?.check_comment || 1,
});

const isFormValidCustom = (): boolean => {
  const errors = {
    dateError: 'Не выбрана дата',
    commentError: 'Поле "Комментарий" не заполнено',
  };

  const showErrorAndStopLoading = (error: string): boolean => {
    isSubmitting.value = false;
    notifyError(undefined, error);
    return false;
  };

  if (+form.value.check_comment === 1) {
    if (form.value.deadline === '') {
      return showErrorAndStopLoading(errors.dateError);
    }
  }

  if (+form.value.check_comment === 2) {
    if (form.value.comment_deadline === '') {
      return showErrorAndStopLoading(errors.commentError);
    }
  }

  if (+form.value.check_comment === 3) {
    if (form.value.comment_deadline === '') {
      return showErrorAndStopLoading(errors.commentError);
    }

    if (form.value.deadline === '') {
      return showErrorAndStopLoading(errors.dateError);
    }
  }

  // null - попадает при case - когда пользователь выбрал дату, а потом решил обратно ее убрать
  if (form.value.deadline !== null && form.value.deadline !== '') {
    form.value.deadline = dayjs(form.value.deadline, 'DD-MM-YYYY').format(
      'YYYY-MM-DD',
    );
  }

  return true;
};

function onSubmit() {
  isSubmitting.value = true;

  const isValid = isFormValidCustom();

  if (!isValid) {
    emit('close');
    return;
  }

  if (props.item?.id) {
    emit('update', props.item.id, form.value);
  } else {
    emit('create', form.value);
  }

  emit('close');
}

async function fetchData() {
  try {
    const response = await fetchDirections();
    const data = response?.data ?? [];
    directionOptions.value = data.map((i: Directions) => ({
      label: i.title,
      value: i.id,
    }));
    form.value.direction_id = props.item?.direction?.id ?? null;
  } catch (errorFetch) {
    console.log(errorFetch);
  }
}

onMounted(fetchData);

watch(
  () => form.value.check_comment,
  (newValue) => {
    if (newValue === 1) {
      form.value.comment_deadline = '';
    } else if (newValue === 2) {
      form.value.deadline = '';
    }
  },
  { immediate: true },
);
</script>

<style scoped lang="scss"></style>
