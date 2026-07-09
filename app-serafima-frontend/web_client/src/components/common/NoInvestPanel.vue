<template>
  <template
    v-if="!loadingStore.isLoading && mainStore.investmentProjectId <= 0"
  >
    <TeleportTarget to="#aside-menu-after">
      <div class="addition-dialog-info">
        <q-card class="q-pa-sm">
          <q-card-section class="row items-center q-pb-none">
            <div class="text-secondary text-h6">Инвестпроект</div>
            <q-space />
            <q-icon name="warning" color="tertiary" size="lg" />
          </q-card-section>
          <q-card-section class="text-primary">
            <div style="font-size: 15px; line-height: 1.5">
              Обратите внимание!
            </div>
            <div style="font-size: 15px; line-height: 2">
              У вас не выбран инвестиционный проект.
            </div>
            <div v-if="!uiStore.showRootMenu" class="q-mt-md flex">
              <q-btn
                unelevated
                class="q-ml-auto"
                color="accent"
                label="Выбрать"
                @click="uiStore.showRootMenu = true"
              />
            </div>
          </q-card-section>
        </q-card>
      </div>
    </TeleportTarget>
  </template>
</template>

<script setup lang="ts">
import { watch } from 'vue';
import { useStore } from 'src/stores/useStore';

const props = defineProps<{
  noAutoOpen?: boolean;
}>();

const { mainStore, loadingStore, uiStore } = useStore();

function showPanel() {
  if (props.noAutoOpen) return;
  if (mainStore.investmentProjectId !== 0) return;
  if (uiStore.showRootMenu) return;

  uiStore.showRootMenu = true;
}

watch(() => mainStore.investmentProjectId, showPanel, { immediate: true });
</script>

<style scoped lang="scss">
.addition-dialog-info {
  position: absolute;
  top: 40%;
  left: 750px;
  width: 500px;
  height: 300px;
  transform: translate(-50%, -50%);
  z-index: 6000;
}
</style>
