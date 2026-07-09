<template>
  <div class="member-report-additional-member-item">
    <div class="member-report-additional-member-item__col">
      <ser-select
        :model-value="modelValue.name"
        :options="responsibleUsersList"
        label="Участник"
        required="Укажите участника"
        input-debounce="0"
        map-options
        emit-value
        use-input
        @input-value="filterUsers"
        @update:model-value="(value) => handleUpdateModelValue('name', value)"
      >
        <template v-slot:no-option>
          <q-item>
            <q-item-section class="text-grey">
              Ничего не найдено
            </q-item-section>
          </q-item>
        </template>
      </ser-select>
    </div>
    <div class="member-report-additional-member-item__col">
      <ser-input
        :model-value="modelValue.position"
        label="Должность"
        required="Укажите должность участника"
        @update:model-value="
          (value) => handleUpdateModelValue('position', value)
        "
      />
    </div>
    <div class="member-report-additional-member-item__col">
      <ser-input
        :model-value="modelValue.side"
        label="Сторона"
        required="Укажите сторону участника"
        @update:model-value="(value) => handleUpdateModelValue('side', value)"
      />
    </div>
    <div class="member-report-additional-member-item__controls">
      <q-btn
        color="tertiary"
        outline
        round
        icon="remove"
        size="sm"
        @click="handleRemove"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';

import { IAdditionalMember } from 'src/api/masterReport/models';

interface SelectOption {
  label: string;
  value: number;
}

const props = defineProps<{
  modelValue: IAdditionalMember;
  userOptions: SelectOption[];
}>();

const emit = defineEmits(['update:modelValue', 'handle-remove']);

const searchResponsibleUserValue = ref('');

const responsibleUsersList = computed(() =>
  searchResponsibleUserValue.value
    ? props.userOptions.filter((item) => {
        const { label } = item;

        const lowerLabel = label.toLowerCase();

        return lowerLabel.includes(searchResponsibleUserValue.value) === true;
      })
    : props.userOptions,
);

const handleUpdateModelValue = (key: string, value: string) => {
  emit('update:modelValue', {
    ...props.modelValue,
    [key]: value,
  });
};

const handleRemove = () => {
  emit('handle-remove');
};

const filterUsers = (search: string) => {
  searchResponsibleUserValue.value = search;
};
</script>

<style scoped>
.member-report-additional-member-item {
  width: 100%;
  display: flex;
  align-items: flex-start;
  gap: 16px;
}

.member-report-additional-member-item__col {
  flex: 1 1 auto;
  width: 100%;
}

.member-report-additional-member-item__controls {
  flex: 0 0 auto;
  margin-top: 13px;
}
</style>
