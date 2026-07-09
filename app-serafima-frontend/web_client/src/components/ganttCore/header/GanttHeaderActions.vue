<template>
  <div id="header-actions" class="text-right q-mr-xs flex flex-center">
    <div
      class="q-ml-auto q-mr-lg flex items-center btn"
      @click="emit('openTask')"
    >
      <q-icon
        name="error_outline"
        class="q-mx-xs"
        color="tertiary"
        size="20px"
      />
      <q-tooltip class="bg-navbar text-white" style="font-size: 13px">
        Поручения
      </q-tooltip>
      <!-- <span class="text-tertiary q-mr-xs hide-xs" style="font-size: 13px">
        Поручения
      </span> -->
      <!-- <span v-if="countTask == 0" class="text-tertiary q-mx-xs">0</span>
      <CountBadge v-else :count="countTask"></CountBadge> -->
    </div>
    <div class="q-mr-lg flex items-center btn" @click="emit('openMessage')">
      <q-icon
        name="chat_bubble_outline"
        color="tertiary"
        class="q-mx-xs"
        size="20px"
      />
      <q-tooltip class="bg-navbar text-white" style="font-size: 13px">
        Сообщения
      </q-tooltip>
      <!-- <span v-if="countMessage == 0" class="text-tertiary q-mx-xs">0</span>
      <CountBadge v-else :count="countMessage"></CountBadge> -->
    </div>
    <div class="col-1 self-start text-right">
      <q-btn flat dense icon="more_horiz" color="tertiary" size="14px">
        <q-menu>
          <q-list style="min-width: 200px">
            <q-item clickable v-close-popup>
              <q-item-section class="flex">
                <div class="flex items-center">
                  <q-icon
                    name="o_insert_drive_file"
                    class="q-mr-sm"
                    color="tertiary"
                    size="xs"
                  />
                  <span>Предпроектная работа</span>
                </div>
              </q-item-section>
            </q-item>
          </q-list>
        </q-menu>
      </q-btn>
    </div>
  </div>
</template>

<script setup lang="ts">
const emit = defineEmits(['openTask', 'openMessage', 'openHistory']);

defineProps<{
  countTask: number;
  countMessage: number;
}>();
</script>

<style scoped lang="scss">
#header-actions {
  font-size: 13px;
}
@media (max-width: 1700px) {
  .hide-xs {
    display: none;
  }
}
</style>
