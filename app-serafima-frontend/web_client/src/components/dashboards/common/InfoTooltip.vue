<template>
  <div v-if="info" class="chart-update-info">
    <div class="icon">
      <q-icon name="info" size="18px" color="tertiary" />
    </div>
    <div class="panel">
      <div class="q-mb-sm">
        <div class="title">Дата изменения:</div>
        <div class="q-ml-sm">
          {{
            formatDateString(info.created_at, 'DD.MM.YYYY HH:mm') ||
            info.created_at
          }}
        </div>
      </div>
      <template v-if="info.updated_by?.full_name">
        <div>
          <div class="title">Изменил:</div>
          <div class="q-ml-sm">
            {{ info.updated_by.full_name }}
          </div>
        </div>
      </template>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ChartInfo } from 'src/api/dashboard/models';
import { formatDateString } from 'src/common/formatDate';

defineProps<{
  info: ChartInfo;
}>();
</script>

<style scoped lang="scss">
.chart-update-info {
  position: absolute;
  top: 6px;
  right: 6px;
  z-index: 1;

  .icon {
    position: absolute;
    right: 0;
    padding: 2px;
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 2;
    border-radius: 999px;
    background-color: rgba(white, 0.9);

    opacity: 0.9;
  }

  .panel {
    display: none;
    padding: 12px;
    min-width: 200px;
    background-color: rgba(0, 0, 0, 0.7);
    border-radius: 12px;
    justify-content: center;
    flex-direction: column;
    color: $white;
    font-size: 12px;
    line-height: 1.7;
    font-weight: 600;
    padding-right: 36px;

    .title {
      font-size: 11px;
      font-weight: 500;
      color: rgba($white, 0.7);
    }
  }

  &:hover .panel {
    display: flex;
  }

  &:hover .icon {
    opacity: 1;
    background-color: transparent;
    box-shadow: none;
  }
  &:hover .icon .q-icon {
    color: white !important;
    opacity: 1;
  }
}
</style>
