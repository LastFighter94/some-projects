<template>
  <q-card class="custom-home-card">
    <div class="custom-home-card-body">
      <q-btn
        outline
        no-caps
        color="warning"
        class="bg-grey-0"
        style="height: 50px; width: 100%"
        @click="$emit('redirect', 'kanban', props.item)"
      >
        <span class="text-primary">Канбан</span>
        <q-icon name="view_week" class="custom-bg-icon" size="50px" />
      </q-btn>
      <q-btn
        outline
        no-caps
        color="warning"
        class="bg-grey-0"
        style="height: 50px; width: 100%"
        @click="$emit('redirect', 'gantt-compare', props.item)"
      >
        <span class="text-primary">График инвестанализа</span>
        <q-icon name="stacked_line_chart" class="custom-bg-icon" size="50px" />
      </q-btn>
      <q-btn
        outline
        no-caps
        color="warning"
        class="bg-grey-0"
        style="height: 50px; width: 100%"
        @click="$emit('redirect', 'gantt-total', props.item)"
      >
        <span class="text-primary">График реализации проекта</span>
        <q-icon name="show_chart" class="custom-bg-icon" size="50px" />
      </q-btn>
      <q-btn
        outline
        no-caps
        color="warning"
        class="bg-grey-0"
        style="height: 50px; width: 100%"
        @click="$emit('redirect', 'dashboard', props.item)"
      >
        <span class="text-primary">Дашборды</span>
        <q-icon name="show_chart" class="custom-bg-icon" size="50px" />
      </q-btn>
    </div>
    <div class="custom-home-card-name text-caption">{{ item.name }}</div>
  </q-card>
</template>

<script setup lang="ts">
import { InvestmentProject } from 'src/api/models';

const props = defineProps<{
  item: InvestmentProject;
}>();
</script>

<style scoped lang="scss">
.custom-home-card {
  min-width: 300px;

  .custom-home-card-body {
    padding: 16px;
    min-height: 100px;
    gap: 16px;

    display: grid;
    grid-template-columns: calc(50% - 8px) calc(50% - 8px);
  }

  .custom-home-card-name {
    background-color: $accent;
    color: $stroke;
    line-height: 30px;
    height: 30px;
    font-size: 15px;
    font-weight: 600;
    text-align: center;
  }

  .custom-bg-icon {
    position: absolute;
    z-index: -1;
    color: #eaeef166;
  }
}
</style>
