<template>
  <div class="box">
    <div
      class="box-title flex text-secondary justify-between align-center q-px-xs"
      style="height: 40px"
    >
      <div class="flex">
        <slot name="beforeTitle">
          <template v-if="item?.button">
            <q-btn
              dense
              flat
              target="_blank"
              :href="item.button"
              class="q-mr-sm"
            >
              <q-icon
                class="material-icons-outlined"
                name="file_open"
                size="24px"
              />
            </q-btn>
          </template>
          <template v-if="item?.uploadData && !isHaveUploadPermission">
            <q-btn
              dense
              flat
              class="q-mr-sm"
              @click="uiStore.dashboardUploadDataFunction = item.uploadData"
            >
              <q-icon
                class="material-icons-outlined"
                name="file_upload"
                size="24px"
              />
            </q-btn>
          </template>
          <template v-else> &nbsp; </template>
        </slot>
      </div>

      <div class="title">
        <slot name="title">{{ props.title }}</slot>
      </div>

      <div class="flex">
        <slot name="afterTitle">
          &nbsp;
          <!-- В этот слот можно поместить кнопки -->
        </slot>
      </div>
    </div>
    <!-- Cлот компонента -->
    <slot> </slot>
  </div>
</template>

<script setup lang="ts">
import { DashboardPageItem } from 'src/modules/dashboard/types/oldDashboardModels';

const props = defineProps<{
  title?: string;
  item?: DashboardPageItem;
}>();

import { useStore } from 'stores/useStore';
import { computed } from 'vue';

const { userStore, uiStore } = useStore();
const isHaveUploadPermission = computed(() =>
  userStore.permissionsArray.includes('permission-load'),
);
</script>

<style scoped lang="scss">
.box-title {
  position: relative;
  width: 100%;
  background-color: $stroke;
  height: 40px;
}
.box {
  width: 100%;
  max-width: 1200px;
  height: 440px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  // color: white;
  font-size: 24px;
  box-sizing: border-box;

  box-shadow: 1px 1px 5px #999999;
  border-radius: 8px;
  overflow: hidden;

  .title {
    height: 40px;
    line-height: 40px;
    font-size: 15px;
    font-weight: 600;
    // если текста слишком много - то выходит за рамки, а не центрируется
    // ну глаза же есть нужно подбирать соответствующие заголовки. добавил ограничение
    position: absolute;
    left: 50%;
    transform: translateX(-50%);

    max-width: 70%;

    text-overflow: ellipsis;
    white-space: nowrap;
    overflow: hidden;
  }
}
</style>
