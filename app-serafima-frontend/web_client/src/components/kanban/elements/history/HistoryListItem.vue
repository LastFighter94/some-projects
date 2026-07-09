<template>
  <q-expansion-item
    :model-value="expanded"
    :label="`Гейт: ${item.gate}`"
    header-class="history-sub-element"
    expand-icon-class="custom-position-icon"
    class="history-sub-item q-mb-md"
  >
    <div class="q-py-md">
      <div class="q-my-sm q-px-md">
        <span class="history-item-title"> Фактическая дата завершения </span>
        <span class="history-item-value">
          {{ formatDateString(item.created_at) }}
        </span>
      </div>

      <div class="q-my-sm q-px-md">
        <span class="history-item-title"> Отклонение от целевого графика </span>
        <span class="history-item-value">
          {{ item.target_days_delta }} дней
        </span>
      </div>

      <div class="q-my-sm q-px-md">
        <span class="history-item-title"> Причина отклонения </span>
        <span class="history-item-value">
          {{ item.cause_delta_text ?? '-' }}
        </span>
      </div>

      <div class="q-my-sm q-px-md">
        <span class="history-item-title"> Закрытый чек-лист </span>
        <span class="history-item-value">
          {{ item.checklist?.name }} ({{ item.checklist?.description }})
        </span>
      </div>

      <div class="q-my-sm q-px-md">
        <span class="history-item-title"> Закрытые чек-поинты </span>
        <span class="history-item-value">
          <div v-for="point in item.checkpoints" :key="point.id">
            <q-expansion-item
              :label="`${point.name} - (${point.description})`"
              dense
              dense-toggle
              header-class="text-secondary "
              class="border rounded-borders"
            >
              <div class="text-secondary q-px-md text-caption">
                <q-tooltip>Приложенный файл</q-tooltip>
                {{ point.upload_data?.file_name }}
              </div>
              <div class="text-secondary q-px-md text-caption">
                <q-tooltip>Закрывший ответственный</q-tooltip>
                {{ point.upload_data?.completed_by_user?.first_name }}
                {{ point.upload_data?.completed_by_user?.last_name }}
              </div>
              <div class="text-secondary q-px-md text-caption">
                <q-tooltip>Дата закрытия</q-tooltip>
                {{ formatDateString(point.created_at) }}
              </div>
            </q-expansion-item>
          </div>
        </span>
      </div>
    </div>
  </q-expansion-item>
</template>

<script setup lang="ts">
import { GatesHistory } from 'src/api/checklist/models';
import { formatDateString } from 'src/common/formatDate';

defineProps<{
  item: GatesHistory;
  expanded?: boolean;
}>();
</script>

<style scoped lang="scss">
.custom-position-icon {
  color: $tertiary;

  .q-icon {
    transform: rotate(-90deg);
  }
  .q-expansion-item__toggle-icon--rotated {
    transform: rotate(0deg);
  }
}
.history-sub-element {
  background-color: rgba($tertiary, 0.05);
  padding: 16px;
}
.q-expansion-item--expanded .history-sub-element {
  background-color: none;
}
.history-sub-item {
  background-color: rgba($tertiary, 0.05);
  border-radius: 8px;
  overflow: hidden;
}

.history-item-title {
  display: block;
  font-size: 13px;
  color: $tertiary;
}
.history-item-value {
  display: block;
  font-size: 14px;
  color: $primary;
}
</style>
