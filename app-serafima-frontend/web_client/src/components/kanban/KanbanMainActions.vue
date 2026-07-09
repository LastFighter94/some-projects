<template>
  <q-btn flat dense icon="more_horiz" color="tertiary" size="16px">
    <q-menu>
      <q-list style="min-width: 200px">
        <q-item clickable v-close-popup @click="$emit('select', 'pre-project')">
          <q-item-section class="flex">
            <div class="flex items-center">
              <q-icon
                name="o_insert_drive_file"
                class="q-mr-sm"
                color="tertiary"
                size="xs"
              />
              <q-item-label>Предпроектная работа</q-item-label>
            </div>
          </q-item-section>
        </q-item>

        <q-item
          clickable
          v-close-popup
          @click="$emit('select', 'end-of-gate-1')"
        >
          <q-item-section class="flex">
            <div class="flex items-center">
              <q-icon name="start" class="q-mr-sm" color="tertiary" size="xs" />
              <q-item-label>Завершение предпроектной проработки</q-item-label>
            </div>
          </q-item-section>
        </q-item>

        <q-item clickable v-close-popup :to="{ name: 'checklist' }">
          <q-item-section class="flex">
            <div class="flex items-center no-wrap">
              <q-icon
                name="fact_check"
                class="q-mr-sm"
                color="tertiary"
                size="xs"
              />
              <q-item-label>Чеклисты переходов между гейтами</q-item-label>
            </div>
          </q-item-section>
        </q-item>
      </q-list>
    </q-menu>
  </q-btn>
</template>

<script setup lang="ts"></script>

<style scoped lang="scss"></style>
