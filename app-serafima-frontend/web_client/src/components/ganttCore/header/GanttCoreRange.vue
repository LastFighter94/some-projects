<template>
  <q-input
    :model-value="rangeString"
    dense
    outlined
    readonly
    color="accent"
    class="q-mx-sm custom-data-input"
  >
    <template v-slot:append>
      <q-icon name="event" class="cursor-pointer"> </q-icon>
    </template>
    <q-popup-proxy cover transition-show="scale" transition-hide="scale">
      <q-date v-model="rangeValue" range minimal color="secondary">
        <div class="row items-center justify-end">
          <q-btn v-close-popup label="Закрыть" color="primary" flat />
        </div>
      </q-date>
    </q-popup-proxy>
  </q-input>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { formatDateString } from 'src/common/formatDate';

const emit = defineEmits(['update:modelValue']);

const props = defineProps<{
  modelValue: { from: string; to: string };
}>();

const DateFormat = 'YYYY-MM-DD';

function getFormatRangeValue(stringFrom: string, stringTo: string) {
  const from = formatDateString(stringFrom, DateFormat);
  const to = formatDateString(stringTo, DateFormat);
  return { from, to };
}

const rangeValue = computed({
  get: () => ({ from: props.modelValue.from, to: props.modelValue.to }),
  set: ({ from, to }) => {
    emit('update:modelValue', getFormatRangeValue(from, to));
  },
});

const rangeString = computed(() => {
  const from = formatDateString(rangeValue.value.from);
  const to = formatDateString(rangeValue.value.to);
  return from ? `${from} - ${to}` : '';
});
</script>

<style lang="scss">
.custom-data-input {
  max-width: 210px;
  .q-field__control:before {
    border-style: solid !important;
  }
  input {
    cursor: pointer !important;
    font-size: 13px;
  }
}
</style>
