<template>
  <div class="flex justify-between q-mt-auto width-full">
    <div class="self-end full-width q-pa-sm custom-form-style">
      <q-form @submit="submitForm" class="q-gutter-y-md">
        <ser-input
          v-model="form.reason"
          label="Причина"
          required="Причина обязательна"
        />
        <template v-if="isReasonFieldsAllowed === true">
          <q-select
            filled
            v-model="form.root_reason"
            :options="filteredRootReasons"
            input-debounce="0"
            option-label="category"
            option-value="id"
            label="Корневая причина"
            standout="bg-inverted text-primary"
            class="ser-form-input"
            bg-color="form-input"
            label-color="tertiary"
            clearable
            use-input
            hide-selected
            fill-input
            @filter="filterRootReasons"
            @update:model-value="handleUpdateRootReason"
          >
            <template v-slot:no-option>
              <q-item>
                <q-item-section class="text-grey">
                  Причина не найдена
                </q-item-section>
              </q-item>
            </template>
          </q-select>
          <q-select
            v-model="form.reason_category"
            :options="filteredCategories"
            input-debounce="0"
            option-label="category"
            option-value="id"
            label="Категория"
            standout="bg-inverted text-primary"
            class="ser-form-input"
            bg-color="form-input"
            label-color="tertiary"
            clearable
            use-input
            hide-selected
            fill-input
            filled
            @filter="filterCategories"
          >
            <template v-slot:no-option>
              <q-item>
                <q-item-section class="text-grey">
                  Категория не найдена
                </q-item-section>
              </q-item>
            </template>
          </q-select>
        </template>
        <ser-submit-button />
      </q-form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { useStore } from 'src/stores/useStore';
import { useNotify } from 'src/composables/useNotify';
import { createDeviation } from 'src/api/deviations/api';
import { Deviation, DeviationCategory } from 'src/api/deviations/models';

interface FormValues {
  reason: string;
  root_reason: null | DeviationCategory;
  reason_category: null | DeviationCategory;
}

const emit = defineEmits(['create', 'close', 'back']);

const props = defineProps<{
  deviation: Deviation;
  deviationCategories: DeviationCategory[];
}>();

const { userStore } = useStore();
const { notifyError, notifySuccess } = useNotify();

const isLoading = ref(false);
const filteredRootReasons = ref<DeviationCategory[]>([]);
const filteredCategories = ref<DeviationCategory[]>([]);

const form = ref<FormValues>({
  reason: '',
  root_reason: null,
  reason_category: null,
});

const rootReasons = computed(() =>
  props.deviationCategories.filter(
    (item: DeviationCategory) => item.parent_id === null,
  ),
);

const categories = computed(() =>
  props.deviationCategories.filter(
    (item: DeviationCategory) => item.parent_id === form.value.root_reason?.id,
  ),
);

const isReasonFieldsAllowed = computed(() =>
  userStore.permissionsArray.includes('reason_cause_write'),
);

const handleUpdateRootReason = () => {
  form.value.reason_category = null;
};

const filterRootReasons = (value: string, update: (fn: () => void) => void) => {
  if (value === '') {
    update(() => {
      filteredRootReasons.value = rootReasons.value;
    });
  }

  update(() => {
    filteredRootReasons.value = rootReasons.value.filter((item) => {
      const val = value.toLowerCase();
      const name = item.category.toLowerCase();

      return name.includes(val) === true;
    });
  });
};

const filterCategories = (value: string, update: (fn: () => void) => void) => {
  if (value === '') {
    update(() => {
      filteredCategories.value = categories.value;
    });
  }

  update(() => {
    filteredCategories.value = categories.value.filter((item) => {
      const val = value.toLowerCase();
      const name = item.category.toLowerCase();

      return name.includes(val) === true;
    });
  });
};

const submitForm = async () => {
  isLoading.value = true;

  try {
    const id = String(props.deviation.id);

    if (
      isReasonFieldsAllowed.value === true &&
      (!form.value.root_reason?.id || !form.value.reason_category?.id)
    ) {
      return;
    }

    const payload = {
      operation_topic: props.deviation.operation_topic,
      reason: form.value.reason,
      root_reason: form.value.root_reason?.category,
      reason_category_id: form.value.reason_category?.category,
    };

    await createDeviation(id, payload);

    notifySuccess('Причина сохранена');

    emit('create');
    emit('back');
  } catch (error) {
    notifyError(error, 'Ошибка сохранения');
  } finally {
    isLoading.value = false;
  }
};

onMounted(() => {
  const { reason } = props.deviation;

  if (reason) {
    form.value.reason = reason;
  }
});
</script>
