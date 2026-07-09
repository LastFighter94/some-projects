<template>
  <DashboardBox v-if="list.length" :title="props.title">
    <div class="button-widget-container overflow-hidden">
      <!-- ARROWS -->
      <div class="arrow-left">
        <q-btn
          v-if="page > 0"
          dense
          flat
          color="grey-5"
          icon="keyboard_arrow_left"
          size="22px"
          style="width: 36px; height: 72px"
          @click="page--"
        />
      </div>
      <div class="arrow-right">
        <q-btn
          v-if="page < lastPage - 1"
          dense
          flat
          color="grey-5"
          icon="keyboard_arrow_right"
          style="width: 36px; height: 72px"
          size="22px"
          @click="page++"
        />
      </div>
      <!-- BUTTONS -->
      <div class="flex full-width" style="max-width: 600px">
        <div :class="`row full-width ${styles.contentClass}`">
          <div
            v-for="(item, index) in listPage"
            :key="index"
            :style="{ width: styles.width }"
            class="q-pa-sm"
          >
            <q-btn
              :size="styles.buttonSize"
              :style="{ fontSize: styles.fontSize, lineHeight: 1.2 }"
              :label="item.name"
              no-caps
              unelevated
              class="btn-widget"
              @click="onBtnClick(item)"
            />
          </div>
        </div>
      </div>
    </div>
  </DashboardBox>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { useRouter } from 'vue-router';

type ButtonPayload = {
  name: string;
  url: string;
  tab?: string;
  investProjectId?: number;
};

// open - deprecated
const emit = defineEmits(['open', 'emit-event']);

const props = defineProps<{
  title: string;
  content?: {
    links: Array<ButtonPayload>;
  };
}>();

const router = useRouter();

const list = computed(() => props.content?.links ?? []);

const page = ref(0);
const maxPerPage = 6;
const lastPage = computed(() => (list.value.length ?? 0) / maxPerPage);

const listPage = computed(() => {
  const arr = [...list.value];
  const begin = page.value * maxPerPage;
  const end = begin + maxPerPage;
  return arr.slice(begin, end);
});

const stylesMap = {
  1: {
    width: '70%',
    fontSize: '18px',
    buttonSize: 'lg',
    contentClass: 'justify-center',
  },
  2: {
    width: '50%',
    fontSize: '18px',
    buttonSize: 'lg',
    contentClass: 'justify-between',
  },
  6: {
    width: '50%',
    fontSize: '16px',
    buttonSize: 'md',
    contentClass: 'justify-between',
  },
};

const styles = computed(() => {
  const count = list.value?.length ?? 0;
  const styleKey = Object.keys(stylesMap)
    .map(Number)
    .sort((a, b) => b - a)
    .find((key) => +key <= count);

  return stylesMap[styleKey as keyof typeof stylesMap];
});

function onBtnClick(item: ButtonPayload) {
  if (['Календарь', 'Документы'].includes(item.name)) {
    router.push({ name: 'calendar' });
  } else if (item.tab) {
    emit('emit-event', 'open', item.tab);
    emit('open', item.tab);
  } else {
    window.open(item.url, '_blank');
  }
}
</script>

<style lang="scss">
.button-widget-container {
  cursor: pointer;
  color: $primary;
  border: 1px solid $stroke;
  border-top: none;
  background-color: $white;
  width: 100%;
  height: 400px;
  display: flex;
  align-items: center;
  justify-content: space-evenly;
  position: relative;
  gap: 12px;
  flex-wrap: wrap;
}

.btn-widget {
  width: 100%;
  min-height: 100px;
  background-color: $border;
  border: 2px solid $stroke;
  color: $tertiary;
  border-radius: 10px;
  &:hover {
    background-color: rgba(108, 134, 158, 0.1);
  }
}

.arrow-left {
  position: absolute;
  left: 0px;
}
.arrow-right {
  position: absolute;
  right: 0px;
}
</style>
