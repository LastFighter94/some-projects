<template>
  <q-btn dense flat icon="more_horiz" color="tertiary">
    <q-menu>
      <q-list style="min-width: 200px">
        <q-item
          v-for="item in items"
          :key="item.action"
          v-close-popup
          clickable
          :disable="item.disable"
          @click="onSelect(item)"
        >
          <q-item-section class="flex">
            <div class="flex items-center">
              <slot :name="`label-${item.action}`" :item="item">
                <q-icon
                  v-if="item.icon"
                  :name="item.icon"
                  class="q-mr-sm"
                  :color="item.color"
                  size="20px"
                />
              </slot>
              <q-item-label>
                <slot :name="`label-${item.action}`" :item="item">
                  {{ item.label ?? item.action }}
                </slot>
              </q-item-label>
            </div>
          </q-item-section>
        </q-item>
      </q-list>
    </q-menu>
  </q-btn>
</template>

<script setup lang="ts" generic="T">
import { computed } from 'vue';

// eslint-disable-next-line vue/valid-define-emits
const emit = defineEmits();

const props = defineProps<{
  items: Array<{
    icon?: string;
    label?: string;
    action: string;
    disable?: (data?: T) => boolean;
    hidden?: (data?: T) => boolean;
    color?: string;
  }>;
  payload?: T;
}>();

const items = computed(() =>
  props.items
    .map((el) => {
      const disable =
        el.disable && props.payload ? el.disable(props.payload) : false;
      const hidden =
        el.hidden && props.payload ? el.hidden(props.payload) : false;
      const color = disable ? 'tertiary' : `${el.color ?? 'accent'}`;
      return {
        ...el,
        disable,
        hidden,
        color,
      };
    })
    .filter((el) => !el.hidden),
);

function onSelect(item: { action: string }) {
  emit('select', item.action, props.payload);
  // Emit с динамическим именем из action
  emit(`select:${item.action}`, props.payload);
}
</script>

<style scoped lang="scss"></style>
