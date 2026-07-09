<template>
  <div class="table-box item-full-width item-full-height">
    <div class="table-container bg-inverted">
      <Component v-if="componentIs" :is="componentIs" :content />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import GeologGrrMain from 'components/dashboards/tablesWidget/GeologGrr/GeologGrrMain.vue';
import DataCompositionMain from 'components/dashboards/tablesWidget/DataComposition/DataCompositionMain.vue';
import DataCompositionMainMockData from 'components/dashboards/tablesWidget/DataComposition/DataCompositionMainMockData.vue';

const props = defineProps<{
  title: string;
  content?: {
    component: string;
  };
}>();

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
.table-box {
  width: 100%;
  min-height: 440px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: start;
  font-size: 24px;
  box-sizing: border-box;
}

.item-full-width {
  max-width: none;
}

.item-full-height {
  max-height: 100%;
}

.table-container {
  width: 100%;
  height: 100%;

  position: relative;
}
</style>

<style lang="scss">
.q-tab-panels {
  height: calc(100% - 48px);
}

.table-box.item-full-height .table-container {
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
