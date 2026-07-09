<template>
  <div
    :class="b(true)"
    :style="{
      '--count': tabs.length.toString(),
      '--width': '60px',
    }"
  >
    <button
      v-for="(tab, index) in tabs"
      :key="index"
      type="button"
      :class="[b('tab'), { active: isActive(index) }]"
      @click="toggleTab(index)"
    >
      <template v-if="usualText">
        {{ tab }}
      </template>
      <template v-else>
        <SvgIcon :name="tab as keyof typeof SvgIcons" />
      </template>
    </button>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style.ts';
import { SvgIcon } from '~/shared/ui/svg';
import { SvgIcons } from '~/shared/ui/svg/model.ts';

const props = defineProps<{
  tabs: readonly (string | keyof typeof SvgIcons)[];
  usualText?: boolean;
  activeTabIndices: number[]; // теперь массив
}>();

const emit = defineEmits<{
  (e: 'update:activeTabIndices', value: number[]): void;
}>();

const { b } = useStyle('ui-multiple-tabs');

function isActive(index: number): boolean {
  return props.activeTabIndices.includes(index);
}

function toggleTab(index: number) {
  let newActive: number[];
  if (isActive(index)) {
    newActive = props.activeTabIndices.filter((i) => i !== index);
  } else {
    newActive = [...props.activeTabIndices, index];
  }
  emit('update:activeTabIndices', newActive);
}
</script>

<style scoped lang="scss">
$block: 'ui-multiple-tabs';

.#{$block} {
  display: grid;
  grid-template-columns: repeat(var(--count), minmax(0, 1fr));
  width: 100%;
  max-width: calc(var(--count) * var(--width));
  border-radius: 40px;
  position: relative;
  overflow: hidden;
  isolation: isolate;

  --count: 2;

  &__tab {
    padding: 16px 0;
    color: color('grey-tab');
    background: none;
    border: none;
    outline: none;
    cursor: pointer;
    z-index: 1;
    transition: color 0.2s;
    font-family: Manrope, serif;
    font-size: 16px;
    font-style: normal;
    font-weight: 600;
    line-height: 140%;

    &.active {
      font-weight: bold;
      color: color('white');
      background-color: color('grey-tab');
      border-radius: 40px;
    }
  }
}
</style>
