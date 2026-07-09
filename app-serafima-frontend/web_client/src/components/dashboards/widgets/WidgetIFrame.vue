<template>
  <div :class="['box', { 'full-tab item-full-width': props.fullTab }]">
    <div
      v-if="!props.fullTab"
      class="box-title flex text-secondary justify-between align-center q-px-xs"
    >
      <div class="flex">
        <slot name="beforeTitle">
          <template v-if="item?.button">
            <q-btn dense flat target="_blank" :href="item.button">
              <q-icon
                class="material-icons-outlined"
                name="file_open"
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
          <!-- В этот слот можно поместить кнопки -->
        </slot>
      </div>
    </div>
    <slot>
      <iframe
        ref="refFrame"
        width="100%"
        seamless
        frameBorder="0"
        :height="props.fullTab ? '100%' : '400px'"
        :scrolling="props.fullTab ? 'yes' : 'no'"
        :src="computedURL"
      />
    </slot>
  </div>
</template>

<script setup lang="ts">
import { regenerateUrl, domain } from 'src/components/dashboards/dataHandler';
import { DashboardPageItem } from 'src/modules/dashboard/types/oldDashboardModels';
import { computed } from 'vue';

const props = defineProps<{
  title: string;
  content: { url: string };
  item?: DashboardPageItem;
  fullTab?: boolean;
}>();

const computedURL = computed(() => {
  const fullURL = `${domain}${props.content?.url?.replace(domain, '')}`;
  return regenerateUrl(fullURL);
});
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
  color: white;
  font-size: 24px;
  font-weight: bold;
  box-sizing: border-box;

  box-shadow: 1px 1px 5px #999999;
  border-radius: 8px;
  overflow: hidden;

  &.full-tab {
    max-width: unset;
    height: 100%;
  }

  .title {
    height: 40px;
    line-height: 40px;
    font-size: 15px;
    font-weight: 600;
  }
}
</style>
