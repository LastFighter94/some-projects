<template>
  <RightDialogPanel :modelValue="props.isModalOpen" @close="emit('close')">
    <DialogWindow
      :title="
        'События ' + dayjs(String(props.selectedDay?.date)).format('DD.MM.YYYY')
      "
      @close="emit('close')"
    >
      <div class="flex column sidebar-document">
        <SideBarDataTab
          v-for="(cItem, index) in sideBarDayContent"
          :key="index"
          :calendarItem="cItem"
          :colorStatus="cItem.color_status"
          @toggleShowData="toggleShowData"
        >
          <template #document>
            <template v-if="isCamundaCalendarFactData(cItem)">
              <p class="sidebar-document__header">Документ:</p>

              {{ cItem?.plan_document?.description ?? cItem.file_name }}
            </template>
          </template>

          <template #name>
            <b style="font-weight: 500">
              <template v-if="isDfCalendarFactData(cItem)">
                {{ cItem.name }} {{ cItem.monitoring ?? '-' }}
              </template>

              <template v-if="isCamundaCalendarFactData(cItem)">
                {{ cItem.file_name }}
              </template>

              <template v-if="isDfCalendarPlanData(cItem)"
                >{{ cItem.description }}
              </template>

              <template v-if="isCamundaCalendarPlanData(cItem)">{{
                cItem.file_name
              }}</template>
            </b>
          </template>

          <template #deadLineData>
            <p class="sidebar-document__header">Плановая дата:</p>

            <template v-if="isDfCalendarFactData(cItem)">
              {{ cItem.deadline }}
            </template>

            <template v-if="isCamundaCalendarFactData(cItem)">
              {{ cItem?.plan_document?.current_date ?? cItem.completion_date }}
            </template>

            <template v-if="isDfCalendarPlanData(cItem)">{{
              cItem.deadline
            }}</template>

            <template v-if="isCamundaCalendarPlanData(cItem)">
              {{ cItem.current_date }}
            </template>
          </template>

          <template #uploadData>
            <p class="sidebar-document__header">Дата загрузки:</p>

            <template v-if="isDfCalendarFactData(cItem)">
              {{ cItem.row_df_data.df_created ?? '-' }}
            </template>

            <template v-if="isCamundaCalendarFactData(cItem)">
              <template
                v-if="
                  cItem.file_creation_date !== null &&
                  cItem.file_creation_date !== undefined
                "
              >
                {{ cItem.file_creation_date }}
              </template>
              <template v-else>-</template>
            </template>

            <template v-if="isDfCalendarPlanData(cItem)">-</template>

            <template v-if="isCamundaCalendarPlanData(cItem)">-</template>
          </template>

          <template #responsibleFio>
            <p class="sidebar-document__header">Исполнители:</p>

            <template v-if="isDfCalendarFactData(cItem)">
              {{ displayResponsibleUsers(cItem.responsible_users) }}
            </template>

            <template v-if="isCamundaCalendarFactData(cItem)">
              {{ displayResponsibleUsers(cItem.plan_responsible_users) }}
            </template>

            <template v-if="isDfCalendarPlanData(cItem)">
              {{ displayResponsibleUsers(cItem.responsible_users) }}</template
            >

            <template v-if="isCamundaCalendarPlanData(cItem)">
              {{ displayResponsibleUsers(cItem.responsible_users) }}</template
            >
          </template>

          <template #downloadLink>
            <template v-if="isDfCalendarFactData(cItem)">
              <FileLinks
                :c-item="null"
                :df-item="cItem"
                v-if="cItem.color_status !== 'not_completed'"
                @openDocumentSideBar="
                  (e) => (
                    (documentSideBarType = e), (isOpenDocumentSideBar = true)
                  )
                "
              />
            </template>

            <template v-if="isCamundaCalendarFactData(cItem)">
              <FileLinks
                :c-item="cItem"
                :df-item="null"
                v-if="cItem.color_status !== 'not_completed'"
                @openDocumentSideBar="
                  (e, currentDoc) => (
                    (documentSideBarType = e),
                    (isOpenDocumentSideBar = true),
                    isCamundaCalendarFactData(cItem) &&
                      (camundaFactItem = cItem),
                    currentDoc && (camundaCurrentDoc = currentDoc)
                  )
                "
              />
            </template>
          </template>
        </SideBarDataTab>
      </div>
    </DialogWindow>

    <DocumentSideBar
      v-if="isOpenDocumentSideBar"
      :is-open-document-side-bar="isOpenDocumentSideBar"
      :documentSideBarType="documentSideBarType"
      @close="onCloseDocumentSideBar"
      :camundaFactItem="camundaFactItem"
      :camundaDocItem="camundaCurrentDoc"
    />
  </RightDialogPanel>
