<template>
  <div class="kanban-main q-mx-auto">
    <div class="row q-px-md q-gutter-x-xs">
      <div class="col" v-for="(gate, gateIndex) in gatesNames" :key="gateIndex">
        <GateHeader
          :title="gate.name"
          :countTask="gate.countTask"
          :countMessage="gate.countMessage"
        >
        </GateHeader>
        <WhiteTooltip>
          <template #title>{{ gate.full_name }}</template>
        </WhiteTooltip>
      </div>
    </div>
    <ExpansionSection
      v-for="(section, sectionIndex) in cards"
      :key="sectionIndex"
      :modelValue="true"
      :title="section.name"
      :count="section.count"
    >
      <div class="row q-px-md q-gutter-x-xs">
        <div
          v-for="(gate, gateIndex) in section.gates"
          :key="gateIndex"
          class="col"
        >
          <GateCard
            v-for="(card, index) in gate"
            :key="index"
            :id="card.project_code"
            :title="card.name"
            :datePlan="card.datePlan"
            :status="card.status"
            :countTask="card.countTask"
            :countMessage="card.countMessage"
            :progress="card.progress"
            :projectCode="card.project_code"
            :mvzCode="card.mvz_code"
            :class="card.class"
            back="kanban"
            @openMessage="(event) => openMessage(card, event)"
            @openTask="(event) => openTask(card, event)"
            @openHistory="openHistory(card)"
            @finishGate="openFinishGate(card)"
          />
        </div>
      </div>
    </ExpansionSection>
    <GateCard
      v-if="activeCard"
      :id="activeCard.project_code"
      :title="activeCard.name"
      :datePlan="activeCard.datePlan"
      :status="activeCard.status"
      :countTask="activeCard.countTask"
      :countMessage="activeCard.countMessage"
      :progress="activeCard.progress"
      :projectCode="activeCard.project_code"
      :mvzCode="activeCard.mvz_code"
      :class="[activeCard.class, 'gate-card-active']"
      back="kanban"
      @openMessage="(event) => openMessage(activeCard, event)"
      @openTask="(event) => openTask(activeCard, event)"
      @openHistory="openHistory(activeCard)"
    />
  </div>

  <!-- DIALOG PANEL -->
  <template :modelValue="!!isShowWindow">
    <RightDialogPanel
      :modelValue="!!isShowWindow"
      width="450px"
      persistent
      @close="closeDialog"
    >
      <!-- MESSAGES WINDOW -->
      <KanbanEntriesWindow
        v-if="isShowWindow === 'message'"
        :type="isShowWindow"
        :isCreateMode="isCreateMode"
        :kanbanItem="activeCard"
        @close="closeDialog"
        @update:message-count="activeCard.countMessage = $event"
        @update:task-count="activeCard.countTask = $event"
      />

      <!-- TASKS (ASSIGNMENTS) WINDOW -->
      <AssignmentsKanbanDialog
        v-if="isShowWindow === 'task'"
        :kanbanItem="activeCard"
        @close="closeDialog"
        @update:task-count="activeCard.countTask = $event"
      />

      <!-- HISTORY WINDOW -->
      <HistoryWindow
        v-if="isShowWindow === 'history'"
        :card="activeCard"
        @close="closeDialog"
      ></HistoryWindow>

      <!-- GATE ONE WINDOW -->
      <GateOneFileWindow
        v-if="isShowWindow === 'end-gate-one'"
        @close="closeDialog"
      />

      <!-- GATE WINDOW -->
      <GateFinishFileWindow
        v-if="isShowWindow === 'end-gate'"
        :card="activeCard"
        @close="closeDialog"
      />
    </RightDialogPanel>
  </template>

  <teleport to="#header-actions">
    <KanbanMainActions @select="onMenuSelect" />
  </teleport>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { ProjectCard, projectCardTypes } from 'src/api/models';
import {
  normalizeGates,
  normalizeCards,
  countByCategory,
  getSectionName,
  filterCardByGate,
  sortCards,
} from 'src/components/kanban/dataHandler';

const props = defineProps<{
  cards?: ProjectCard[];
}>();

// const currentCardId = ref('');
const isCreateMode = ref(false);
type WindowType = 'task' | 'message' | 'history' | 'end-gate-one' | 'end-gate';
const isShowWindow = ref<null | WindowType>(null);

const activeCard = ref();

const cards = computed(() =>
  Object.values(projectCardTypes).map((category) => ({
    category,
    name: getSectionName(category),
    count: countByCategory(props.cards, category),
    gates: [1, 2, 3, 4, 5].map((gateNumber) =>
      filterCardByGate(props.cards, category, gateNumber)
        .map(normalizeCards)
        .sort(sortCards),
    ),
  })),
);

const gatesNames = computed(() => normalizeGates(props.cards ?? []));

function openMessage(card: ProjectCard, create = false) {
  isCreateMode.value = create;

  isShowWindow.value = 'message';
  activeCard.value = card;
}
function openTask(card: ProjectCard, create = false) {
  isCreateMode.value = create;

  isShowWindow.value = 'task';
  activeCard.value = card;
}

function openHistory(card: ProjectCard) {
  isShowWindow.value = 'history';
  activeCard.value = card;
}

function openFinishGate(card: ProjectCard) {
  if (card.gate.toString() === '1') {
    isShowWindow.value = 'end-gate-one';
    activeCard.value = card;
  } else {
    isShowWindow.value = 'end-gate';
    activeCard.value = card;
  }
}

function closeDialog() {
  isShowWindow.value = null;
  activeCard.value = null;
}

function onMenuSelect(action: string) {
  if (action === 'end-of-gate-1') {
    isShowWindow.value = 'end-gate-one';
  }
}
</script>

<style scoped lang="scss">
.kanban-main {
  min-width: 1500px;
  max-width: 2200px;
}
.gate-card-active {
  position: fixed;
  z-index: 6001;
  top: 20px;
  right: 470px;
  box-shadow:
    0 8px 16px rgba(0, 0, 0, 0.2),
    0 4px 6px rgba(0, 0, 0, 0.15);

  &::after {
    content: '';
    position: absolute;
    top: 0;
    bottom: 0;
    left: 0;
    right: 0;
    background-color: transparent;
  }
}
</style>
