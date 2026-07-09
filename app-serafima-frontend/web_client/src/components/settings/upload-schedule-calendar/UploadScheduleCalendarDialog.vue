<template>
  <q-dialog :model-value="true" @update:modelValue="updateVisibility">
    <q-card class="width-full">
      <q-card-section>
        <div class="text-h6">Просмотр загруженного документа</div>
      </q-card-section>

      <q-card-section class="q-pt-none card">
        <b>Название:</b>
        <p>{{ item.object_name }}</p>
        <!-- <b>Полное название:</b>
        <p>{{ item.fullname }}</p> -->
        <b>Тип документа:</b>
        <p>{{ item.object_type }}</p>
        <b>Дата загрузки:</b>
        <p>{{ formatDateString(item.date) }}</p>
        <b>Ответственные за загрузку:</b>
        <ul>
          <li v-for="user in item.responsible" :key="user.email">
            {{ user.name }}
          </li>
        </ul>

        <template v-if="item.department">
          <b>Департамент:</b>
          <p>{{ item.department }}</p>
        </template>

        <template v-if="item.owners && item.owners?.length">
          <b>Владельцы документа:</b>
          <ul>
            <li v-for="(user, idx) in item.owners" :key="idx">
              {{ typeof user === 'object' ? user?.name || user?.email : user }}
            </li>
          </ul>
        </template>
      </q-card-section>

      <q-card-actions :align="'right'">
        <q-btn flat no-caps label="Закрыть" color="tertiary" v-close-popup />
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>

<script setup lang="ts">
import { ScheduleTableItem } from 'src/components/settings/upload-schedule-calendar/models';
import { formatDateString } from 'src/common/formatDate';

defineProps<{
  modelValue?: boolean;
  item: ScheduleTableItem;
}>();

const emit = defineEmits(['update:modelValue', 'onSubmit']);

const updateVisibility = (value: boolean) => {
  emit('update:modelValue', value);
};
</script>

<style scoped lang="scss">
.card {
  b {
    color: $secondary;
    font-weight: 500;
  }

  ul {
    list-style-type: none;
    padding-left: 0;
    margin: 4px 0 12px 0;
  }

  ul li::before {
    content: '- ';
  }
}
</style>
