<template>
  <DashboardBox :title="props.title">
    <div class="button-widget-container">
      <div class="flex full-width" style="max-width: 600px">
        <div class="row full-width">
          <div
            v-for="(item, index) in namesArr"
            :key="index"
            class="col-6 q-pa-md"
          >
            <q-btn
              v-if="!item.tab"
              noCaps
              unelevated
              size="lg"
              style="font-size: 18px"
              class="btn-widget"
              target="_blank"
              :label="item.name"
              :href="item.url"
            />

            <q-btn
              v-else
              noCaps
              unelevated
              size="lg"
              style="font-size: 18px"
              class="btn-widget"
              target="_blank"
              :label="item.name"
              @click="$emit('open', 'links')"
            />
          </div>
        </div>
      </div>
    </div>
  </DashboardBox>
</template>

<script setup lang="ts">
import { useMainStore } from 'stores/mainStore';
import { computed } from 'vue';

interface Name {
  name: string;
  url: string | undefined;
  tab?: string | undefined;
}

const props = defineProps<{
  title: string;
}>();

const mainStore = useMainStore();
const projectId = computed(() => mainStore.investmentProjectId);

let namesArr: Name[] = [
  { name: 'ГРР', url: 'https://disk.yandex.ru/d/G4_p6YBa1wrHAw' },
  {
    name: '3-х месячный ГТМ',
    url: 'https://disk.yandex.ru/d/h2WZ7FZ5-m1WfQ',
  },
  {
    name: 'Добыча скользящий год',
    url: 'https://disk.yandex.ru/d/u0tqHlkUHSuw3A',
  },
  { name: 'СМР', url: 'open tab', tab: 'links' },
  {
    name: 'Инфраструктура',
    url: 'https://disk.yandex.ru/d/u51P62PZHrF1Hg',
  },
  { name: 'ФМ', url: 'https://disk.yandex.ru/d/cFRrZ7NrneMawQ' },
];

// Западно-Ярактинске
if (projectId.value === 9 && props.title !== '') {
  namesArr = [
    { name: 'ГРР', url: 'https://disk.yandex.ru/d/3GMZICFUFsu5LA' },
    {
      name: '3-х месячный ГТМ',
      url: 'https://disk.yandex.ru/d/1qi6IBGAEgnoqQ',
    },
    {
      name: 'Добыча скользящий год',
      url: 'https://disk.yandex.ru/d/7TIvosQnX0ZqVQ',
    },
    { name: 'СМР', url: 'https://disk.yandex.ru/d/YFung7SyF4Nohg' },
    {
      name: 'Инфраструктура',
      url: 'https://disk.yandex.ru/d/0wrxbGsIWD_HmQ',
    },
    { name: 'ФМ', url: 'https://disk.yandex.ru/d/O5YaAgm2EIxRyA' },
  ];
}

// Верхнетирское
if (projectId.value === 5 && props.title !== '') {
  namesArr = [
    { name: 'ГРР', url: 'https://disk.yandex.ru/d/aVdv7sEfiuA27A' },
    {
      name: '3-х месячный ГТМ',
      url: 'https://disk.yandex.ru/d/qY_Tx5TTWCCmNg',
    },
    {
      name: 'Добыча скользящий год',
      url: 'https://disk.yandex.ru/d/VeBqqV-Znr6dYg',
    },
    { name: 'СМР', url: 'https://disk.yandex.ru/d/MXWUdn3qeEo8Qg' },
    {
      name: 'Инфраструктура',
      url: 'https://disk.yandex.ru/d/HxJAozuFqOiTpw',
    },
    { name: 'ФМ', url: 'https://disk.yandex.ru/d/82M0Tex7o_whDQ' },
  ];
}

// Ярактинское
if (projectId.value === 3 && props.title !== '') {
  namesArr = [
    { name: 'ГРР', url: 'https://disk.yandex.ru/d/c7DA_E2RiV8O4w' },
    {
      name: '3-х месячный ГТМ',
      url: 'https://disk.yandex.ru/d/1gkgTzK-CpLGSg',
    },
    {
      name: 'Добыча скользящий год',
      url: 'https://disk.yandex.ru/d/MQAaUAbdopZgHw',
    },
    { name: 'СМР', url: 'https://disk.yandex.ru/d/wfLXB8yXhMXyvw' },
    {
      name: 'Инфраструктура',
      url: 'https://disk.yandex.ru/d/rT26McihiAOuHQ',
    },
    { name: 'ФМ', url: 'https://disk.yandex.ru/d/UJIEYw4VARvx5Q' },
  ];
}

if (props.title === '') {
  namesArr = [
    {
      name: 'Costs of Subsoil areas',
      url: 'http://ink-pbi-rs/Reports/powerbi/ProcessesOpen/Costs_of_Subsoil_areas?rs:Command=Render&rc:Toolbar=false',
    },
    {
      name: 'Себестоимость процесса',
      url: 'http://ink-pbi-rs/Reports/powerbi/ProcessesOpen/Processes?rs:Command=Render&rc:Toolbar=false',
    },
    {
      name: 'Пояснения',
      url: 'https://disk.yandex.ru/d/3KmkElAxSKDniQ',
    },
  ];
}

// async function openPdf(link: string) {
//   if (!link) return;
//   // const folderHandle = await window.showDirectoryPicker();
//   // console.log(folderHandle);
//   // window.open('/pdf/test.pdf', '_blank');
//   window.open(link, '_blank');
// }
</script>

<style lang="scss">
.button-widget-container {
  cursor: pointer;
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
  // width: 230px;
  // margin: 0px;
  background-color: $border;
  border: 2px solid $stroke;
  color: $tertiary;
  border-radius: 10px;
  &:hover {
    background-color: rgba(108, 134, 158, 0.1);
  }
}
</style>