</template>

<script setup lang="ts">
import {
  CalendarDay,
  DocumentSideBarType,
  SelectedInfo,
} from 'components/calendar/models';
import dayjs from 'dayjs';
import {
  CamundaCalendarFactData,
  CamundaCalendarPlanData,
  CamundaDoc,
  colorStatusValues,
  DfCalendarFactData,
  DfCalendarPlanData,
  ResponsibleUserCalendarData,
} from 'src/api/calendar/models';
import { computed, ref } from 'vue';
import {
  isCamundaCalendarFactData,
  isCamundaCalendarPlanData,
  isDfCalendarFactData,
  isDfCalendarPlanData,
  Item,
} from 'components/calendar/helpers/typeChecker';

const displayResponsibleUsers = (
  resUsersInfo: ResponsibleUserCalendarData[] | null,
) => {
  if (resUsersInfo?.length) {
    if (resUsersInfo?.length === 1) {
      return resUsersInfo[0].name;
    }
    return resUsersInfo.map((i) => i.name).join(', ');
  }
  return '-';
};

const emit = defineEmits(['close']);

const props = defineProps<{
  isModalOpen: boolean;
  selectedInfo: SelectedInfo;
  selectedDay: CalendarDay | null;
}>();

const camundaFactItem = ref<CamundaCalendarFactData | null>(null);
const camundaCurrentDoc = ref<CamundaDoc | null>(null);

const isOpenDocumentSideBar = ref<boolean>(false);
const documentSideBarType =
  ref<(typeof DocumentSideBarType)[keyof typeof DocumentSideBarType]>(
    'Добавить документ',
  );

const getItemsByStatus = (
  items:
    | DfCalendarPlanData[]
    | DfCalendarFactData[]
    | CamundaCalendarFactData[]
    | CamundaCalendarPlanData[],
  type: string,
) => items.map((item) => ({ ...item, type }));

const sideBarDayContent = computed((): Item[] => {
  const statuses = [
    colorStatusValues.completed,
    colorStatusValues.late,
    colorStatusValues.uncompleted,
    colorStatusValues.plan,
  ];

  return statuses.flatMap((status) => [
    ...getItemsByStatus(
      props.selectedInfo.df_catalogs.filter(
        (i) => i.color_status === status && isDfCalendarFactData(i),
      ),
      'df_catalogs',
    ),
    ...getItemsByStatus(
      props.selectedInfo.camunda_reports.filter(
        (i) => i.color_status === status && isCamundaCalendarFactData(i),
      ),
      'camunda_reports',
    ),
    ...getItemsByStatus(
      props.selectedInfo.df_plan_catalogs.filter(
        (i) => i.color_status === status && isDfCalendarPlanData(i),
      ),
      'df_plan_catalogs',
    ).filter((i) => i.color_status !== 'completed'),
    ...getItemsByStatus(
      props.selectedInfo.plan_reports
        .filter(
          (i) => i.color_status === status && isCamundaCalendarPlanData(i),
        )
        .filter((i) => i.color_status !== 'completed'),
      'plan_reports',
    ),
    // !!! вывод - плановые completed вообще не выводим
  ]);
});

const toggleShowData = (e: number) => {
  // Check if selectedDay is defined
  if (!props.selectedDay) return;

  // Helper function to toggle isShowData for a specific item type
  const toggleShowDataHelper = (items: Item[]) => {
    const item = items.find((i) => i.id === e);
    if (item) {
      item.isShowData = !item.isShowData; // Toggle visibility
    }
  };

  // Toggle visibility for each category
  toggleShowDataHelper(props.selectedInfo.df_catalogs);
  toggleShowDataHelper(props.selectedInfo.df_plan_catalogs);
  toggleShowDataHelper(props.selectedInfo.camunda_reports);
  toggleShowDataHelper(props.selectedInfo.plan_reports);
};

function onCloseDocumentSideBar() {
  isOpenDocumentSideBar.value = false;
}
</script>

<style lang="scss">
.sidebar-document {
  font-size: 14px;

  &__header {
    color: $secondary;
    margin-bottom: 0;
    font-size: 13px;
    line-height: 16px;
  }
}
</style>
