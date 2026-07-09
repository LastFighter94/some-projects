<template>
  <q-layout view="lHh lpR fFf">
    <q-header
      bordered
      class="bg-white text-primary q-px-sm"
      style="height: 72px"
    >
      <q-toolbar style="height: 72px">
        <div v-if="route.meta?.hasCustomHeader" id="page-header"></div>
        <template v-else>
          <q-toolbar-title
            shrink
            class="text-h5 text-weight-medium flex flex-center"
          >
            <q-btn
              v-if="route.query.back"
              dense
              flat
              icon="arrow_back"
              class="q-mr-md"
              :to="{ name: route.query.back }"
            ></q-btn>
            <div v-if="route.query.title">{{ route.query.title }}</div>
            <div
              v-else-if="route.meta?.hasCustomTitle"
              id="header-title"
              class="min-width-250"
            ></div>
            <div v-else class="flex column min-width-250">
              <div
                class="text-tertiary text-caption text-weight-medium cursor-pointer"
                @click="uiStore.showRootMenu = true"
              >
                {{ mainStore.getInvestmentProjectName }}
              </div>
              <slot name="title">
                <div class="">
                  {{ route.meta?.subTitle }}
                </div>
              </slot>
            </div>

            <q-space class="q-mx-lg" />

            <div id="header-center"></div>
          </q-toolbar-title>

          <div id="header-actions" class="text-right grow q-mr-xs"></div>
        </template>
      </q-toolbar>
    </q-header>

    <div class="aside-menu">
      <q-drawer
        show-if-above
        side="left"
        behavior="desktop"
        :width="56"
        class="bg-navbar"
        style=""
      >
        <AsideMenu
          :showingInvest="uiStore.showRootMenu"
          @show-invest="uiStore.showRootMenu = !uiStore.showRootMenu"
        />
      </q-drawer>
      <RootMenu v-model:model-value="uiStore.showRootMenu" />
      <div id="aside-menu-after"></div>
    </div>

    <q-page-container>
      <div class="row page-height">
        <div class="col page-height">
          <GridLoader v-show="loadingStore.isLoading" />
          <router-view v-if="isReady" v-show="!loadingStore.isLoading" />
        </div>
      </div>
    </q-page-container>
  </q-layout>
</template>

<script setup lang="ts">
import { useRoute, useRouter } from 'vue-router';
import { useStore } from 'src/stores/useStore';
import { onMounted, onBeforeUnmount, ref, watch, nextTick } from 'vue';

defineOptions({
  name: 'CommonLayout',
});

const route = useRoute();
const router = useRouter();

const { mainStore, userStore, loadingStore, uiStore } = useStore();

const isOnline = ref(navigator.onLine);
const isReady = ref(false);

const appIsInValidState = () => {
  const id = mainStore?.investmentProjectId || -1;
  return id >= 0;
};

const handleOffline = () => {
  isOnline.value = false;
};

const handleOnline = () => {
  if (!isOnline.value && !appIsInValidState()) {
    window.location.reload();
  }

  isOnline.value = true;
};

// router.beforeEach(() => {
//   loadingStore.startLoading();
// });

function checkHomeAccess() {
  if (
    route.meta.auth === false ||
    route.name === 'user' ||
    mainStore.investmentProjectId < 1 ||
    route.name !== 'home'
  ) {
    return;
  }

  const requiredPermissions: Array<string> = [
    'kanban_read',
    'dashboard_read',
    'realization_graph_read',
    'invest_graph_read',
    'users_read',
    'settings_read',
  ];

  const hasAccess = userStore.permissionsArray.some((item: string) =>
    requiredPermissions.includes(item),
  );

  if (!hasAccess) {
    router.push({ name: 'user' });
  }
}

async function loadDefaultUserData() {
  if (route.meta.auth === false) {
    return;
  }

  const auth = await userStore.refreshUserTokens();

  if (!auth) {
    router.push({ name: 'login' });
  }
  await mainStore.loadInvestmentList();

  if (mainStore.investmentProjectId === -1) {
    mainStore.setInvestmentProjectId();
  }

  await userStore.loadCurrentUsers();

  await nextTick();
}

async function onRouteChange() {
  if (route.meta.auth === false) {
    return;
  }

  await loadDefaultUserData();

  if (mainStore.investmentProjectId <= 0) {
    return;
  }

  // HOME PAGE
  if (userStore.permissionsArray.length) {
    checkHomeAccess();
  }

  // DEV SERVER - Access
  if (
    window.location.hostname === mainStore.hostnameDev &&
    userStore.user &&
    !userStore.permissionsArray.includes('dev_perm')
  ) {
    router.push('/access-denied-dev/');
  }

  // OTHER PAGES
  const pagePermission = route.meta.permission as string;
  if (!pagePermission) {
    return;
  }

  await nextTick();

  const hasAccess = userStore.permissionsArray.includes(pagePermission);
  if (!hasAccess) {
    router.push({ name: 'user' });
  }
}

onMounted(async () => {
  window.addEventListener('online', handleOnline);
  window.addEventListener('offline', handleOffline);

  if (route.meta.auth !== false) {
    await onRouteChange();
  }

  isReady.value = true;
});

onBeforeUnmount(() => {
  window.removeEventListener('online', handleOnline);
  window.removeEventListener('offline', handleOffline);
});

watch(() => userStore.permissionsArray, checkHomeAccess);
watch(() => route.name, onRouteChange);
</script>

<style scoped lang="scss">
#header-actions {
  font-size: 13px;
}
#page-header {
  display: flex;
  flex-wrap: nowrap;
  align-items: center;
  width: 100%;
  height: 100%;
}
.min-width-250 {
  min-width: 250px;
}
</style>

<style lang="scss">
.aside-menu > .q-drawer-container {
  position: fixed;
  top: 0px;
  left: 0;
  width: 56px;
  height: 100%;
  z-index: 6000;
  background-color: inherit;
}
.page-height {
  height: calc(100vh - 74px);
}
</style>
