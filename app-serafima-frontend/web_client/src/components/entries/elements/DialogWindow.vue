<template>
  <div class="full-height">
    <div
      class="header border-b row items-center justify-between full-width no-wrap"
    >
      <div class="flex items-center">
        <span v-if="isShowBack" class="text-left q-mr-sm">
          <q-btn
            dense
            flat
            icon="arrow_back"
            color="tertiary"
            @click="emit('back')"
          ></q-btn>
        </span>

        <div
          class="col-10 flex items-center align-center overflow-hidden"
          style="max-height: 50px"
        >
          <div class="column q-mr-sm">
            <span class="title">{{ props.title }}</span>
            <span v-if="props.caption" class="text-caption text-secondary">
              {{ props.caption }}
            </span>
          </div>
          <slot name="title-right"></slot>
        </div>
      </div>
      <div class="text-right">
        <q-btn
          dense
          flat
          icon="close"
          :disable="props.disableClose"
          @click="emit('close')"
        ></q-btn>
      </div>
    </div>

    <div
      class="q-px-lg q-py-sm flex column full-width relative-position"
      style="height: calc(100% - 74px)"
    >
      <slot></slot>
    </div>
  </div>
</template>

<script setup lang="ts">
const emit = defineEmits(['back', 'close']);
const props = defineProps<{
  title?: string;
  caption?: string;
  isShowBack?: boolean;
  disableClose?: boolean;
}>();
</script>

<style scoped lang="scss">
.header {
  height: 72px;
  padding: 20px 24px;

  .title {
    font-size: 16px;
    font-weight: 500;
    color: $primary;
  }
}
</style>
