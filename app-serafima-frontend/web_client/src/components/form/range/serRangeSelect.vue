<template>
  <div class="overflow-show">
    <div
      :class="[
        'ser-range-header',
        {
          'ser-range-header-close': !opened,
          'ser-range-header-opened': opened,
        },
      ]"
    >
      <ser-range-select-head
        :model-value="month"
        :showMode="opened"
        @open="opened = !opened"
        @change="onChange"
      />
    </div>
    <div v-if="opened" class="ser-range-select">
      <ser-range-select-year-top
        v-model="year"
        :showMode="showWindow == 'years'"
        @select-year="showWindow = 'years'"
      />
      <div class="content">
        <ser-range-select-year
          v-if="showWindow == 'years'"
          v-model="year"
          @update:model-value="showWindow = 'months'"
        />
        <ser-range-select-month
          v-if="showWindow == 'months'"
          v-model="month"
          :year="year"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch, onMounted } from 'vue';

const props = defineProps<{
  modelValue: { from: string; to: string };
}>();

const emit = defineEmits(['update:modelValue']);

const showWindow = ref<'years' | 'months'>('months');
const opened = ref(false);
const year = ref(2025);
const month = ref<[null | string, null | string]>([null, null]);

function onChange(v: [string, string]) {
  month.value = v;
}

function setInitValue() {
  if (!props.modelValue.from || !props.modelValue.to) {
    return;
  }
  if (
    props.modelValue.from === month.value[0] &&
    props.modelValue.to === month.value[1]
  ) {
    return;
  }
  month.value = [props.modelValue.from, props.modelValue.to];
}

onMounted(() => {
  setInitValue();
});

watch(month, () => {
  if (month.value[0] && month.value[1]) {
    opened.value = false;
    emit('update:modelValue', { from: month.value[0], to: month.value[1] });
  }
});

watch(() => props.modelValue, setInitValue);
</script>

<style scoped lang="scss">
.ser-range-header {
  height: 40px;
}
.ser-range-header-close {
  border: 1px solid rgba($secondary, 0.3);
  border-radius: 4px;

  width: 200px;
  transition: all 0.3s ease;
}
.ser-range-header-opened {
  border: 1px solid rgba($secondary, 0.3);
  border-top-right-radius: 4px;
  border-top-left-radius: 4px;
  border-bottom: none;

  width: 300px;
  transition: all 0.3s ease;
}

.ser-range-select {
  position: absolute;
  z-index: 1000;
  width: 300px;
  height: 300px;
  background-color: #fcfcfc;

  border: 1px solid rgba($secondary, 0.3);
  border-bottom-right-radius: 4px;
  border-bottom-left-radius: 4px;
  border-top: none;

  .header {
    height: 40px;
  }

  .content {
    height: calc(100% - 40px);
  }
}
</style>
