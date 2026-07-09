<template>
  <div class="item">
    <template v-if="!modelValue">
      <span class="label">{{ props.label }}</span>
      <span class="icon"><SvgArrowDown /></span>
      <PopupMenu :items="props.options" @select="select" />
    </template>
    <div v-else class="row items-center">
      <div class="label active">{{ modelValue }}</div>
      <div>
        <q-btn
          dense
          flat
          size="sm"
          icon="close"
          class="close-btn"
          @click="select('')"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const emit = defineEmits(['update:modelValue', 'select']);

const props = defineProps<{
  label: string;
  options: string[];
  modelValue: string;
}>();

function select(option: string) {
  emit('update:modelValue', option);
  emit('select', option);
}
</script>

<style scoped lang="scss">
.item {
  cursor: pointer;
  user-select: none;

  &:not(:last-child) {
    margin-right: 36px;
  }

  .label {
    color: $tertiary;
    margin-right: 6px;
    &.active {
      color: $accent;
    }
  }

  .icon {
    width: 20px;
    height: 20px;
  }

  .close-btn {
    color: $tertiary;
    &:hover {
      color: $accent;
    }
  }
}
</style>
