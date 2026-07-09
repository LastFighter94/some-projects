<template>
  <q-expansion-item
    :model-value="modelValue"
    switch-toggle-side
    dense
    header-class="text-tertiary"
    expand-icon-class="custom-position-icon"
    class="expansion-section"
  >
    <template v-slot:header>
      <!-- <div class="self-center">title</div> -->
      <q-item-section>
        <div class="text-primary q-py-xs">
          <span style="font-weight: 600">{{ title }}</span>
          <q-badge
            outline
            color="secondary"
            class="q-ml-sm text-weight-medium"
            >{{ count }}</q-badge
          >
        </div>
      </q-item-section>
    </template>
    <slot> </slot>
  </q-expansion-item>
</template>

<script setup lang="ts">
defineProps<{
  modelValue: boolean;
  title: string;
  count: number;
}>();
</script>

<style lang="scss">
.expansion-section {
  &.q-expansion-item {
    border-top: 1px solid $stroke;
  }

  .q-item--dense {
    padding: 4px 8px;
  }

  .q-badge {
    padding: 4px 6px;
    border-color: $stroke;
    border-radius: 6px;
  }

  .custom-position-icon {
    color: $tertiary;
    min-width: 30px;
    width: 30px;
    padding: 0px;

    .q-icon {
      transform: rotate(-90deg);
    }
    .q-expansion-item__toggle-icon--rotated {
      transform: rotate(0deg);
    }
  }
}
</style>
