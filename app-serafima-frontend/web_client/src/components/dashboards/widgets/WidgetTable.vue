<template>
  <DashboardBox :title="title" class="table-box-small">
    <div class="table-container bg-inverted">
      <Component
        v-if="componentIs"
        :is="componentIs"
        :content
        :title
        v-model:fullscreen="isFullscreen"
      />
    </div>
    <template #afterTitle>
      <q-btn
        dense
        flat
        no-caps
        icon="fullscreen"
        size="13px"
        color="tertiary"
        @click="isFullscreen = !isFullscreen"
      >
        <q-tooltip>
          {{
            isFullscreen
              ? 'Выход из полноэкранного режима'
              : 'В полноэкранный режим'
          }}
        </q-tooltip>
      </q-btn>
    </template>
  </DashboardBox>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import GeologGrrMain from 'components/dashboards/tablesWidget/GeologGrr/GeologGrrMain.vue';
import DataCompositionMain from 'components/dashboards/tablesWidget/DataComposition/DataCompositionMain.vue';
import DataCompositionMainMockData from 'components/dashboards/tablesWidget/DataComposition/DataCompositionMainMockData.vue';

const props = defineProps<{
  title: string;
  content?: {
    component: string;
  };
}>();

const isFullscreen = ref(false);

const componentsList = {
  GeologGrrMain,
  DataCompositionMain,
  DataCompositionMainMockData,
} as const;

const componentIs = computed(() => {
  const name = props.content?.component ?? '';
  if (name && name in componentsList) {
    return componentsList[name as keyof typeof componentsList];
  }
  return null;
});
</script>

<style scoped lang="scss">
.table-container {
  width: 100%;
  height: 400px;

  position: relative;
}
</style>

<style lang="scss">
.table-box-small .table-container {
  .q-table__container {
    max-height: 100%;
  }

  table.q-table {
    thead tr th {
      top: 0;
      position: sticky;
      z-index: 1;
      background-color: $bg;
      height: 40px;
    }
    td:first-child {
      padding-left: 6px !important;
      padding-right: 6px !important;
    }

    th {
      font-weight: 700;
    }
    tbody tr:nth-child(even) {
      background-color: #ffffff;
    }
    tbody tr:nth-child(odd) {
      background-color: #f4f6f9;
    }
  }
}
</style>
