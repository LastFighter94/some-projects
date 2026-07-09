<template>
  <div class="decision-item q-pa-md">
    <div class="decision-item__info">
      <div class="decision-item__header">
        <div class="text-tertiary">
          {{ dayjs(modelData.created_at).format('DD MMMM YYYY') }}
        </div>
        <MoreMenu
          v-if="showActions === true"
          :items="actionOptions"
          :payload="{}"
          @select="onMenuSelect"
        />
      </div>
      <div class="text-tertiary">Ответственные:</div>
      <div v-if="modelData.responsible && modelData.responsible.length > 0">
        <div
          v-for="responsible in modelData.responsible"
          :key="responsible"
          class="text-primary"
        >
          {{ responsible }}
        </div>
      </div>
      <div v-else class="text-primary">Отсутствует</div>
      <div>
        <span class="text-tertiary"> Контрольный срок: </span>
        <span class="text-primary">
          {{ dayjs(modelData.control_date).format('DD.MM.YYYY') }}
        </span>
      </div>
    </div>
    <div class="decision-item__body">
      <div class="text-subtitle2">Решение:</div>
      <div class="text-primary">
        {{ modelData.content }}
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import dayjs from 'dayjs';

const actions = { edit: 'edit', delete: 'delete' } as const;

const props = defineProps({
  modelData: {
    type: Object,
    default: null,
  },
  showActions: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits(['on-edit', 'on-delete']);

const actionOptions = [
  {
    label: 'Редактировать',
    action: actions.edit,
    icon: 'edit',
  },
  {
    label: 'Удалить решение',
    action: actions.delete,
    icon: 'delete_outline',
    color: 'negative',
  },
];

const onMenuSelect = (action: string) => {
  switch (action) {
    case actions.edit: {
      emit('on-edit', { item: props.modelData });

      break;
    }
    case actions.delete: {
      emit('on-delete', { item: props.modelData });

      break;
    }
    default: {
      console.log('Action not found');
    }
  }
};
</script>

<style scoped lang="scss">
.decision-item {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.decision-item__info {
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 13px;
}

.decision-item__header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.decision-item__body {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
</style>
