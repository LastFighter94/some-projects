<template>
  <div class="gage-card-wrap q-mx-sm q-my-md">
    <div class="gage-card">
      <div class="cart-section card-title row items-center">
        <router-link
          :to="{
            name: 'gant',
            params: {
              projectCode: projectCode,
              mvzCode: mvzCode,
            },
            query: { title, back },
          }"
          class="col-11 text-primary card-title-text no-underline"
          @click="handleClick"
        >
          {{ title }}
        </router-link>
        <div class="col-1 self-start text-right">
          <MoreMenu
            :items="cardMenuOptions"
            @select:openTask="emit('openTask', true)"
            @select:openMessage="emit('openMessage', true)"
            @select:finishGate="emit('finishGate')"
          ></MoreMenu>
        </div>
      </div>

      <div class="cart-section row cart-info">
        <div class="q-mr-lg flex items-center btn" @click="emit('openTask')">
          <q-icon
            name="error_outline"
            class="q-mr-xs"
            color="tertiary"
            size="20px"
          />
          <span class="text-tertiary q-mr-xs hide-xs">Поручения</span>
          <span v-if="countTask == 0" class="text-tertiary q-mx-xs">0</span>
          <CountBadge v-else :count="countTask"></CountBadge>
        </div>
        <div class="q-mr-lg flex items-center btn" @click="emit('openMessage')">
          <q-icon
            name="chat_bubble_outline"
            color="tertiary"
            class="q-mr-xs"
            size="20px"
          />
          <span v-if="countMessage == 0" class="text-tertiary q-mx-xs">0</span>
          <CountBadge v-else :count="countMessage"></CountBadge>
        </div>
        <div class="flex items-center btn" @click="emit('openHistory')">
          <q-icon name="list_alt" color="tertiary" size="20px" />
        </div>
        <!-- Deprecated -->
        <!-- TODO: удалить после обсуждения -->
        <!-- <div v-if="isHaveGant(projectCode)" class="flex items-center q-ml-auto">
          <q-icon name="bar_chart" color="accent" size="20px" />
        </div> -->
      </div>
      <router-link
        :to="{
          name: 'gant',
          params: { projectCode: projectCode, mvzCode: mvzCode },
          query: { title, back },
        }"
        class="no-underline"
      >
        <div class="cart-section card-progress">
          <div class="progress-bar">
            <div class="progress-fill" :style="progressStyle"></div>
          </div>
          <div v-if="progress" class="card-progress-text">
            <span class="progress-text text-accent text-weight-semibold">
              {{ progress }}%
            </span>
          </div>
        </div>
        <div class="cart-section card-dates row justify-between">
          <div class="text-tertiary">
            <span v-if="datePlan" class="hide-xs">План: </span>
            <span>{{ datePlan }}</span>
          </div>
          <div class="text-tertiary">
            <span class="hide-xs">Факт: </span>
            <span>{{ status }}</span>
          </div>
        </div>
      </router-link>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';

const emit = defineEmits([
  'openTask',
  'openMessage',
  'openHistory',
  'finishGate',
]);

const props = defineProps<{
  title: string;
  countTask: number;
  countMessage: number;
  progress: number;
  datePlan: string;
  status: string;
  projectCode: string;
  mvzCode: string;
  back: string;
}>();

const progressStyle = computed(() => {
  let num = props.progress ?? 0;
  num = num < 0 ? 0 : num > 100 ? 100 : num;
  return { width: `${num}%` };
});

const cardMenuOptions = [
  {
    label: 'Новое поручение',
    action: 'openTask',
    icon: 'error_outline',
    color: 'tertiary',
  },
  {
    label: 'Новое сообщение',
    action: 'openMessage',
    icon: 'chat_bubble_outline',
    color: 'tertiary',
  },
  {
    label: 'Закрытие гейта',
    action: 'finishGate',
    icon: 'start',
    color: 'tertiary',
  },
];

function handleClick() {
  // TODO: сохранять текущую карточку в сторе
}
</script>

<style lang="scss">
.gate-card-active {
  .card-progress {
    .card-progress-text {
      display: block !important;
    }
  }
}
</style>

<style scoped lang="scss">
.gage-card-wrap {
  max-width: $gate-max-width;
  min-width: $gate-min-width;

  background-color: $border;
  border-radius: 12px;
  padding: 8px;

  .gage-card {
    background-color: $bg;
    border-radius: 8px;
    padding: 16px;

    &:hover {
      .card-progress {
        .card-progress-text {
          display: block;
        }
      }
    }

    .cart-section:not(:last-child) {
      margin-bottom: 4px;
    }

    .card-title-text {
      display: -webkit-box;
      -webkit-box-orient: vertical;
      overflow: hidden;
      text-overflow: ellipsis;
      -webkit-line-clamp: 2;
      line-clamp: 2;
    }

    .card-progress {
      height: 20px;
      display: flex;
      align-items: center;
      position: relative;

      .card-progress-text {
        display: none;
        position: absolute;
        line-height: 18px;
        text-align: right;
        width: 40px;
        height: 20px;
        right: 0;
        bottom: 10px;
      }

      .progress-bar {
        position: relative;
        width: 100%;
        height: 4px;
        background-color: $stroke;
        border-radius: 10px;
        overflow: hidden;
      }

      .progress-fill {
        position: absolute;
        top: 0;
        left: 0;
        height: 100%;
        background-color: $accent;
        width: 0%;
      }
    }

    .card-dates {
      font-size: 13px;
    }
  }
}

.attention-3 {
  background: #f87d71;
}
.attention-2 {
  // background: #fee4e2;
  background: #fbb1aa;
}
.attention-1 {
  background: #fef3f2;
}
.info-3 {
  background: #fbbf24;
}
.info-2 {
  // background: #fef3c7;
  background: #fdd97c;
}
.info-1 {
  background: #fffbeb;
}

@media (max-width: 1700px) {
  .hide-xs {
    display: none;
  }
}
</style>
