<template>
  <div v-if="isActive === true" class="row gap-sm items-center no-wrap">
    <q-select
      :model-value="selectedOptions"
      :options="options"
      :style="{ width: '425px' }"
      option-value="id"
      option-label="name"
      label="Разрешения"
      input-debounce="0"
      input-class="add-permission-select"
      multiple
      use-input
      outlined
      clearable
      dense
      @filter="filterFunction"
      @update:model-value="handleUpdateModelValue"
    >
      <template v-slot:no-option>
        <q-item>
          <q-item-section class="text-grey"> Ничего не найдено </q-item-section>
        </q-item>
      </template>
      <template v-slot:before-options>
        <q-item clickable @click="handleSelectAll">
          <q-item-section>
            <q-item-label>Выбрать все</q-item-label>
          </q-item-section>
          <q-item-section side>
            <q-toggle
              :model-value="isAllSelected"
              @update:model-value="handleSelectAll"
            />
          </q-item-section>
        </q-item>
      </template>
      <template v-slot:selected-item="scope">
        <div v-if="scope.index < MAX_VALUE">
          <span class="text-ellipsis">{{ scope.opt.name }}</span>
        </div>
        <q-badge
          v-if="Array.isArray(selectedOptions) && scope.index === MAX_VALUE"
          :label="`+${selectedOptions.length - MAX_VALUE}`"
          color="tertiary"
          class="q-ml-sm"
          rounded
        />
      </template>
      <template v-slot:option="{ itemProps, opt, selected, toggleOption }">
        <q-item v-bind="itemProps">
          <q-item-section>
            <q-item-label>{{ opt.name }}</q-item-label>
          </q-item-section>
          <q-item-section side>
            <q-toggle
              :model-value="selected"
              @update:model-value="toggleOption(opt)"
            />
          </q-item-section>
        </q-item>
      </template>
    </q-select>
    <q-btn
      label="Добавить"
      :disabled="isSubmitButtonActive === false"
      :color="isSubmitButtonActive === true ? 'accent' : 'tertiary'"
      unelevated
      no-caps
      @click="handleSubmit"
    />
    <q-btn
      label="Отмена"
      color="primary"
      unelevated
      no-caps
      flat
      @click="handleCancel"
    />
  </div>
  <q-btn
    v-else
    unelevated
    no-caps
    label="Добавить разрешения"
    icon="add"
    color="accent"
    @click="handleAdd"
  />
</template>

<script setup lang="ts">
import { ref, computed, toRef, watch } from 'vue';
import { Permission } from 'src/api/permissions/models';

const MAX_VALUE = 1;

const props = defineProps<{
  permissions: Permission[];
}>();

const emit = defineEmits(['onSubmit']);

const isActive = ref(false);
const selectedOptions = ref<Permission[]>([]);
const options = ref<Permission[]>([]);
const optionsReadOnly = toRef(props, 'permissions');

const isAllSelected = computed(
  () => selectedOptions.value.length === optionsReadOnly.value.length,
);

const isSubmitButtonActive = computed(() => selectedOptions.value.length > 0);

const handleAdd = () => {
  isActive.value = true;
};

const handleCancel = () => {
  isActive.value = false;
  selectedOptions.value = [];
};

const filterFunction = (search: string, update: (a: () => void) => void) => {
  if (search === '') {
    update(() => {
      options.value = [...optionsReadOnly.value];
    });

    return;
  }

  update(() => {
    options.value = optionsReadOnly.value.filter(
      (item) => item.name.indexOf(search) > -1,
    );
  });
};

const handleUpdateModelValue = (value: null | Permission[]) => {
  if (value === null) {
    selectedOptions.value = [];

    return;
  }

  selectedOptions.value = value;
};

const handleSelectAll = () => {
  if (isAllSelected.value === false) {
    selectedOptions.value = [...optionsReadOnly.value];

    return;
  }

  selectedOptions.value = [];
};

const handleSubmit = () => {
  emit('onSubmit', selectedOptions.value);

  handleCancel();
};

watch(optionsReadOnly, () => {
  options.value = [...optionsReadOnly.value];
});
</script>

<style scoped>
.add-permission-select {
  height: 40px;
}

.text-ellipsis {
  display: inline-block;
  max-width: 200px;
  text-overflow: ellipsis;
  white-space: nowrap;
  overflow: hidden;
}
</style>
