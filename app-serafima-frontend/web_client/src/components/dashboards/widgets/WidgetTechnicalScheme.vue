<template>
  <DashboardBox :title="props.title" style="position: relative">
    <div class="container">
      <img id="image" src="/image/mirninskiyMap.png" />
    </div>
  </DashboardBox>
</template>

<script setup lang="ts">
// Wait for the DOM to be ready
import { onMounted } from 'vue';

const props = defineProps<{
  title: string;
}>();

onMounted(() => {
  const img = document.getElementById('image') as HTMLImageElement;

  // Type for the transformation state
  interface TransformState {
    scale: number;
    translate: {
      x: number;
      y: number;
    };
  }

  // Initial transformation state
  let ts: TransformState = {
    scale: 1,
    translate: {
      x: 0,
      y: 0,
    },
  };

  // Function to apply the transformation to the image
  function setTransform(): void {
    const steps = `translate(${ts.translate.x}px,${ts.translate.y}px) scale(${ts.scale}) translate3d(0,0,0)`;
    img.style.transform = steps;
  }

  // Variables to track mouse positions and states
  let mouseX: number;
  let mouseY: number;
  let mouseTX: number;
  let mouseTY: number;
  let panning = false;

  // Handle zooming with the mouse wheel
  img.onwheel = (event: WheelEvent) => {
    event.preventDefault();
    const func = img.onwheel;
    img.onwheel = null;

    const rec = img.getBoundingClientRect();
    const x = (event.clientX - rec.x) / ts.scale;
    const y = (event.clientY - rec.y) / ts.scale;

    // Use deltaY for detecting scroll direction
    const delta = event.deltaY;
    const m = delta < 0 ? 0.01 : -0.01; // deltaY > 0 means zoom out, deltaY < 0 means zoom in
    ts.scale = delta < 0 ? ts.scale + 0.02 : ts.scale - 0.02;
    ts.translate.x += -x * m * 2 + img.offsetWidth * m;
    ts.translate.y += -y * m * 2 + img.offsetHeight * m;

    // Ensure that the scale doesn't go below 1
    if (ts.scale < 1) {
      ts = {
        scale: 1,
        translate: {
          x: 0,
          y: 0,
        },
      };
    }

    setTransform();
    img.onwheel = func;
  };

  // Handle mouse down event for panning
  img.onmousedown = (event: MouseEvent) => {
    event.preventDefault();
    panning = true;
    img.style.cursor = 'grabbing';
    mouseX = event.clientX;
    mouseY = event.clientY;
    mouseTX = ts.translate.x;
    mouseTY = ts.translate.y;
  };

  // Handle mouse up event to stop panning
  img.onmouseup = () => {
    panning = false;
    img.style.cursor = 'grab';
  };

  // Handle mouse move event for panning
  img.onmousemove = (event: MouseEvent) => {
    event.preventDefault();

    if (!panning) return;

    const x = event.clientX;
    const y = event.clientY;

    ts.translate.x = mouseTX + (x - mouseX);
    ts.translate.y = mouseTY + (y - mouseY);

    setTransform();
  };

  // Initial transformation setup
  setTransform();
});
</script>

<style scoped>
.container {
  width: 100%;
  height: 400px;
  overflow: hidden;
  border: 1px solid #ccc;
  background-color: #35573e;
}

#image {
  height: 100%;
  width: 100%;
  cursor: grab;
}
</style>
