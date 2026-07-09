<template>
  <div class="osm-chart-wrapper">
    <div class="osm-chart">
      <Bar ref="chartRef" :data="dataBar" :options="options" />
    </div>
  </div>

  <div class="flex flex-center width-full text-primary q-my-xs">
    <div class="flex flex-center" style="gap: 20px; font-size: 14px">
      <div class="p-types-div">
        <div class="p-nums-div">
          <div class="p-number-wrapper">
            P1
            <div class="p-num" :style="{ backgroundColor: p1Color }"></div>
          </div>

          <div class="p-number-wrapper">
            P2
            <div class="p-num" :style="{ backgroundColor: p2Color }"></div>
          </div>

          <div class="p-number-wrapper">
            P3
            <div class="p-num" :style="{ backgroundColor: p3Color }"></div>
          </div>

          <div class="p-number-wrapper">
            P4
            <div class="p-num" :style="{ backgroundColor: p4Color }"></div>
          </div>
        </div>

        План
      </div>

      <div class="p-types-div">
        <div class="p-nums-div">
          <div class="p-number-wrapper">
            P1
            <div class="p-num" :style="{ backgroundImage: hatchedBg1 }"></div>
          </div>

          <div class="p-number-wrapper">
            P2
            <div class="p-num" :style="{ backgroundImage: hatchedBg2 }"></div>
          </div>

          <div class="p-number-wrapper">
            P3
            <div class="p-num" :style="{ backgroundImage: hatchedBg3 }"></div>
          </div>

          <div class="p-number-wrapper">
            P4
            <div class="p-num" :style="{ backgroundImage: hatchedBg4 }"></div>
          </div>
        </div>

        Факт
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ChartOptions,
  ChartData,
} from 'chart.js';
import { Bar } from 'vue-chartjs';
import annotationPlugin from 'chartjs-plugin-annotation';
import { DataByPlan } from 'components/dashboards/charts/OsmChart/models';

const props = defineProps<{
  labels: string[];
  dataByPlan: DataByPlan;
}>();

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  annotationPlugin,
);

const chartRef = ref();

// Цвета для плановых значений
const p1Color = 'rgb(36, 125, 84)';
const p2Color = 'rgb(254, 255, 0)';
const p3Color = 'rgb(228,132,188)';
const p4Color = 'rgb(217,217,217)';

const createPattern = (color: string) => {
  const canvas = document.createElement('canvas');

  canvas.width = 10;
  canvas.height = 10;

  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = color;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = 'rgb(255,255,255)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(10, 10);
    ctx.stroke();
  }

  return ctx?.createPattern(canvas, 'repeat');
};

// удаляем крайнюю скобку из 'rgb(67,75,117)' - и добавляем ,0.8
const bgWithOpacity = (color: string) => `${color.slice(0, -1)},0.8)`;

const data = ref({
  labels: props.labels,
  datasets: [
    {
      label: 'P1',
      data: props.dataByPlan.p1,
      backgroundColor: () => p1Color,
      stack: 'Stack 0',
      barPercentage: 1.1,
    },
    {
      label: 'P2',
      data: props.dataByPlan.p2,
      backgroundColor: () => p2Color,
      stack: 'Stack 0',
      barPercentage: 1.1,
    },
    {
      label: 'P3',
      data: props.dataByPlan.p3,
      backgroundColor: () => p3Color,
      stack: 'Stack 0',
      barPercentage: 1.1,
    },
    {
      label: 'P4',
      data: props.dataByPlan.p4,
      backgroundColor: () => p4Color,
      stack: 'Stack 0',
      barPercentage: 1.1,
    },
    //
    //
    //
    {
      label: 'P1',
      data: props.dataByPlan.p1Two,
      backgroundColor: () => createPattern(bgWithOpacity(p1Color)),
      stack: 'Stack 1',
    },
    {
      label: 'P2',
      data: props.dataByPlan.p2Two,
      backgroundColor: () => createPattern(bgWithOpacity(p2Color)),
      stack: 'Stack 1',
    },
    {
      label: 'P3',
      data: props.dataByPlan.p3Two,
      backgroundColor: () => createPattern(bgWithOpacity(p3Color)),
      stack: 'Stack 1',
    },
    {
      label: 'P4',
      data: props.dataByPlan.p4Two,
      backgroundColor: () => createPattern(bgWithOpacity(p4Color)),
      stack: 'Stack 1',
    },
  ],
});

const dataBar = computed(() => data.value as ChartData<'bar'>);

const options = computed<ChartOptions<'line' | 'bar'>>(
  () =>
    ({
      interaction: {
        mode: 'index', // Обеспечивает захват по оси X
        intersect: false, // Тултип будет показываться при наведении на любой участок по X
      },
      plugins: {
        legend: {
          display: false,
        },
        datalabels: {
          display: false,
        },
        tooltip: {
          bodyFont: {
            size: 13,
          },
          boxPadding: 8,
          padding: 8,
          bodySpacing: 6,
        },
      },
      responsive: true,
      aspectRatio: 2.5,
      scales: {
        x: {
          stacked: true,
          ticks: {
            autoSkip: false,
            maxRotation: 45,
            minRotation: 45,
          },
        },
        y: {
          stacked: true,
          min: 0,
          suggestedMin: 0,
        },
      },
    }) as ChartOptions<'line' | 'bar'>,
);

// Штриховка для фактических значений!
const createHatchPattern = (baseColor: string) =>
  `repeating-linear-gradient(45deg, ${baseColor}, ${baseColor} 5px, rgba(67, 75, 117, 0.8) 5px, rgba(67, 75, 117, 0.8) 10px)`;

const hatchedBg1 = computed(() => createHatchPattern(p1Color));
const hatchedBg2 = computed(() => createHatchPattern(p2Color));
const hatchedBg3 = computed(() => createHatchPattern(p3Color));
const hatchedBg4 = computed(() => createHatchPattern(p4Color));
</script>

<style scoped lang="scss">
.osm-chart-wrapper {
  overflow-x: auto;
  width: 100%;
}

.osm-chart-wrapper::-webkit-scrollbar {
  //visibility: hidden;
  height: 1px;
  background-color: $white;
}

.osm-chart {
  height: 344px;
  min-width: 1000px;
  //
}

.p-types-div {
  display: flex;
  align-items: center;
  flex-direction: column;
  gap: 5px;
  border: 1px solid $stroke;
  border-radius: 5px;
  padding: 2px 10px;
  font-size: 10px;
  font-weight: normal;
}

.p-nums-div {
  display: flex;
  gap: 10px;
}

.p-num {
  border: 1px solid black;
  border-radius: 5px;
  padding: 5px;
  width: 30px;
  height: 20px;
}

.p-number-wrapper {
  display: flex;
  align-items: center;
  font-size: 10px;
  gap: 5px;
}
</style>
