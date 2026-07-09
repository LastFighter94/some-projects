<template>
  <GridLoader v-if="!dashboard" />

  <div v-if="dashboard" class="full-height">
    <q-tabs
      v-model="tab"
      class="bg-white text-tertiary"
      active-color="accent"
      indicator-color="accent"
      align="justify"
    >
      <q-tab
        v-for="tabItem in tabOptions"
        :key="tabItem.uid"
        :name="tabItem.uid"
        :label="tabItem.label"
        no-caps
      />
    </q-tabs>

    <q-tab-panels v-model="tab" animated>
      <q-tab-panel v-for="item in tabOptions" :key="item.uid" :name="item.uid">
        <template v-if="item.uid">
          <NoData
            v-if="!item.children?.length"
            no-main
            label="Пустой список виджетов"
          />

          <DashboardContainer :view="item.view || 'default'">
            <template v-for="(item, idx) in pageItems" :key="item.uid + idx">
              <WidgetInfo
                v-if="
                  item.permission &&
                  !userStore.permissionsArray.includes(item.permission)
                "
                :title="item.label"
                text="Нет доступа"
              />
              <WidgetInfo
                v-else-if="item.inDev"
                :title="item.label"
                text="В разработке"
              />
              <component
                v-else-if="item.component in components"
                :title="item.label"
                :content="item.content"
                :item="item"
                :is="components[item.component as ComponentName]"
                @emit-event="handleComponentEvent"
              />
            </template>
          </DashboardContainer>
        </template>
      </q-tab-panel>
    </q-tab-panels>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, watch } from 'vue';
import { DashboardSchema } from 'src/modules/dashboard/types';
import { useStore } from 'stores/useStore';
import { components } from 'src/modules/dashboard/widgetList';
import componentWithContent from 'src/modules/dashboard/widgetEditableContentList';

const { userStore, mainStore } = useStore();

const emit = defineEmits(['update:tabName', 'emit-event']);

const props = defineProps<{
  tabName: string;
  dashboard: DashboardSchema;
}>();

type ComponentName = keyof typeof components;

const tab = computed<string>({
  get: () => props.tabName ?? '',
  set: (value) => emit('update:tabName', value),
});

// CONTENT

const dashboard = computed<DashboardSchema | null>(() => {
  if (props.dashboard) {
    return props.dashboard;
  }

  return null;
});

const tabOptions = computed(
  () =>
    dashboard.value
      ?.filter((t) => !t.uid.startsWith('dev') || mainStore.isDev)
      ?.filter((t) => t.hidden !== true)
      ?.filter((t) => {
        if (t.permission && t.permission !== '') {
          return userStore.permissionsArray.includes(t.permission);
        }
        return true;
      }) ?? [],
);

const pageItems = computed(() => {
  const page = dashboard.value?.find((p) => p.uid === tab.value);
  const items = page?.children ?? [];
  return items
    .map((item) => ({
      ...item,
      inDev:
        !item.component ||
        (item.component in componentWithContent &&
          (!item.content || !Object.keys(item.content)?.length)),
    }))
    .filter((item) => item.hidden !== true);
});

function handleComponentEvent(name: string, data: unknown) {
  if (name === 'open') {
    tab.value = data as string;
  } else {
    emit('emit-event', name, data);
  }
}

function getFirstTabUid() {
  const firstNoDevTab = dashboard.value?.find(
    (el) => !el.uid.startsWith('dev'),
  );
  return firstNoDevTab?.uid || '';
}

function setCorrectTab() {
  const tabExist = dashboard.value?.find((el) => el.uid === props.tabName);
  tab.value = tabExist?.uid || getFirstTabUid();
}

onMounted(setCorrectTab);

watch(dashboard, setCorrectTab);
</script>

<style scoped lang="scss"></style>
