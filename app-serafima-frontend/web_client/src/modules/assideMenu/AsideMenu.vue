<template>
  <SimpleRouterLink to="/" class="main-logo">
    <SvgLogo />
  </SimpleRouterLink>

  <div class="menu">
    <div id="first-aside-menu-item">
      <div
        :class="['item cursor-pointer', { active: params.showingInvest }]"
        @click="emit('show-invest')"
      >
        <SvgMenu></SvgMenu>
        <AsideTooltip label="Инвестиционные проекты" />
      </div>
    </div>

    <div v-for="item in linkItems" :key="item.name">
      <router-link
        v-if="!item.active"
        :to="{ name: item.name }"
        :class="['item', { active: item.active }]"
      >
        <component v-if="item.svg" :is="item.svg" />
        <q-icon v-else :name="item.icon" style="color: #eaeef1" size="22px" />
      </router-link>

      <div v-else :class="['item', { active: item.active }]">
        <component v-if="item.svg" :is="item.svg" />
        <q-icon v-else :name="item.icon" style="color: #eaeef1" size="22px" />
      </div>
      <AsideTooltip :label="item.label"></AsideTooltip>
    </div>
  </div>
  <!-- eslint-enable max-len -->
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import { useStore } from 'src/stores/useStore';
import SvgConfluence from './svg/SvgConfluence.vue';
import SvgAccount from './svg/SvgAccount.vue';

const emit = defineEmits(['show-invest']);

const params = defineProps<{
  showingInvest: boolean;
}>();

const route = useRoute();

const { userStore } = useStore();

const links = [
  {
    name: 'kanban',
    icon: 'view_week',
    label: 'Канбан',
    permission: 'kanban_read',
  },
  {
    name: 'dashboard',
    icon: 'dashboard',
    label: 'Дашборд',
    permission: 'dashboard_read',
  },
  {
    name: 'gantt-total',
    icon: 'show_chart',
    label: 'График реализации проекта',
    link: 'gantt-total-project',
    permission: 'realization_graph_read',
  },
  {
    name: 'gantt-compare',
    icon: 'stacked_line_chart',
    label: 'График инвестанализа',
    link: 'gantt-compare-project',
    permission: 'invest_graph_read',
  },
  {
    name: 'calendar',
    icon: 'calendar_month',
    label: 'Календарь',
    permission: 'calendar_read',
  },
  {
    name: 'schedule-table',
    icon: 'event',
    label: 'Расписания',
    permission: 'schedule_read',
  },
  {
    name: 'decisionMap',
    icon: 'workspaces',
    label: 'Карта принятия решений',
    permission: 'decision_map_read',
  },
  {
    name: 'confluence',
    label: 'Записи встреч',
    svg: SvgConfluence,
    permission: 'memo_read',
  },
  {
    name: 'problematic-questions',
    icon: 'contact_support',
    label: 'Проблемные вопросы',
    permission: 'handler_read',
  },
  {
    name: 'mining-information-table',
    icon: 'table_chart',
    label: 'Справка добычи УВС',
    permission: 'mining_inform_data_read',
  },
  {
    name: 'user',
    label: 'Управление задачами',
    svg: SvgAccount,
    permission: 'task_management_read',
  },
  {
    name: 'settings-roles',
    label: 'Настройки',
    icon: 'settings',
    permission: 'settings_read',
  },
];

const linkItems = computed(() =>
  links
    .map((link) => ({
      ...link,
      active: link.name === route.name || link.link === route.name,
    }))
    .filter(
      (link) =>
        !link.permission ||
        userStore.permissionsArray.includes(link.permission),
    ),
);
</script>

<style scoped lang="scss">
.menu {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 16px 0;

  .item {
    display: flex;
    justify-content: center;
    align-items: center;
    border-radius: 8px;
    width: 40px;
    height: 40px;
    cursor: pointer;
    text-decoration: none;

    div,
    a {
      line-height: 1;
    }

    &.active {
      background-color: #ffffff1a;
      cursor: default;
    }

    &:hover {
      background-color: #ffffff1a;
    }
  }
}

.main-logo {
  color: var(--main-logo-color);
}
</style>
