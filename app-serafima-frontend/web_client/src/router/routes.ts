import { RouteRecordRaw } from 'vue-router';
import userTaskHub from 'src/modules/userTaskHub/routes';
import dashboard from 'src/modules/dashboard/routes';
import chartPlayground from 'src/modules/chartPlayground/routes';

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    component: () => import('layouts/CommonLayout.vue'),
    children: [
      ...userTaskHub,
      ...dashboard,
      ...chartPlayground,
      {
        name: 'login',
        path: 'login',
        component: () => import('pages/LoginPage.vue'),
        meta: { subTitle: 'Серафима', auth: false },
      },
      {
        name: 'logout',
        path: 'logout',
        component: () => import('pages/LogoutPage.vue'),
        meta: { subTitle: 'Серафима', auth: false },
      },
      {
        name: 'develop',
        path: 'develop',
        component: () => import('pages/DevelopPage.vue'),
        meta: { subTitle: 'Серафима', auth: false },
      },
      {
        name: 'dev',
        path: 'dev',
        component: () => import('pages/DevPage.vue'),
        meta: { subTitle: 'Development page', auth: false },
      },
      {
        name: 'home',
        path: '',
        component: () => import('pages/HomePage.vue'),
        meta: { subTitle: 'Серафима' },
      },
      {
        name: 'bookmark',
        path: '/bookmark',
        component: () => import('pages/BookmarkPage.vue'),
      },
      {
        name: 'kanban',
        path: '/kanban/:investmentProjectID?',
        component: () => import('pages/KanbanPage.vue'),
        meta: { subTitle: 'Канбан', permission: 'kanban_read' },
      },
      {
        name: 'confluence',
        path: '/confluence',
        component: () => import('pages/СonfluencePage.vue'),
        meta: {
          hasCustomHeader: true,
          subTitle: 'Записи встреч',
          permission: 'memo_read',
        },
      },
      {
        name: 'confluenceItem',
        path: '/confluence/:title',
        component: () => import('pages/СonfluencePage.vue'),
        meta: { hasCustomHeader: true, permission: 'memo_read' },
      },
      {
        name: 'storage',
        path: '/storage',
        component: () => import('pages/StoragePage.vue'),
        meta: { hasCustomHeader: false, subTitle: 'Storage' },
      },
      {
        name: 'decisionMap',
        path: '/decision-map',
        component: () => import('pages/DecisionMapPage.vue'),
        meta: { hasCustomHeader: true, permission: 'decision_map_read' },
      },
      {
        name: 'passport',
        path: '/passport',
        component: () => import('pages/PassportPage.vue'),
        meta: {
          hasCustomHeader: false,
          subTitle: 'Дашборд: Паспорт УН (утвержденный)',
        },
      },
      {
        name: 'calendar',
        path: '/calendar',
        component: () => import('pages/CalendarPage.vue'),
        meta: { hasCustomHeader: true, permission: 'calendar_read' },
      },
      {
        name: 'responsible-users',
        path: '/responsible',
        redirect: '/settings/responsible',
        // component: () => import('pages/ResponsibleUsersPage.vue'),
        // meta: {
        //   subTitle: 'Ответственные пользователи',
        //   permission: 'users_read',
        // },
      },
      {
        name: 'checklist',
        path: '/checklist',
        component: () => import('pages/ChecklistPage.vue'),
        meta: { hasCustomHeader: true },
      },
      {
        name: 'checkpoint',
        path: '/checklist/:id',
        component: () => import('pages/ChecklistPage.vue'),
        meta: { hasCustomHeader: true },
      },
      {
        name: 'gant',
        path: '/gant/:projectCode/:mvzCode',
        components: {
          default: () => import('pages/GanttPage.vue'),
        },
        meta: { hasCustomHeader: true },
      },
      {
        name: 'gantt-total',
        path: '/gantt-total/:investmentProjectID?',
        components: {
          default: () => import('pages/GantTotalPage.vue'),
        },
        meta: {
          hasCustomHeader: true,
          permission: 'realization_graph_read',
        },
      },
      {
        name: 'gantt-demo',
        path: '/gantt-demo',
        components: {
          default: () => import('pages/GantDemoPage.vue'),
        },
        meta: {
          hasCustomHeader: true,
        },
      },
      {
        name: 'gantt-compare',
        path: '/gantt-compare/:investmentProjectID?',
        components: {
          default: () => import('pages/GantComparePage.vue'),
        },
        meta: { hasCustomHeader: true, permission: 'invest_graph_read' },
      },
      {
        name: 'problematic-questions',
        path: '/problematic-questions/',
        components: {
          default: () => import('pages/ProblematicQuestionsPage.vue'),
        },
        meta: { subTitle: 'Проблемные вопросы', permission: 'handler_read' },
      },
      {
        name: 'mining-information',
        path: '/mining-information/',
        component: () => import('pages/SimpleRouterView.vue'),
        meta: {
          subTitle: 'Справка добычи УВС',
          permission: 'mining_inform_data_read',
        },
        children: [
          {
            name: 'mining-information-table',
            path: '',
            component: () => import('pages/MiningInformationTablePage.vue'),
            meta: {
              permission: 'mining_inform_data_read',
            },
          },
          {
            name: 'mining-information-new',
            path: 'new',
            component: () => import('pages/MiningInformationEditPage.vue'),
            meta: {
              permission: 'mining_inform_data_create',
            },
          },
          {
            name: 'mining-information-edit',
            path: ':id',
            component: () => import('pages/MiningInformationEditPage.vue'),
            meta: {
              permission: 'mining_inform_data_edit',
            },
          },
        ],
      },
      {
        name: 'settings',
        path: '/settings',
        component: () => import('pages/SettingsPage.vue'),
        meta: {
          subTitle: 'Настройки',
          auth: true,
          permission: 'settings_read',
        },
        children: [
          {
            path: 'roles',
            component: () => import('pages/SimpleRouterView.vue'),
            children: [
              {
                name: 'settings-roles',
                path: '',
                component: () => import('pages/SettingsRolesTablePage.vue'),
              },
              {
                name: 'settings-roles-edit',
                path: ':id',
                component: () => import('pages/SettingsRolesEditPage.vue'),
              },
            ],
          },
          {
            name: 'settings-parser-categories',
            path: 'parser-categories',
            component: () => import('pages/SettingsParserCategoriesPage.vue'),
          },
          {
            name: 'settings-directions',
            path: 'directions',
            component: () => import('pages/SettingsDirectionsPage.vue'),
          },
          {
            name: 'mining-information-groups',
            path: 'mining-information-groups',
            component: () =>
              import('pages/SettingsMiningInformationGroupsPage.vue'),
            meta: {
              permission: 'mining_inform_group_read',
            },
          },
          {
            name: 'pp-products-objects',
            path: 'pp-products-objects',
            component: () => import('pages/SettingsPpProductsObjectsPage.vue'),
            meta: {
              permission: 'mining_inform_group_read',
            },
          },
          {
            name: 'settings-responsible-users',
            path: 'responsible',
            component: () => import('pages/ResponsibleUsersPage.vue'),
            meta: {
              subTitle: 'Справочник пользователей',
              permission: 'users_read',
            },
          },
          {
            name: 'settings-upload-schedule-calendar',
            path: 'upload-schedule-calendar',
            component: () => import('pages/SettingsUploadScheduleCalendar.vue'),
            meta: {
              subTitle: 'Расписание загрузки документов',
              permission: 'settings_read',
            },
          },
        ],
      },
      {
        path: '/schedule',
        component: () => import('pages/ScheduleHomePage.vue'),
        meta: {
          permission: 'schedule_read',
        },
        children: [
          {
            name: 'schedule-table',
            path: '',
            component: () => import('pages/ScheduleTablePage.vue'),
          },
          {
            path: 'new',
            component: () => import('pages/ScheduleEditPage.vue'),
            children: [
              {
                name: 'schedule-new',
                path: '',
                meta: {
                  permission: 'schedule_create',
                },
                component: () => import('pages/ScheduleEditFormPage.vue'),
              },
            ],
          },
          {
            path: ':id',
            component: () => import('pages/SimpleRouterView.vue'),
            children: [
              {
                path: '',
                component: () => import('pages/ScheduleEditPage.vue'),
                children: [
                  {
                    name: 'schedule-edit',
                    path: '',
                    meta: {
                      permission: 'schedule_edit',
                    },
                    component: () => import('pages/ScheduleEditFormPage.vue'),
                  },
                  {
                    name: 'schedule-edit-tasks',
                    path: 'tasks',
                    component: () =>
                      import('pages/ScheduleEditTasksTablePage.vue'),
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        name: 'master-report',
        path: '/master-report',
        components: {
          default: () => import('pages/MasterReport.vue'),
        },
        meta: {
          subTitle: 'Мастер отчёт',
          permission: 'master_report_create',
        },
      },
    ],
  },
  {
    path: '/access-denied-dev/',
    component: () => import('layouts/SimpleLayout.vue'),
    children: [
      {
        name: 'access-denied-dev',
        path: '',
        component: () => import('pages/AccessDeniedDev.vue'),
      },
    ],
  },

  // Always leave this as last one,
  // but you can also remove it
  {
    path: '/:catchAll(.*)*',
    component: () => import('pages/ErrorNotFound.vue'),
  },
];

export default routes;
