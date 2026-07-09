<template>
  <DialogWindow title="Причина отклонения" @close="onClose">
    <!-- <pre>{{ name }}</pre> -->
    <div class="full-height full-width q-pt-md">
      <template v-if="reasons?.length">
        <q-scroll-area style="width: 100%; height: 100%">
          <div v-for="reason in reasons" :key="reason.id" class="q-mb-xl">
            <!-- <div class="title">Причина отклонения:</div> -->
            <div class="text-weight-semibold q-mb-md">
              {{ reason.reason || '—' }}
            </div>
            <div class="title">Ответственный:</div>
            <div class="text q-mb-md">{{ reason.responsible || '—' }}</div>
            <div class="title">Сообщение:</div>
            <div class="text q-mb-md">{{ reason.message || '—' }}</div>

            <div class="title">Корневая причина:</div>
            <div class="text q-mb-md">{{ reason.root_reason || '—' }}</div>
            <div class="title">Ответственный корневой причины:</div>
            <div class="text q-mb-md">{{ reason.root_responsible || '—' }}</div>
            <template v-if="reason.impact_on_stages">
              <div class="title">Влияние на другие этапы:</div>
              <div class="text q-mb-md">{{ reason.impact_on_stages }}</div>
            </template>
            <div style="border-top: 1px solid #99999966"></div>
          </div>
        </q-scroll-area>
      </template>
      <template v-else>
        <NoneEntries>Причин отклонения не найдено</NoneEntries>
      </template>
    </div>
  </DialogWindow>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import jsonData from './mock/delayReasons.json';

interface ReasonsItem {
  id: number;
  id_position: number;
  reason: string;
  responsible: string;
  message: string;
  root_reason: string;
  root_responsible: string;
  impact_on_stages: string;
}

const emit = defineEmits(['close']);

const props = defineProps<{
  id?: number;
  name?: string;
  parent?: string;
}>();

const reasons = computed(() => {
  const listReasons = jsonData as Array<ReasonsItem>;

  let id = 0;
  if (props.name?.includes('Обустройство кустовой площадки')) {
    if (props.parent?.includes('Кустовая площадка № 8 МачНГКМ')) {
      id = 1;
    }
    if (props.parent?.includes('Кустовая площадка № 6 МачНГКМ')) {
      id = 2;
    }

    console.log('props.parent', props.parent);
  }

  return props.id
    ? listReasons.filter((reason) => reason.id_position === id)
    : null;
});

function onClose() {
  emit('close');
}
</script>

<style scoped lang="scss">
.title {
  font-size: 13px;
  line-height: 20px;
  font-weight: 600;
  color: $secondary;
}
.text {
  font-weight: 400;
  color: $primary;
}
</style>
