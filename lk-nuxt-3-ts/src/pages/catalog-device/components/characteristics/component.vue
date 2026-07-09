<template>
  <div :class="b()">
    <span :class="b('title')">Характеристики</span>

    <div :class="b('parameters-grid')">
      <div
        v-for="(value, parameter) in displayedParameters"
        :key="parameter"
        :class="b('parameter')"
      >
        <div :class="b('parameter--info')">
          <span :class="b('parameter--key')">{{
            normalizeParameter(parameter)
          }}</span>
          <span :class="b('parameter--value')">{{ value }}</span>
        </div>
      </div>
    </div>

    <span
      v-if="Object.keys(props.parameters).length > 4"
      :class="b('toggle-span')"
      @click="toggleExpanded"
    >
      {{ expanded ? 'Свернуть' : 'Все характеристики' }}
    </span>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { useStyle } from '~/shared/lib/style.js';
import { type Params } from '~/entities/commonTypes.ts';

const { b } = useStyle('catalog-device-characteristics');

const props = defineProps<{
  parameters: Params;
}>();

const normalizeParameter = (parameter: string) => {
  return parameter.replaceAll(':', '');
};

// состояние раскрытия
const expanded = ref(false);

// вычисляемые параметры для отображения
const displayedParameters = computed(() => {
  if (expanded.value) return props.parameters;

  // первые 4 свойства объекта
  const entries = Object.entries(props.parameters).slice(0, 4);
  return Object.fromEntries(entries) as Params;
});

// функция переключения
function toggleExpanded() {
  expanded.value = !expanded.value;
}
</script>

<style scoped lang="scss">
$block: 'catalog-device-characteristics';

.#{$block} {
  background-color: color('white');
  border-radius: 24px;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 16px;

  &__title {
    font-size: 20px;
    font-style: normal;
    font-weight: 600;
    line-height: 120%; /* 24px */
    letter-spacing: -0.2px;
  }

  &__parameters-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr); /* mobile */
    gap: 12px;
  }

  &__parameter {
    display: flex;
    align-items: center;
    gap: 8px;

    &--info {
      display: flex;
      flex-direction: column;
    }

    &--key,
    &--value {
      font-size: 14px;
      font-style: normal;
      font-weight: 400;
      line-height: 140%; /* 19.6px */
      letter-spacing: 0.12px;
    }

    &--key {
      color: color(base-secondary);
    }

    &--value {
      font-weight: 600;
    }
  }

  &__toggle-span {
    font-size: 14px;
    font-style: normal;
    font-weight: 600;
    line-height: 140%; /* 19.6px */
    letter-spacing: 0.12px;
    color: color(border-interactive-default);
  }
}
</style>
