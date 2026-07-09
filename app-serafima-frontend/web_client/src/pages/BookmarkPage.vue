<template>
  <q-page>
    <div class="row flex-center q-pa-md q-gutter-x-xl" style="height: 500px">
      <q-card class="q-mb-md q-pa-md" style="width: 300px">
        <q-img src="/image/kanban.png" fit="contain" height="150px" />
        <q-card-section>
          <q-btn
            label="Канбан с api"
            color="accent"
            class="full-width"
            to="kanban"
          />
        </q-card-section>
      </q-card>

      <q-card class="q-mb-md q-pa-md" style="width: 300px">
        <q-img src="/image/kanban-demo.png" fit="contain" height="150px" />
        <q-card-section>
          <q-btn
            label="Фронтенд демо (без api)"
            color="tertiary"
            class="full-width"
            to="kanban-demo"
          />
        </q-card-section>
      </q-card>
    </div>
  </q-page>
</template>

<script setup lang="ts"></script>

<style scoped lang="scss"></style>
