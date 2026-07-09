<template>
  <div class="calendar__calendar-header row justify-between items-center">
    <q-btn flat icon="chevron_left" @click="$emit('goToMonth', 'prev')" />
    <q-btn flat icon="chevron_right" @click="$emit('goToMonth', 'next')" />
    <div class="row q-pa-sm q-col-gutter-md">
      <q-input
        dense
        outlined
        readonly
        color="accent"
        class="q-mx-sm custom-data-input"
        :model-value="props.monthAndYearValueComputedString"
      >
        <!--        <template v-slot:append>-->
        <!--          <q-icon name="event" class="cursor-pointer" />-->
        <!--        </template>-->
        <q-popup-proxy cover transition-show="scale" transition-hide="scale">
          <q-date
            v-model="localMonthAndYearValue"
            minimal
            color="secondary"
            emit-immediately
            class="calendar-main-date"
            @update:model-value="onDateChange"
          >
            <div class="row items-center justify-end">
              <q-btn v-close-popup label="Закрыть" color="primary" flat />
            </div>
          </q-date>
        </q-popup-proxy>
      </q-input>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { watch, ref } from 'vue';

const emit = defineEmits(['goToMonth', 'changeMonthAndYearVal']);

const props = defineProps<{
  monthAndYearValueComputedString: string;
  monthAndYearValue: string;
}>();

const localMonthAndYearValue = ref(props.monthAndYearValue);

// Watch for changes in the prop and update the local variable accordingly
watch(
  () => props.monthAndYearValue,
  (newVal) => {
    localMonthAndYearValue.value = newVal;
  },
);

// Emit the updated date value when it changes
const onDateChange = () => {
  emit('changeMonthAndYearVal', localMonthAndYearValue.value);
};
</script>

<style lang="scss">
.custom-data-input.q-field--outlined .q-field__control::before {
  border: none !important;
}
</style>
