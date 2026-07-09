<template>
  <div class="task-item">
    <!-- HEADER -->
    <div class="task-head q-mb-md">
      <div class="row items-center q-mb-xs">
        <div :class="item.is_urgent ? 'new-icon' : 'old-icon'"></div>
        <div class="text-tertiary">
          {{ formatDateString(item.control_date, 'DD MMMM YYYY') }}
        </div>
        <div v-if="item.is_urgent" class="q-ml-auto">
          <span class="text-caption text-negative text-weight-semibold">
            Срочное
          </span>
        </div>
      </div>
      <div class="q-mb-xs">
        <div class="text-tertiary">Исполнитель:</div>
        <span class="text-primary">{{ assigned }}</span>
      </div>
      <div class="q-mb-xs">
        <div class="row text-tertiary">Автор:</div>
        <span class="text-primary">{{ created }}</span>
      </div>
      <div class="row q-mb-xs">
        <span class="text-tertiary q-mr-sm">Статус:</span>
        <span class="text-primary">{{ status }}</span>
      </div>
      <div v-if="item.control_date" class="row q-mb-xs">
        <span class="text-tertiary q-mr-sm">Контрольный срок:</span>
        <span class="text-primary">
          {{ formatDateString(item.control_date) }}
        </span>
        <span>&nbsp;</span>
        <span v-if="controlDate" class="text-primary">
          ({{ controlDate }})
        </span>
        <span
          v-else-if="controlDate === 0 && item.status !== 'closed'"
          class="text-negative"
        >
          (истек)
        </span>
      </div>
    </div>

    <!-- BODY -->
    <div class="task-body q-mb-sm">
      <div class="text-primary text-weight-semibold q-mb-sm">
        {{ item.title }}
      </div>
      <div class="text-primary">{{ item.content }}</div>
      <div v-if="item.assignment_files?.length" class="q-mt-md">
        <div
          v-for="file in item.assignment_files"
          :key="file.id + file.file_url"
          class="q-mb-xs full-width overflow-hidden"
        >
          <q-btn
            flat
            dense
            color="tertiary"
            icon="attach_file"
            :label="
              truncatedLabel(
                file.original_filename || file.file_url || 'Приложение',
              )
            "
            no-caps
            no-wrap
            size="13px"
            target="_blank"
            :href="file.file_url"
            class="truncate-label"
          />
        </div>
      </div>
    </div>

    <!-- ICON PANEL -->
    <div v-if="taskIcons.length" class="task-body q-mb-sm flex q-gutter-xs">
      <EntriesTaskIcons
        v-for="iconName in taskIcons"
        :key="iconName"
        :name="iconName"
      />
    </div>

    <!-- ACTION BUTTONS -->
    <div class="task-action row justify-between">
      <q-btn
        v-if="item.link"
        icon="open_in_new"
        label="Просмотр"
        no-caps
        dense
        flat
        size="13px"
        color="accent"
        target="_blank"
        :href="item.link"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { Assignment } from 'src/api/pneumatic/models';
import { formatDateString } from 'src/common/formatDate';
import { useMainStore } from 'src/stores/mainStore';
import { computed, onMounted } from 'vue';
import dayjs from 'dayjs';

type IconNames = 'expired' | 'urgent' | 'delegated';

defineEmits(['click', 'open']);

const props = defineProps<{
  item: Assignment;
}>();

const mainStore = useMainStore();

const created = computed(() =>
  mainStore.getUserNamesByEmail(props.item.owners),
);

const assigned = computed(() =>
  mainStore.getUserNamesByEmail(props.item.responsibles),
);

const status = computed(() => {
  const mapStatus: Record<Assignment['status'], string> = {
    in_progress: 'В работе',
    closed: 'Закрыто',
    opened: 'Создано',
    started: 'Начато',
  };
  return mapStatus[props.item.status] ?? props.item.status;
});

const controlDate = computed<string | number | null>(() => {
  if (!props.item.control_date) {
    return null;
  }

  const isBefore =
    props.item?.control_date &&
    dayjs(props.item?.control_date).isBefore(dayjs());

  if (isBefore) {
    return 0;
  }

  const diffD = dayjs(props.item?.control_date).diff(dayjs(), 'day');
  const diffM = dayjs(props.item?.control_date).diff(dayjs(), 'month');
  const diffY = dayjs(props.item?.control_date).diff(dayjs(), 'year');

  return diffY ? `${diffY} г.` : diffM ? `${diffM} мес.` : `${diffD} д.`;
});

const taskIcons = computed<Array<IconNames>>(() => {
  const result: Array<IconNames> = [];

  if (props.item.status === 'closed') {
    return result;
  }

  const isBefore =
    props.item?.control_date &&
    dayjs(props.item?.control_date).isBefore(dayjs());
  if (isBefore) {
    result.push('expired');
  } else if (props.item.is_urgent) {
    result.push('urgent');
  }

  // TODO: Добавить delegated
  if ((props.item.status as string) === 'delegated') {
    result.push('delegated');
  }

  return result;
});

const truncatedLabel = (label: string, maxLength = 35) =>
  label.length > maxLength ? `${label.slice(0, maxLength)}...` : label;

onMounted(async () => {
  try {
    await mainStore.loadResponsibleUsers();
  } catch (error) {
    console.error(error);
  }
});
</script>

<style scoped lang="scss">
.task-item {
  padding: 16px 0;

  &:not(:last-child) {
    border-bottom: 1px solid $stroke;
  }

  .task-head {
    font-size: 13px;
  }

  .new-icon {
    display: inline-block;
    content: '';
    height: 6px;
    width: 6px;
    margin-right: 8px;
    border-radius: 6px;
    background-color: $attention;
  }

  .old-icon {
    display: inline-block;
    content: '';
    height: 6px;
    width: 6px;
    margin-right: 8px;
    border-radius: 6px;
    background-color: rgba($tertiary, 0.2);
  }
}
</style>
